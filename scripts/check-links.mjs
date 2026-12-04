// Link checker over dist/. Internal: file + #anchor exist. External: HEAD then GET (linkedin.com status 999 is accepted).
import fs from 'node:fs';
import path from 'node:path';
const dist = 'dist';
const pages = [];
(function walk(d) { for (const e of fs.readdirSync(d, { withFileTypes: true })) { const p = path.join(d, e.name); e.isDirectory() ? walk(p) : p.endsWith('.html') && pages.push(p); } })(dist);
const idsOf = {}; const html = {};
for (const p of pages) { html[p] = fs.readFileSync(p, 'utf8'); idsOf[p] = new Set([...html[p].matchAll(/\sid="([^"]+)"/g)].map((m) => m[1])); }
const site = 'https://apratimphadke.github.io';
const toFile = (u) => { let f = path.join(dist, decodeURI(u)); if (u.endsWith('/')) f = path.join(f, 'index.html'); return f; };
const external = new Map(); let bad = 0, count = 0;
function check(from, url) {
  const [u, hash] = url.split('#'); const f = toFile(u || '/');
  if (!fs.existsSync(f)) { console.log(`BROKEN     ${from}: ${url}`); bad++; return; }
  if (hash && f.endsWith('.html') && !idsOf[f]?.has(hash)) { console.log(`NO ANCHOR  ${from}: ${url}`); bad++; }
}
for (const p of pages) {
  const pageUrl = '/' + path.relative(dist, p).replace(/index\.html$/, '');
  for (const m of html[p].matchAll(/\s(?:href|src)="([^"]*)"/g)) {
    const raw = m[1]; if (!raw || raw.startsWith('data:') || raw.startsWith('mailto:')) continue; count++;
    if (/^https?:\/\//.test(raw)) { raw.startsWith(site) ? check(p, raw.slice(site.length) || '/') : external.set(raw, p); }
    else check(p, raw.startsWith('#') ? pageUrl + raw : raw);
  }
}
async function ext(u) {
  for (const method of ['HEAD', 'GET']) {
    try {
      const r = await fetch(u, { method, redirect: 'follow', signal: AbortSignal.timeout(15000) });
      if (r.ok || (r.status === 999 && u.includes('linkedin.com')) || method === 'GET') return r.status;
    } catch (e) { if (method === 'GET') return String(e.cause?.code ?? e.message); }
  }
}
for (const [u] of external) {
  const s = await ext(u); const ok = s === 200 || (s === 999 && u.includes('linkedin.com'));
  console.log(`${ok ? 'ok ' : 'BAD'} ${s}  ${u}`); if (!ok) bad++;
}
console.log(`\nchecked ${count} links in ${pages.length} pages (${external.size} external): ${bad} problem(s)`);
process.exit(bad ? 1 : 0);
