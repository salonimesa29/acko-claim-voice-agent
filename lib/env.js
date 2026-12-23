import fs from 'node:fs';
// Local runs read .env.local; on Vercel the variables are already set.
try {
  for (const l of fs.readFileSync(new URL('../.env.local', import.meta.url), 'utf8').split(/\r?\n/)) {
    const m = l.match(/^([A-Z_]+)=(.*)$/);
    if (m && process.env[m[1]] === undefined) process.env[m[1]] = m[2].trim().replace(/^"(.*)"$/, '$1');
  }
} catch {}
export const env = (k) => (process.env[k] || '').trim();
