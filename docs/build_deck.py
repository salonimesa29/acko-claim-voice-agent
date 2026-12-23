# Builds docs/pitch-deck.pptx (10 slides, native editable shapes). Facts that change live in docs/deck-data.json.
import json, os
from pptx import Presentation
from pptx.util import Inches, Pt
from pptx.dml.color import RGBColor
from pptx.enum.shapes import MSO_SHAPE, MSO_CONNECTOR
from pptx.enum.text import PP_ALIGN, MSO_ANCHOR

here = os.path.dirname(os.path.abspath(__file__))
D = json.load(open(os.path.join(here, 'deck-data.json'), encoding='utf-8'))
INK, MUT, BRAND, PALE, LINE, WHITE, ORANGE, OPALE = [RGBColor.from_string(x) for x in
    ('1D1A39', '625F7A', '5B3FD6', 'F1EEFC', 'D9D5EC', 'FFFFFF', 'C2540A', 'FDEFE4')]
P = Presentation(); P.slide_width, P.slide_height = Inches(13.333), Inches(7.5)

def text(s, x, y, w, h, t, size=16, color=INK, bold=False, align=PP_ALIGN.LEFT, anchor=MSO_ANCHOR.TOP):
    b = s.shapes.add_textbox(Inches(x), Inches(y), Inches(w), Inches(h)); f = b.text_frame
    f.word_wrap = True; f.vertical_anchor = anchor
    f.margin_left = f.margin_right = f.margin_top = f.margin_bottom = 0
    fill(f, t, size, color, bold, align); return b

def fill(f, t, size, color, bold=False, align=PP_ALIGN.LEFT):
    for i, line in enumerate(t if isinstance(t, list) else [t]):
        p = f.paragraphs[0] if i == 0 else f.add_paragraph()
        p.alignment = align
        if i: p.space_before = Pt(size * .5)
        r = p.add_run(); r.text = line; r.font.size = Pt(size); r.font.color.rgb = color; r.font.bold = bold; r.font.name = 'Calibri'

def box(s, x, y, w, h, t='', bg=PALE, fg=INK, size=14, bold=False, line=None, align=PP_ALIGN.CENTER):
    b = s.shapes.add_shape(MSO_SHAPE.RECTANGLE, Inches(x), Inches(y), Inches(w), Inches(h))
    b.fill.solid(); b.fill.fore_color.rgb = bg; b.shadow.inherit = False
    if line: b.line.color.rgb = line; b.line.width = Pt(1)
    else: b.line.fill.background()
    f = b.text_frame; f.word_wrap = True; f.vertical_anchor = MSO_ANCHOR.MIDDLE
    f.margin_left = f.margin_right = Inches(.12); f.margin_top = f.margin_bottom = Inches(.05)
    fill(f, t, size, fg, bold, align); return b

def join(s, a, b, i=3, j=1):
    c = s.shapes.add_connector(MSO_CONNECTOR.STRAIGHT if i == 3 else MSO_CONNECTOR.ELBOW, 0, 0, 0, 0)
    c.begin_connect(a, i); c.end_connect(b, j); c.line.color.rgb = MUT; c.line.width = Pt(1.5)
    ln = c.line._get_or_add_ln(); e = ln.makeelement('{http://schemas.openxmlformats.org/drawingml/2006/main}tailEnd', {'type': 'triangle'}); ln.append(e)

n = 0
def slide(title, foot=''):
    global n; n += 1
    s = P.slides.add_slide(P.slide_layouts[5])
    t = s.shapes.title; t.left, t.top, t.width, t.height = Inches(.7), Inches(.5), Inches(11.9), Inches(1.05)
    f = t.text_frame; f.word_wrap = True; f.vertical_anchor = MSO_ANCHOR.TOP; f.margin_left = f.margin_top = 0
    f.text = title; p = f.paragraphs[0]; p.alignment = PP_ALIGN.LEFT
    for r in p.runs: r.font.size = Pt(30); r.font.bold = True; r.font.color.rgb = INK; r.font.name = 'Calibri'
    if foot: text(s, .7, 6.8, 11.3, .45, foot, 11, MUT)
    text(s, 12.2, 6.95, .5, .3, str(n), 11, MUT, align=PP_ALIGN.RIGHT)
    return s

