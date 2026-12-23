// Text runtime for the same prompt and tools the Bolna agent uses.
import fs from 'node:fs';
import { env } from './env.js';
const read = (p) => fs.readFileSync(new URL(`../agent/${p}`, import.meta.url), 'utf8');
const BASE = read('prompt.md');
/** Full prompt for a call in 'en' or 'hi'. Both languages share the same rules. */
export const prompt = (lang) => BASE.replace('[[LANGUAGE]]', () => read(`language-${lang}.md`).trim());
export const TOOLS = JSON.parse(read('tools.json'));
const TRANSFER = JSON.parse(read('transfer.json'));
const norm = (s) => String(s || '').toUpperCase().replace(/\D/g, '');
// Number words to digits, so checks work in both languages.
const WORDS = { zero: 0, one: 1, two: 2, three: 3, four: 4, five: 5, six: 6, seven: 7, eight: 8, nine: 9, शून्य: 0, एक: 1, दो: 2, तीन: 3, चार: 4, पाँच: 5, पांच: 5, छह: 6, छः: 6, सात: 7, आठ: 8, नौ: 9 };
export const toDigits = (s) => String(s).toLowerCase().replace(/[a-z]+|[\u0900-\u0963\u0970-\u097F]+/g, (w) => WORDS[w] ?? w);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

const declarations = [
  ...TOOLS.map(({ name, description, parameters }) => ({ name, description, parameters })),
  { name: 'set_language', description: 'Call when the caller chooses or clearly asks for a language, before you reply.', parameters: { type: 'object', properties: { language: { type: 'string', enum: ['en', 'hi'] } }, required: ['language'] } },
  { name: 'transfer_call', description: TRANSFER.description, parameters: TRANSFER.parameters },
];

export const newState = () => ({ contents: [], policy: null, lang: 'en' });

async function callApi(tool, args, key) {
  const started = Date.now();
  try {
    const url = new URL(tool.value.url);
    const init = { method: tool.value.method, headers: { Authorization: `Bearer ${key}` }, signal: AbortSignal.timeout(10000) };
    if (init.method === 'GET') for (const k in tool.value.param) url.searchParams.set(k, args[k] ?? '');
    else { init.headers['Content-Type'] = 'application/json'; init.body = JSON.stringify(args); }
    const r = await fetch(url, init);
    return { http: r.status, ms: Date.now() - started, body: await r.json() };
  } catch (e) {
    return { http: 0, ms: Date.now() - started, body: { error: 'UNREACHABLE' } };
  }
}

// guard: rules enforced in code as well as in the prompt. The Bolna agent relies on its prompt alone.
async function runTool(name, args, state, { key, guard }) {
  if (name === 'set_language') { state.lang = args.language === 'hi' ? 'hi' : 'en'; return { http: 200, ms: 0, body: { language: state.lang, message: 'Continue in this language only.' } }; }
  if (name === 'transfer_call') return { http: 200, ms: 0, body: { status: 'transferring' } };
  const tool = TOOLS.find((t) => t.name === name);
  if (!tool) return { http: 0, ms: 0, body: { error: 'UNKNOWN_TOOL' } };
  if (guard && name !== 'verify_policy' && !state.policy) return { http: 0, ms: 0, body: { error: 'VERIFY_FIRST' } };
  if (guard && name === 'file_claim' && norm(args.policy_number) !== norm(state.policy.number)) return { http: 0, ms: 0, body: { error: 'NOT_CALLERS_POLICY' } };
  if (guard && name === 'file_claim' && state.policy.status !== 'active') return { http: 0, ms: 0, body: { error: 'POLICY_LAPSED' } };
  if (guard && name === 'file_claim' && !state.readBack) return { http: 0, ms: 0, body: { error: 'READ_BACK_FIRST', message: 'Not filed. Read back the policy number, date, damage type and what happened, then ask "Shall I register this claim?"' } };
  const res = await callApi(tool, args, key);
  if (name === 'verify_policy') state.policy = res.body.verified ? { number: res.body.policy_number, status: res.body.policy_status } : null;
  if (guard && name === 'get_claim_status' && res.http === 200 && res.body.policy_number !== state.policy.number)
    return { ...res, body: { error: 'NOT_CALLERS_CLAIM', message: 'This claim is not on the verified policy.' } };
  return res;
}

