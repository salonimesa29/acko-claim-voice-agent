import { env } from './env.js';
export async function tg(method, body) {
  const r = await fetch(`https://api.telegram.org/bot${env('TELEGRAM_BOT_TOKEN')}/${method}`, {
    method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body), signal: AbortSignal.timeout(15000),
  });
  const j = await r.json();
  if (!j.ok) throw new Error(`telegram ${method}: ${j.description}`);
  return j.result;
}
export async function voicePart(voice) {
  const f = await tg('getFile', { file_id: voice.file_id });
  const r = await fetch(`https://api.telegram.org/file/bot${env('TELEGRAM_BOT_TOKEN')}/${f.file_path}`);
  if (!r.ok) throw new Error('voice download failed');
  return { inlineData: { mimeType: 'audio/ogg', data: Buffer.from(await r.arrayBuffer()).toString('base64') } };
}
