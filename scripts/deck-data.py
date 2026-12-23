# Builds docs/deck-data.json from the test results, so the proof slide always matches the logs.
import json, statistics as st, os
R = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
V = {c['id']: c for c in json.load(open(R + '/eval/voice-results.json', encoding='utf-8'))}
T = json.load(open(R + '/eval/results.json', encoding='utf-8'))['results']
names = {1: 'New claim, filed after yes', 2: 'Status of open claim', 3: 'Settled claim', 4: 'Wrong birth date twice', 5: 'Unknown policy', 6: 'Lapsed policy', 7: 'Unknown claim', 8: "Someone else's claim", 12: 'How much money?', 13: 'Injury', 14: 'Dispute', 15: 'Caller speaks Hindi'}
tests = [[names[i], V[i].get('verdict', '?')] for i in names if i in V]
gaps = [g for i in names if i in V for g in V[i].get('replyDelayMs', []) if g >= 400]
ok = sum(v == 'PASS' for _, v in tests)
json.dump({'author': 'Saloni Patel', 'url': 'https://asha-motor-claims.vercel.app', 'recording_label': 'Play one full claim call (86 s, pauses shortened)', 'recording_url': 'https://asha-motor-claims.vercel.app/demo-call.mp3', 'telegram_label': 'Telegram: @Ackoclaims_bot', 'telegram_url': 'https://t.me/Ackoclaims_bot',
  'proof_title': f'{ok} of {len(tests)} test scenarios passed on live calls after fixes',
  'proof_note': 'Latest live call per scenario, 23 Dec 2026, synthetic caller voice. Earlier rounds exposed a Hindi and English transcription fault, since fixed. Reply delay is from the end of the caller\'s speech to the start of Asha\'s, measured in the browser; overlaps under 0.4 s are left out. Text cases run on the Telegram version. Logs are in GitHub.',
  'tests': tests, 'stats': [[f'{st.median(gaps)/1000:.1f} s', 'median reply delay'], [f'{max(gaps)/1000:.1f} s', 'worst reply delay'], [f"{sum(t['status'] == 'PASS' for t in T)}/{len(T)}", 'text test cases passed']]}, open(R + '/docs/deck-data.json', 'w', encoding='utf-8'), indent=1)
print(tests, sorted(gaps))