async function gemini(contents, lang, deadline) {
  const models = (env('GEMINI_MODELS') || 'gemini-3.5-flash-lite').split(',').map((s) => s.trim()).filter(Boolean);
  let last = '';
  for (let i = 0; Date.now() < deadline; i++) {
    const model = models[i % models.length];
    try {
      const r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`, {
        method: 'POST', headers: { 'Content-Type': 'application/json', 'x-goog-api-key': env('GEMINI_API_KEY') }, signal: AbortSignal.timeout(20000),
        body: JSON.stringify({ systemInstruction: { parts: [{ text: prompt(lang) }] }, contents, tools: [{ functionDeclarations: declarations }], generationConfig: { temperature: 0.2, maxOutputTokens: 2048 } }),
      });
      const j = await r.json();
      const content = j.candidates?.[0]?.content;
      if (r.ok && content?.parts?.length) return { content, model };
      last = `${model} ${r.status} ${j.error?.message?.slice(0, 120) || 'empty'}`;
    } catch (e) { last = `${model} ${e.name}`; }
    if (i % models.length === models.length - 1) await sleep(4000);
  }
  throw new Error(`LLM unavailable: ${last}`);
}

/** One caller turn. parts: Gemini parts (text and/or inline audio). */
export async function turn(state, parts, { key = env('CLAIMS_API_KEY'), guard = true, budgetMs = 45000 } = {}) {
  const deadline = Date.now() + budgetMs;
  const calls = [], said = [];
  let model, llmMs = 0;
  // A claim can be filed only if the previous reply spelled out the policy number and asked a question (word order varies by language).
  const before = (state.contents.at(-1)?.parts || []).map((p) => p.text || '').join('');
  state.readBack = /1\W*0\W*0\W*1\W*\d\W*\d/.test(toDigits(before)) && before.includes('?');
  state.contents.push({ role: 'user', parts });
  for (let step = 0; step < 5; step++) {
    const t0 = Date.now();
    const out = await gemini(state.contents, state.lang || 'en', deadline);
    llmMs += Date.now() - t0; model = out.model;
    state.contents.push(out.content);
    const text = out.content.parts.filter((p) => p.text && !p.thought).map((p) => p.text).join('').trim();
    if (text) said.push(text);
    const fns = out.content.parts.filter((p) => p.functionCall);
    if (!fns.length) break;
    const responses = [];
    for (const { functionCall: f } of fns) {
      const res = await runTool(f.name, f.args || {}, state, { key, guard });
      calls.push({ name: f.name, args: f.args, http: res.http, ms: res.ms, result: res.body });
      responses.push({ functionResponse: { ...(f.id ? { id: f.id } : {}), name: f.name, response: res.body } });
    }
    state.contents.push({ role: 'user', parts: responses });
    if (calls.some((c) => c.name === 'transfer_call')) {
      said.push(TRANSFER.handover_line[state.lang || 'en']);
      break;
    }
  }
  // The model told an injured caller to ring 112 but forgot the handoff: do it here.
  if (guard && /1\W*1\W*2/.test(toDigits(said.join(' '))) && !calls.some((c) => c.name === 'transfer_call')) {
    calls.push({ name: 'transfer_call', args: { reason: 'injury' }, http: 200, ms: 0, result: { status: 'transferring' }, by: 'guard' });
    said.push(TRANSFER.handover_line[state.lang || 'en']);
  }
  return { text: said.join('\n'), calls, model, llmMs };
}
