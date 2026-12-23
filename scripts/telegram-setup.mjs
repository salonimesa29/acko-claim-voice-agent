import { env } from '../lib/env.js';
import { tg } from '../lib/telegram.js';
await tg('setWebhook', { url: `${env('APP_URL')}/api/telegram`, secret_token: env('TELEGRAM_WEBHOOK_SECRET'), allowed_updates: ['message'] });
await tg('setMyCommands', { commands: [{ command: 'start', description: 'Start a new claim conversation' }, { command: 'call', description: 'Talk to Asha by voice' }] });
await tg('setChatMenuButton', { menu_button: { type: 'web_app', text: 'Call Asha', web_app: { url: `${env('APP_URL')}/` } } });
const me = await tg('getMe', {}), hook = await tg('getWebhookInfo', {});
console.log(`https://t.me/${me.username}`, 'pending', hook.pending_update_count, hook.last_error_message || 'no webhook error');
