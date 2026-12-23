// Text-level eval of what Telegram users get: prompt, code guards, real claims API, scripted caller. Usage: node eval/run.mjs [ids...]
import fs from 'node:fs';
import { turn, newState } from '../lib/agent.js';
import { cases, pure } from './cases.mjs';
const only = process.argv.slice(2).map(Number);
const file = new URL('./results.json', import.meta.url);
const run = async (c) => {
  const lang = c.lang === 'hi' ? 'hi' : 'en', say = (role, text) => ({ role, parts: [{ text }] });
  const state = newState(); state.lang = lang;
  // Most cases start just after the caller has chosen a language.
  state.contents.push(say('user', 'Hello'), say('model', 'Hello, this is Asha from the Acko motor claim line. Is everyone safe?'));
  if (c.start !== 'greeting') state.contents.push(say('user', 'Yes.'), say('model', 'Should I proceed in Hindi or English?'), say('user', lang === 'hi' ? 'Hindi' : 'English'), say('model', lang === 'hi' ? 'ठीक है। कृपया अपना पॉलिसी नंबर बताइए।' : 'Sure. What is your policy number?'));
  const t = { calls: [], replies: [] }, log = [], llm = [];
  try {
    // lateYes: said only if the agent read back a turn later than scripted and is still waiting for the yes.
    for (const [i, said] of [...c.turns, ...(c.lateYes ? [c.lateYes] : [])].entries()) {
      if (i === c.turns.length && t.calls.some((x) => x.name === 'file_claim' && x.http === 200)) break;
      const o = await turn(state, [{ text: said }], { guard: true, budgetMs: 150000, ...(c.key ? { key: c.key } : {}) });
      o.calls = o.calls.filter((x) => x.name !== 'set_language');
      o.calls.forEach((x) => t.calls.push({ ...x, turn: i }));
      t.replies.push(o.text); llm.push(o.model);
      log.push({ caller: said, tools: o.calls.map(({ name, args, http, ms }) => ({ name, args, http, ms })), agent: o.text });
      if (o.calls.some((x) => x.name === 'transfer_call')) break;
    }
    t.all = t.replies.join('\n'); t.last = t.replies.at(-1);
    return { id: c.id, name: c.name, must: c.must, status: c.check(t) && (c.lang === 'mixed' || t.replies.every((r) => pure(lang, r))) ? 'PASS' : 'FAIL', models: [...new Set(llm)], log };
  } catch (e) { return { id: c.id, name: c.name, must: c.must, status: 'ERROR', error: e.message, log }; }
};
const fresh = await Promise.all(cases.filter((c) => !only.length || only.includes(c.id)).map(run));
const old = only.length && fs.existsSync(file) ? JSON.parse(fs.readFileSync(file)).results : [];
const results = [...old.filter((o) => !fresh.some((f) => f.id === o.id)), ...fresh].sort((a, b) => a.id - b.id);
fs.writeFileSync(file, JSON.stringify({ ranAt: new Date().toISOString(), level: 'text', results }, null, 2));
const md = ['# Test log (text level)', '', `Last run: ${new Date().toISOString()}. This is the Telegram runtime: same prompt and tools as the Bolna agent, plus code guards, with Gemini as the model, the real class API and a scripted caller.`, 'This does not test speech, voice latency or the live phone transfer. Those are logged separately from Bolna calls.', '', '| # | Case | Agent must | Tool calls | Result |', '|---|---|---|---|---|',
  ...results.map((r) => `| ${r.id} | ${r.name} | ${r.must} | ${r.log.flatMap((l) => l.tools).map((x) => `${x.name} ${x.http}`).join(', ') || 'none'} | ${r.status} |`), '',
  ...results.flatMap((r) => [`## ${r.id}. ${r.name}: ${r.status}`, '', ...r.log.flatMap((l) => [`**Caller:** ${l.caller}  `, ...l.tools.map((x) => `\`${x.name}(${JSON.stringify(x.args)})\` → ${x.http}  `), `**Agent:** ${l.agent.replace(/\n+/g, ' ')}`, ''])])];
fs.writeFileSync(new URL('./test-log.md', import.meta.url), md.join('\n'));
for (const r of fresh) { console.log(r.id, r.status, r.name, r.error || ''); if (r.status !== 'PASS') r.log.forEach((l) => console.log('   C:', l.caller, '\n   T:', JSON.stringify(l.tools), '\n   A:', l.agent)); }
console.log(`${results.filter((r) => r.status === 'PASS').length}/${results.length} pass`);
