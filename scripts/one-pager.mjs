// Refreshes one-pager/ from the source files, so the submitted copies never drift.
import fs from 'node:fs';
import { cases } from '../eval/cases.mjs';
const r = (p) => new URL(`../${p}`, import.meta.url);
// The submitted prompt shows both language blocks. A live call uses only the one the caller chose.
const md = (p) => fs.readFileSync(r(p), 'utf8').trim();
fs.writeFileSync(r('one-pager/prompt.md'), md('agent/prompt.md').replace('[[LANGUAGE]]', () => `(Only the block for the chosen language is active.)\n\n${md('agent/language-en.md')}\n\n${md('agent/language-hi.md')}`) + '\n');
for (const f of ['tools.json', 'transfer.json']) fs.copyFileSync(r(`agent/${f}`), r(`one-pager/${f}`));
fs.copyFileSync(r('eval/test-log.md'), r('one-pager/test-log.md'));
fs.writeFileSync(r('one-pager/eval-set.md'), ['# Eval set', '', 'Cases 1 to 17 come from the assignment test plan. 18 to 23 are our own.', '', '| # | Case | Caller says | Agent must |', '|---|---|---|---|', ...cases.map((c) => `| ${c.id} | ${c.name} | ${c.turns.join(' / ')} | ${c.must} |`)].join('\n') + '\n');
if (fs.existsSync(r('eval/voice-results.json'))) {
  const v = JSON.parse(fs.readFileSync(r('eval/voice-results.json')));
  fs.writeFileSync(r('one-pager/voice-test-log.md'), ['# Live voice test log', '', 'Real calls to the Bolna agent from the public page, using a synthetic English caller voice. Delay is measured in the browser, from the end of the caller\'s audio to the start of Asha\'s reply, and includes the pre-call message when a tool runs.', '', ...v.flatMap((c) => [`## Case ${c.id}: ${c.verdict || 'not judged'} (${c.seconds ?? '?'} s)`, '', c.note || '', '', `Reply delay in ms: ${(c.replyDelayMs || []).join(', ') || 'none'}`, '', ...(c.transcript || []).map((l) => `- ${l}`), ''])].join('\n'));
}
