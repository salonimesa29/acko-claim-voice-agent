import { env } from './env.js';
async function rpc(fn, body) {
  const r = await fetch(`${env('SUPABASE_URL')}/rest/v1/rpc/${fn}`, {
    method: 'POST', headers: { apikey: env('SUPABASE_KEY'), 'Content-Type': 'application/json' },
    body: JSON.stringify({ p_secret: env('SESSION_SECRET'), ...body }), signal: AbortSignal.timeout(8000),
  });
  if (!r.ok) throw new Error(`store ${fn} ${r.status}`);
  const t = await r.text();
  return t ? JSON.parse(t) : null;
}
/** False when this Telegram update was already handled (Telegram retries slow webhooks). */
export const claimUpdate = (id) => rpc('acko_claim_update', { p_update: id });
export const getState = (chat) => rpc('acko_session_get', { p_chat: String(chat) });
export const putState = (chat, state) => rpc('acko_session_put', { p_chat: String(chat), p_state: state });
