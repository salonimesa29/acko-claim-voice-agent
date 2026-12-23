// Creates (or updates) the Bolna agent and the website call key. Safe to run again.
import fs from 'node:fs';
import { env } from '../lib/env.js';
import { prompt, TOOLS } from '../lib/agent.js';
const transfer = JSON.parse(fs.readFileSync(new URL('../agent/transfer.json', import.meta.url)));
const envFile = new URL('../.env.local', import.meta.url);
const save = (k, v) => { fs.writeFileSync(envFile, fs.readFileSync(envFile, 'utf8').replace(new RegExp(`^${k}=.*$`, 'm'), `${k}=${v}`)); process.env[k] = v; };
const api = async (method, path, body) => {
  const r = await fetch(`https://api.bolna.ai${path}`, { method, headers: { Authorization: `Bearer ${env('BOLNA_API_KEY')}`, 'Content-Type': 'application/json' }, body: body && JSON.stringify(body) });
  const j = await r.json().catch(() => ({}));
  if (!r.ok) throw new Error(`${method} ${path} ${r.status} ${JSON.stringify(j).slice(0, 600)}`);
  return j;
};
if (!env('BOLNA_API_KEY')) throw new Error('Put BOLNA_API_KEY in .env.local first');
const all = [...TOOLS, transfer];
const tools = all.map(({ value, handover_line, ...t }) => t);
const tools_params = Object.fromEntries(all.map((t) => [t.name, { ...t.value, api_token: t === transfer ? null : `Bearer ${env('CLAIMS_API_KEY')}` }]));
const stt = { provider: 'soniox', model: 'stt-rt-v6', language: 'multi-hi', language_hints: ['en', 'hi'], stream: true, encoding: 'linear16', sampling_rate: 16000, endpointing: 400 };
const voice = (language) => ({ provider: 'sarvam', provider_config: { voice: 'Aparna (Customer)', voice_id: 'aparna_hi_customer', model: 'bulbul:v4-flash', language, speed: 0.95 }, stream: true, buffer_size: 150 });
const body = {
  agent_config: {
    agent_name: 'Acko Motor Claims - Asha',
    agent_welcome_message: 'Hello, this is Asha from the Acko motor claim line. Is everyone safe?',
    tasks: [{
      task_type: 'conversation',
      toolchain: { execution: 'sequential', pipelines: [['transcriber', 'llm', 'synthesizer']] },
      tools_config: {
        llm_agent: { agent_type: 'simple_llm_agent', agent_flow_type: 'streaming', llm_config: { provider: 'openai', model: 'gpt-4.1', max_tokens: 250, temperature: 0.1 } },
        // Soniox detects English and Hindi mid-sentence. Sarvam wrote English in Devanagari, so Asha answered English callers in Hindi.
        transcriber: stt,
        synthesizer: voice('en'),
        // Each language has its own voice setting, prompt and system messages. It changes only when the caller chooses or asks.
        multilingual_config: { enabled: true, active_language: 'en', language_switch_trigger: 'caller_requested', languages: {
          en: { transcriber: stt, synthesizer: voice('en'), system_prompt: prompt('en'), agent_name: 'Asha', handoff_message: 'Sure.' },
          hi: { transcriber: stt, synthesizer: voice('hi'), system_prompt: prompt('hi'), agent_name: 'आशा', handoff_message: 'ठीक है।' },
        } },
        input: { provider: 'plivo', format: 'wav' }, output: { provider: 'plivo', format: 'wav' },
        api_tools: { tools, tools_params },
      },
      task_config: { call_terminate: 600, hangup_after_silence: 30, hangup_after_LLMCall: true, call_cancellation_prompt: 'The conversation is complete in exactly two cases. 1. Handover: transfer_call was used, or the assistant said it is transferring the call to the next handover. Then it is complete at once, even if the caller says more. 2. Goodbye: the caller said goodbye or needs nothing else, and the assistant has said goodbye. In every other case it is not complete, for example while a question is open or a claim is being registered.', incremental_delay: 500, number_of_words_for_interruption: 2, trigger_user_online_message_after: 14, check_user_online_message: { en: 'Are you still there? Take your time.', hi: 'क्या आप लाइन पर हैं? आराम से बताइए।' } },
    }],
  },
  agent_prompts: { task_1: { system_prompt: prompt('en') } },
};
if (env('BOLNA_AGENT_ID')) await api('PUT', `/v2/agent/${env('BOLNA_AGENT_ID')}`, body);
else save('BOLNA_AGENT_ID', (await api('POST', '/v2/agent', body)).agent_id);
const got = await api('GET', `/v2/agent/${env('BOLNA_AGENT_ID')}`);
const at = got.tasks?.[0]?.tools_config?.api_tools;
console.log('task_config', JSON.stringify(got.tasks?.[0]?.task_config), 'stt', got.tasks?.[0]?.tools_config?.transcriber?.model, got.tasks?.[0]?.tools_config?.transcriber?.language);
console.log('agent', env('BOLNA_AGENT_ID'), 'tools stored:', (typeof at?.tools === 'string' ? JSON.parse(at.tools) : at?.tools || []).map((t) => t.name || t.function?.name).join(', ') || 'NONE');
if (!env('BOLNA_WIDGET_KEY') && env('APP_URL')) {
  const k = await api('POST', '/web-call/public-keys', { name: 'Acko claim demo', allowed_domains: [new URL(env('APP_URL')).hostname], max_concurrent_calls: 5, per_day_limit: 300, per_ip_minute_limit: 10, per_ip_day_limit: 100, max_call_seconds: 600 });
  save('BOLNA_WIDGET_KEY', k.key);
  console.log('website call key saved');
}
