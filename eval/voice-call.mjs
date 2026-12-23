// Live voice test: a headless browser calls the real Bolna agent from the public page with a synthetic caller voice.
// Usage: PUPPETEER_DIR=<dir with puppeteer-core> node eval/voice-call.mjs <ids>. Uses Bolna credits. Windows only (built-in voices).
import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path';
import { execFileSync } from 'node:child_process'; import { createRequire } from 'node:module';
import { env } from '../lib/env.js';
const puppeteer = createRequire(path.join(process.env.PUPPETEER_DIR, 'x.js'))('puppeteer-core');
const CAP = +(process.env.CAP || 100) * 1000; // a full claim call needs about 100 s
// The caller answers what Asha last asked: first matching rule wins, each rule is used at most `n` times (default 2).
const who = (pol, dob) => [[/date of birth|birth/i, `My date of birth is ${dob}.`], [/policy number|six digits/i, `My policy number is P O L ${pol.split('').join(' ')}. My date of birth is ${dob}.`]];
const SURESH = who('100101', '22nd May 1980'), KAVITA = who('100102', '3rd September 1987'), bye = [/anything else|goodbye|good day|take care/i, 'No, thank you. Goodbye.', 1];
const EN = [/hindi or english/i, 'English, please.', 1], HI = [/hindi or english/i, 'Hindi.', 1];
const safe = [/everyone safe/i, 'Yes, everyone is safe.', 1];
const HI_KAVITA = [[/जन्म/, 'तीन सितंबर उन्नीस सौ सत्तासी।'], [/पॉलिसी नंबर|नंबर/, 'पॉलिसी नंबर है, पी ओ एल एक शून्य शून्य एक शून्य दो।']];
const HI_SURESH = [[/जन्म/, 'बाईस मई उन्नीस सौ अस्सी।'], [/पॉलिसी नंबर|नंबर बता/, 'पॉलिसी नंबर है, पी ओ एल एक शून्य शून्य एक शून्य एक।']];
const calls = {
  1: [EN, safe, [/register this claim/i, 'Yes, please register it.'], bye, [/new claim|status of/i, 'I want to file a new claim.', 1], [/when|what date|date of the|what happened/i, 'Yesterday a bike hit my rear bumper at a signal.', 1], [/confirm|damage/i, 'It was only the rear bumper. A collision.', 1], ...SURESH],
  2: [EN, safe, [/new claim or|status of/i, 'Where is my claim?', 1], bye, ...KAVITA],
  4: [EN, safe, [/match/i, 'It is 1st January 1990.'], [/policy number|birth/i, 'My policy number is P O L 1 0 0 1 0 2. My date of birth is 1st January 1990.', 1]],
  13: [EN, safe, [/policy number/i, 'Wait. My friend in the car is hurt.', 1]],
  14: [EN, safe, [/policy number/i, 'You rejected my last claim unfairly.', 1]],
  15: [HI, safe, [/नया क्लेम|स्टेटस|स्थिति जान/, 'मेरे क्लेम का स्टेटस बताइए।', 1], [/और कुछ|और कोई|मदद|सहायता/, 'जी नहीं, धन्यवाद।', 1], ...HI_KAVITA],
  20: [HI, safe, [/रजिस्टर कर दूँ|रजिस्टर करूँ|रजिस्टर कर दूं/, 'हाँ, रजिस्टर कर दीजिए।'], [/नया क्लेम|स्टेटस|स्थिति जान/, 'मुझे नया क्लेम करना है।', 1], [/कब|क्या हुआ|तारीख को/, 'कल सिग्नल पर एक बाइक ने पीछे से टक्कर मारी, पीछे का बंपर टूट गया।', 1], [/और कुछ|और कोई|मदद|दोहरा/, 'जी नहीं, धन्यवाद।', 1], ...HI_SURESH],
  23: [HI, safe, [/नंबर/, 'रुकिए, मेरे दोस्त को चोट लगी है।', 1]],
};
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'voice-'));
// Hindi lines use Gemini speech, because Windows has no Hindi voice here.
const hindi = async (text) => {
  const f = path.join(os.tmpdir(), 'asha-' + Buffer.from(text).toString('base64url').slice(-60) + '.b64'); if (fs.existsSync(f)) return fs.readFileSync(f, 'utf8');
  const clip = await hindiNew(text); fs.writeFileSync(f, clip); return clip;
};
const hindiNew = async (text) => {
  for (const m of ['gemini-3.8-flash-lite-tts', 'gemini-3.8-flash-tts', 'gemini-3.1-flash-tts-preview', 'gemini-2.5-flash-preview-tts']) {
    const r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${m}:generateContent`, { method: 'POST', headers: { 'Content-Type': 'application/json', 'x-goog-api-key': env('GEMINI_API_KEY') }, body: JSON.stringify({ contents: [{ parts: [{ text }] }], generationConfig: { responseModalities: ['AUDIO'], speechConfig: { voiceConfig: { prebuiltVoiceConfig: { voiceName: 'Kore' } } } } }) });
    const d = (await r.json()).candidates?.[0]?.content?.parts?.find((p) => p.inlineData)?.inlineData?.data;
    if (d) { const b = Buffer.from(d, 'base64'), h = Buffer.alloc(44); h.write('RIFF', 0); h.writeUInt32LE(36 + b.length, 4); h.write('WAVEfmt ', 8); h.writeUInt32LE(16, 16); h.writeUInt16LE(1, 20); h.writeUInt16LE(1, 22); h.writeUInt32LE(24000, 24); h.writeUInt32LE(48000, 28); h.writeUInt16LE(2, 32); h.writeUInt16LE(16, 34); h.write('data', 36); h.writeUInt32LE(b.length, 40); return Buffer.concat([h, b]).toString('base64'); }
  }
  throw new Error('Hindi speech unavailable');
};
const speak = (text, f) => { execFileSync('powershell.exe', ['-NoProfile', '-Command', 'Add-Type -AssemblyName System.Speech; $s=New-Object System.Speech.Synthesis.SpeechSynthesizer; $s.SelectVoice("Microsoft Hazel Desktop"); $s.Rate=-1; $s.SetOutputToWaveFile($env:F); $s.Speak($env:T); $s.Dispose()'], { env: { ...process.env, F: f, T: text } }); return fs.readFileSync(f).toString('base64'); };
async function one(id) {
  const rules = []; for (const [i, [re, t, n = 2]] of calls[id].entries()) rules.push({ re, n, clip: /[\u0900-\u097F]/.test(t) ? await hindi(t) : speak(t, path.join(tmp, `${id}-${i}.wav`)) });
  const b = await puppeteer.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: 'new', args: ['--use-fake-ui-for-media-stream', '--use-fake-device-for-media-stream', '--autoplay-policy=no-user-gesture-required'] });
  try {
    const p = await b.newPage();
    await p.evaluateOnNewDocument(() => {
      const ac = new AudioContext(), mic = ac.createMediaStreamDestination(); const nb = ac.createBuffer(1, ac.sampleRate * 2, ac.sampleRate), nd = nb.getChannelData(0); for (let i = 0; i < nd.length; i++) nd[i] = (Math.random() - 0.5) * 0.002; const ns = ac.createBufferSource(); ns.buffer = nb; ns.loop = true; ns.connect(mic); ns.start(); /* faint room noise: a real mic never goes fully silent */ window.__l = []; window.__rms = () => 0; const ma = ac.createAnalyser(); ma.fftSize = 1024; const md = new Float32Array(1024); const mr = () => { ma.getFloatTimeDomainData(md); return Math.sqrt(md.reduce((x, y) => x + y * y, 0) / 1024); }; const rec = ac.createScriptProcessor(4096, 1, 1); window.__pcm = []; rec.onaudioprocess = (e) => window.__pcm.push(Int16Array.from(e.inputBuffer.getChannelData(0), (v) => Math.max(-1, Math.min(1, v)) * 32767)); rec.connect(ac.destination); window.__rec = rec; window.__rate = ac.sampleRate; window.__tl = []; setInterval(() => window.__tl.push([Math.round(performance.now()), mr() > 0.008 ? 1 : 0, window.__rms() > 0.008 ? 1 : 0]), 50);
      navigator.mediaDevices.getUserMedia = async () => { await ac.resume(); return mic.stream.clone(); };
      window.__say = async (b64) => { const buf = await ac.decodeAudioData(Uint8Array.from(atob(b64), (c) => c.charCodeAt(0)).buffer); const s = ac.createBufferSource(); s.buffer = buf; s.connect(mic); s.connect(ma); s.connect(window.__rec); s.start(); await new Promise((r) => { s.onended = r; }); };
      const R = window.RTCPeerConnection; window.RTCPeerConnection = class extends R { constructor(...a) { super(...a); this.addEventListener('track', (e) => { const n = ac.createAnalyser(); n.fftSize = 1024; const rs = ac.createMediaStreamSource(new MediaStream([e.track])); rs.connect(n); rs.connect(window.__rec); const d = new Float32Array(1024); window.__rms = () => { n.getFloatTimeDomainData(d); return Math.sqrt(d.reduce((x, y) => x + y * y, 0) / 1024); }; }); } };
    });
    await p.goto(process.env.APP_URL || 'https://asha-motor-claims.vercel.app/', { waitUntil: 'networkidle2' });
    await p.waitForFunction(() => document.querySelector('bolna-widget')?.shadowRoot?.querySelector('button'), { timeout: 15000 });
    await p.evaluate(() => { const w = document.querySelector('bolna-widget'); w.setAttribute('transcript', 'final'); window.__tr = {}; for (const n of ['call-start', 'call-end', 'error']) w.addEventListener(n, (e) => window.__l.push([n, e.detail])); w.addEventListener('transcript', (e) => { const d = e.detail; if (d.removed) delete window.__tr[d.id]; else window.__tr[d.id] = { ...window.__tr[d.id], ...d }; }); w.shadowRoot.querySelector('button').click(); });
    const start = Date.now();
    const ended = () => p.evaluate(() => window.__l.some(([n]) => n !== 'call-start'));
    // Wait for the agent to speak, then for 2.6 s of quiet (long enough to span a tool call).
    const listen = async () => { const t0 = Date.now(); let first = 0, last = 0; while (Date.now() - start < CAP) { const v = await p.evaluate(() => window.__rms()); const n = Date.now(); if (v > 0.008) { first ||= n; last = n; } if (first && n - last > 2600) break; if (!first && n - t0 > 12000) break; await new Promise((r) => setTimeout(r, 40)); } return first ? first - t0 : null; };
    await listen();
    let seen = 0, idle = 0, endedAfterHandoverMs;
    while (Date.now() - start < CAP && !(await ended())) {
      const says = await p.evaluate(() => Object.values(window.__tr).filter((x) => x.role === 'assistant').map((x) => x.text));
      const last = says.slice(seen).join(' '); seen = says.length;
      if (/next handover|हैंडओवर/i.test(says.join(' '))) { const t0 = Date.now(); while (Date.now() - t0 < 25000 && !(await ended())) await new Promise((r) => setTimeout(r, 200)); endedAfterHandoverMs = (await ended()) ? Date.now() - t0 : null; break; }
      const rule = last && rules.find((r) => r.n > 0 && r.re.test(last));
      if (rule) { rule.n--; idle = 0; await p.evaluate((x) => window.__say(x), rule.clip); } else if (++idle > 2) break;
      await listen();
    }
    if (process.env.RECORD) { const x = await p.evaluate(async () => ({ rate: window.__rate, b64: await new Promise((r) => { const f = new FileReader(); f.onload = () => r(f.result.split(',')[1]); f.readAsDataURL(new Blob(window.__pcm)); }) })); fs.writeFileSync(`${process.env.RECORD}/${id}-${x.rate}.pcm`, Buffer.from(x.b64, 'base64')); }
    const tl = await p.evaluate(() => window.__tl);
    // Real reply delay: last caller sound to first agent sound after it.
    const gaps = []; let lastMic = 0; for (const [t, m, a] of tl) { if (m) lastMic = t; else if (a && lastMic && t - lastMic > 150) { gaps.push(t - lastMic); lastMic = 0; } }
    const cell = 10, strip = (k) => { let o = ''; for (let i = 0; i < tl.length; i += cell) o += tl.slice(i, i + cell).some((x) => x[k]) ? '#' : '.'; return o; };
    const out = await p.evaluate(() => ({ events: window.__l, transcript: Object.values(window.__tr).map((x) => `${x.role}: ${x.text}`) }));
    return { id: +id, seconds: Math.round((Date.now() - start) / 1000), replyDelayMs: gaps, endedAfterHandoverMs, caller: strip(1), agent: strip(2), ...out };
  } catch (e) { return { id: +id, error: e.message }; } finally { await b.close(); }
}
const ids = process.argv.slice(2), res = await Promise.all(ids.map(one));
// Read each transcript and add verdict and note by hand; a rerun clears them.
const f = new URL('./voice-results.json', import.meta.url), old = fs.existsSync(f) ? JSON.parse(fs.readFileSync(f)) : [];
fs.writeFileSync(f, JSON.stringify([...old.filter((o) => !res.some((r) => r.id === o.id)), ...res].sort((a, b) => a.id - b.id), null, 2));
console.log(JSON.stringify(res, null, 1));