def table(s, x, y, w, cols, rows, size=14, rowh=.42):
    g = s.shapes.add_table(len(rows), len(cols), Inches(x), Inches(y), Inches(w), Inches(rowh * len(rows))).table
    for i, c in enumerate(cols): g.columns[i].width = Inches(c)
    for r, row in enumerate(rows):
        g.rows[r].height = Inches(rowh)
        for c, v in enumerate(row):
            k = g.cell(r, c); k.fill.solid(); k.fill.fore_color.rgb = BRAND if r == 0 else WHITE if r % 2 else PALE
            k.margin_top = k.margin_bottom = Inches(.04); k.vertical_anchor = MSO_ANCHOR.MIDDLE
            k.text_frame.clear(); fill(k.text_frame, str(v), size, WHITE if r == 0 else INK, r == 0)

# 1 Title
s = slide('Asha answers the motor claim call, day or night, in English or Hindi')
text(s, .7, 1.9, 9.5, 1.2, 'A voice agent for Acko that verifies the policy holder, registers a new claim or explains an existing one, and hands over to a person when it should.', 20, MUT)
box(s, .7, 3.7, 11.9, .04, bg=BRAND)
text(s, .7, 4.0, 9, 1.2, ['Pitch to the Head of Customer Support, Acko', D['author']], 18)
text(s, .7, 6.3, 11.5, .6, 'Mesa School Voice AI final build, 23 December 2026. Mock API and mock data. Not affiliated with or endorsed by Acko.', 12, MUT)

# 2 Problem
s = slide('A claim call is long, stressful and expensive to get wrong', 'Sources: [1] Inc42, "The unit economics of India\'s voice AI boom", 15 Jul 2026 (excludes hiring, training and attrition). [2] Business Today, 11 Jun 2024, on IRDAI timelines. Estimates are ours and need Acko\'s own data.')
for i, (a, b) in enumerate([('₹7–8', 'per minute for human calling in India [1]'), ('24 hours', 'to allot a surveyor once a claim is reported [2]'), ('₹60', 'per human claim call, at ₹7.50 a minute for 8 minutes (estimate)')]):
    text(s, .7 + i * 4.05, 1.8, 3.6, .8, a, 40, BRAND, True); text(s, .7 + i * 4.05, 2.65, 3.5, .9, b, 15, MUT)
table(s, .7, 3.95, 11.9, [2.4, 9.5], [['', 'What happens today'],
    ['Who calls', 'A policy holder after an accident, theft or flood, often at the roadside, switching between English and Hindi'],
    ['Why', 'To register a new claim, or to ask where an existing one stands'],
    ['How many', '20,000 calls a month is our planning estimate. Acko does not publish its claim call volume'],
    ['What goes wrong', 'Queues after floods and at night, missed details, and repeat calls for a simple status']], rowh=.48)

# 3 Why voice AI
s = slide('Most of this call follows fixed rules, so an agent can take it')
table(s, .7, 1.8, 11.9, [3.5, 4.6, 3.8], [['Step in the call', 'Asha does it', 'A person does it'],
    ['Verify the caller', 'Policy number and date of birth, checked live', 'After two failed checks'],
    ['Register a claim', 'Collects, reads back, files after a clear yes', 'Lapsed policy: renewal call'],
    ['Explain a claim', 'Status, next step, missing documents', 'Any dispute or complaint'],
    ['Someone is hurt', 'Stops at once and transfers', 'Takes over the call'],
    ['How much will I get?', 'Says a surveyor decides, gives no figure', 'Surveyor assessment']], 15, .55)
text(s, .7, 5.5, 11.9, 1.1, ['Why now: speech models handle mixed Hindi and English, and list prices have reached ₹3.68–5.52 a minute with speech, model and voice included (bolna.ai/pricing, 23 Dec 2026).'], 17)

# 4 Demo
s = slide('Call Asha now: open the link and allow the microphone')
b = box(s, .7, 1.8, 11.9, 1.0, D['url'].replace('https://', ''), bg=BRAND, fg=WHITE, size=28, bold=True)
b.click_action.hyperlink.address = D['url']
b = box(s, .7, 3.05, 5.8, .75, D['recording_label'], bg=PALE, size=16, bold=True)
if D.get('recording_url'): b.click_action.hyperlink.address = D['recording_url']
b = box(s, 6.8, 3.05, 5.8, .75, D['telegram_label'], bg=PALE, size=16, bold=True)
if D.get('telegram_url'): b.click_action.hyperlink.address = D['telegram_url']
table(s, .7, 4.2, 11.9, [2.2, 2.4, 2.8, 4.5], [['Try as', 'Policy', 'Date of birth', 'Say'],
    ['Suresh', 'POL-100101', '22 May 1980', '"I had an accident yesterday"'],
    ['Kavita', 'POL-100102', '3 September 1987', '"Where is my claim?"'],
    ['Mohan', 'POL-100105', '3 March 1969', '"I want to file a claim" (lapsed policy)']], 15, .5)

