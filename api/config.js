import { env } from '../lib/env.js';
// Both values are public by design; the widget key only works on our domain.
export default (req, res) => res.status(200).json({ agentId: env('BOLNA_AGENT_ID'), publicKey: env('BOLNA_WIDGET_KEY') });
