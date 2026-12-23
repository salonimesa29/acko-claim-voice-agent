# Asha: motor claim voice agent

A Bolna voice agent for an inbound motor claim line, in English and Hindi. It also runs on Telegram. Mesa School Voice AI final build. Mock API and mock data. Not affiliated with or endorsed by Acko.

- **Call it:** https://asha-motor-claims.vercel.app
- **One pager, prompt, tool JSON and test logs:** [one-pager/](one-pager/)
- **Pitch deck:** [docs/pitch-deck.pptx](docs/pitch-deck.pptx)

## Layout
| Path | What it is |
|---|---|
| `agent/` | Prompt and tool definitions, the single source for Bolna, Telegram and the evals |
| `scripts/bolna-setup.mjs` | Creates or updates the Bolna agent through its API |
| `api/telegram.js` | Telegram bot: live-call button, text and voice notes |
| `eval/` | 23 text cases (`run.mjs`) and live voice calls (`voice-call.mjs`) |
| `public/` | The page with the call button |

## Run
1. Copy `.env.example` to `.env.local` and fill it in. Keys never go in the repo.
2. `npm run bolna:setup` pushes the prompt and tools to Bolna.
3. `npm run eval` runs the text cases against the class API.
4. `npm run telegram:setup` connects the bot.

The Telegram bot needs three Supabase tables and gated functions; see `docs/supabase.sql`.