# 5 Call flow
s = slide('Every call verifies first, and nothing is filed without a clear yes', 'Orange = live call to the claims API or a human transfer.')
y = 2.75
v = [box(s, .7, y, 1.7, .9, 'Greet, check everyone is safe'), box(s, 2.8, y, 1.8, .9, 'Policy number, date of birth'), box(s, 5.0, y, 1.8, .9, 'verify_policy', OPALE, ORANGE, bold=True)]
join(s, v[0], v[1]); join(s, v[1], v[2])
a = [box(s, 7.3, 1.75, 1.55, .9, 'Date, damage, what happened'), box(s, 9.15, 1.75, 1.55, .9, 'Read back, clear yes'), box(s, 11.0, 1.75, 1.6, .9, 'file_claim, then claim ID', OPALE, ORANGE, bold=True)]
b = [box(s, 7.3, 3.75, 2.3, .9, 'get_claim_status', OPALE, ORANGE, bold=True), box(s, 10.0, 3.75, 2.6, .9, 'Status, next step, missing documents')]
join(s, a[0], a[1]); join(s, a[1], a[2]); join(s, b[0], b[1]); join(s, v[2], a[0], 3, 1); join(s, v[2], b[0], 3, 1)
text(s, 7.3, 1.4, 3, .3, 'New claim', 13, MUT, True); text(s, 7.3, 3.4, 3, .3, 'Existing claim', 13, MUT, True)
for i, (h, t) in enumerate([('Details do not match', 'Ask for the date of birth once more. Second failure: transfer.'), ('Policy has lapsed', 'Do not file. Offer a renewal call from a colleague.'), ('Injury or dispute', 'Stop the flow and transfer to a person at once.')]):
    text(s, .7 + i * 4.05, 5.2, 3.7, .35, h, 16, ORANGE, True); text(s, .7 + i * 4.05, 5.58, 3.6, .9, t, 14)

# 6 Under the hood
s = slide('Every fact Asha says comes from the claims API')
parts = [('Caller', 'Web call, phone or Telegram'), ('Speech to text', 'Soniox stt-rt-v6'), ('Model', 'OpenAI GPT-4.1'), ('Voice', 'Sarvam bulbul:v4-flash')]
q = [box(s, .7 + i * 3.07, 1.9, 2.65, 1.15, [h, t], size=15) for i, (h, t) in enumerate(parts)]
for i in range(3): join(s, q[i], q[i + 1])
t = [box(s, 3.77, 3.95, 2.65, .9, 'verify_policy (GET)', OPALE, ORANGE, bold=True), box(s, 6.84, 3.95, 2.65, .9, 'get_claim_status (GET)', OPALE, ORANGE, bold=True), box(s, 9.91, 3.95, 2.65, .9, 'file_claim (POST)', OPALE, ORANGE, bold=True)]
join(s, q[2], t[1], 2, 0)
box(s, .7, 3.95, 2.65, .9, 'transfer_call (handover)', OPALE, ORANGE, bold=True)
text(s, .7, 5.3, 11.9, 1.3, ['Bolna runs the live call. Telegram opens the same voice call, and also answers text and voice notes using the same prompt and tools with Gemini as the model.', 'In this demo the transfer is spoken and logged, and no phone rings. The pilot connects it to a staffed number.'], 15)

# 7 Proof
s = slide(D['proof_title'], D['proof_note'])
rows = [['Test', 'Result', 'Test', 'Result']]
T = D['tests']; half = (len(T) + 1) // 2
for i in range(half): rows.append([*T[i], *(T[i + half] if i + half < len(T) else ['', ''])])
table(s, .7, 1.6, 8.3, [3.2, .95, 3.2, .95], rows, 12, .4)
for i, (k, l) in enumerate(D['stats']):
    text(s, 9.5, 1.6 + i * 1.6, 3.1, .7, k, 34, BRAND, True); text(s, 9.5, 2.28 + i * 1.6, 3.1, .8, l, 13, MUT)

