import { timingSafeEqual } from 'node:crypto';
import { env } from '../lib/env.js';
import { tg, voicePart } from '../lib/telegram.js';
import { turn, newState } from '../lib/agent.js';
import { claimUpdate, getState, putState } from '../lib/store.js';

const same = (a, b) => a.length === b.length && a.length > 0 && timingSafeEqual(Buffer.from(a), Buffer.from(b));
const buttons = () => ({ inline_keyboard: [
  [{ text: '🎙 Talk to Asha (live voice)', web_app: { url: `${env('APP_URL')}/` } }],
  [{ text: 'Open the call in a browser', url: `${env('APP_URL')}/` }],
] });

export default async function handler(req, res) {
  if (req.method !== 'POST' || !same(String(req.headers['x-telegram-bot-api-secret-token'] || ''), env('TELEGRAM_WEBHOOK_SECRET'))) return res.status(401).end();
  const msg = req.body?.message;
  if (!msg || msg.chat?.type !== 'private') return res.status(200).end();
  const chat_id = msg.chat.id;
  const send = (text, extra = {}) => tg('sendMessage', { chat_id, text, ...extra });
  try {
    if (!(await claimUpdate(req.body.update_id))) return res.status(200).end();
    const text = (msg.text || '').trim();
    if (/^\/(start|new|call)\b/.test(text)) {
      await putState(chat_id, newState());
      await send('Hello, this is Asha from the Acko motor claim line (class demo, mock data).\n\nTap the button for a live voice call, or send a voice note or message here, in English or Hindi.\n\nIf anyone is hurt, call 112 first.\n\nTo begin, what is your policy number?', { reply_markup: buttons() });
      return res.status(200).end();
    }
    if (!text && !msg.voice) { await send('Please send a voice note or a text message.'); return res.status(200).end(); }
    if (msg.voice?.duration > 90) { await send('That voice note is a little long. Please keep it under 90 seconds.'); return res.status(200).end(); }
    await tg('sendChatAction', { chat_id, action: 'typing' });
    const state = (await getState(chat_id)) || newState();
    const out = await turn(state, msg.voice ? [await voicePart(msg.voice)] : [{ text: text.slice(0, 1500) }]);
    // Audio is not kept: only a marker stays in the stored history.
    for (const c of state.contents) c.parts = c.parts.map((p) => (p.inlineData ? { text: '[voice note, already answered]' } : p));
    const handoff = out.calls.some((c) => c.name === 'transfer_call');
    await putState(chat_id, handoff || state.contents.length > 80 ? newState() : state);
    await send(out.text || 'Sorry, I did not catch that. Could you say it again?');
  } catch (e) {
    console.error(e.message);
    await send('I am sorry, I cannot reach our claim system right now. Please try again in a minute, or tap /call to speak with us.').catch(() => {});
  }
  res.status(200).end();
}