# 8 Business case
s = slide('At volume pricing Asha halves the cost of a call; at list price, containment decides', 'Human ₹7.50/min: midpoint of ₹7–8, Inc42, 15 Jul 2026. Bolna rates: bolna.ai/pricing, 23 Dec 2026 (ask Bolna to confirm telephony is included). Estimates: 8 minutes per call, 20,000 calls a month, 70% contained, full human call when transferred, ₹10 lakh setup.')
c = lambda r: r * 8 + .3 * 60
f = lambda x: f'₹{x:,.0f}'
R = [('List, standard models', 5.52), ('List, value models', 3.68), ('Enterprise, committed volume', 1.5)]
table(s, .7, 1.75, 11.9, [3.5, 1.5, 1.9, 1.6, 1.8, 1.6], [['Bolna price', 'Per minute', 'Cost per call*', 'Human call', 'Monthly saving', 'Break-even']] +
    [[k, f'₹{r}', f(c(r)), '₹60', (f'₹{(60 - c(r)) * 20000 / 1e5:.1f} lakh' if c(r) < 60 else f'–₹{(c(r) - 60) * 20000 / 1e5:.1f} lakh'), f'{r * 8 / 60:.0%} contained'] for k, r in R], 15, .55)
text(s, .7, 4.1, 11.9, .4, '* Includes a full human call for the 30% of calls that transfer.', 13, MUT)
text(s, .7, 4.65, 3.8, .7, f'{1e6 / ((60 - c(1.5)) * 20000):.1f} months', 34, BRAND, True); text(s, .7, 5.35, 3.6, .7, 'payback on ₹10 lakh setup at enterprise pricing (estimate)', 14, MUT)
text(s, 4.9, 4.65, 7.7, 1.8, ['Containment is the share of calls Asha finishes without a person. It is the number that decides whether this pays.', 'Our test calls cost about 6.6 US cents a minute, because GPT-4.1 is billed by usage. That is above list price, so the pilot must use bundled models or a volume rate.'], 16)

# 9 Risks
s = slide('Three risks matter most, and each has a control we tested')
table(s, .7, 1.8, 11.9, [3.2, 5.2, 3.5], [['Risk', 'How Asha prevents it', 'How we tested it'],
    ['Files a claim the caller did not confirm', 'Reads back all four details, waits for a clear yes, reads back again after any change', 'Cases 1, 9 and 18'],
    ['Shares someone else\'s data', 'Says nothing before verification, then checks the claim belongs to the verified policy', 'Cases 4, 8 and 19'],
    ['Invents a status or promises money', 'Says only what the API returns. If a system fails, says so and offers a person', 'Cases 5, 7, 12 and 16']], 15, .85)
text(s, .7, 5.6, 11.9, 1, 'Before real customers: a recording and AI disclosure at the start of the call, a data retention policy reviewed against the DPDP Act, and call-centre staff to receive transfers.', 16)

# 10 Pilot
s = slide('The ask: approve a 4-week pilot on after-hours claim calls')
for i, (h, t) in enumerate([('Week 1', 'Connect Acko\'s sandbox and transfer queue. Staff make test calls.'), ('Week 2', '10% of after-hours calls. Listen to every recording.'), ('Week 3', '50% of after-hours calls. Fix the top failure reasons.'), ('Week 4', 'All after-hours calls. Measure and decide.')]):
    box(s, .7 + i * 3.03, 1.75, 2.8, .5, h, BRAND, WHITE, 16, True); text(s, .7 + i * 3.03, 2.4, 2.75, 1.2, t, 14)
table(s, .7, 3.75, 11.9, [4.2, 3.85, 3.85], [['Measure', 'Go', 'No-go'],
    ['Containment (the deciding number)', '70% or more', 'Below 50%'],
    ['Claims filed without a clear yes', '0', '1 or more'],
    ['Injury calls transferred', '100%', 'Any missed']], 15, .48)
text(s, .7, 5.95, 11.9, .8, 'We need from you: a sandbox API, a transfer number, and one claims lead for four weeks. Between 50% and 70%, extend by two weeks and fix the causes.', 16)
P.save(os.path.join(here, 'pitch-deck.pptx')); print('slides', n)
