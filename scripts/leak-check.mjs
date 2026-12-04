// Scans dist/ for strings that must never ship, and lists every number in visible text.
// The email is read from src/data/site.ts so it is not repeated here.
import fs from 'node:fs';
import path from 'node:path';
const siteTs = fs.readFileSync('src/data/site.ts', 'utf8');
const user = siteTs.match(/emailUser:\s*'([^']+)'/)[1];
const domain = siteTs.match(/emailDomain:\s*'([^']+)'/)[1];
const user2 = siteTs.match(/email2User:\s*'([^']+)'/)[1];
const domain2 = siteTs.match(/email2Domain:\s*'([^']+)'/)[1];
const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const forbidden = [
  [/TODO|CONFIRM/, 'placeholder marker'],
  [new RegExp(esc(user) + '@' + esc(domain), 'i'), 'plaintext email'],
  [new RegExp(esc(user2) + '@' + esc(domain2), 'i'), 'plaintext college email'],
  [/\+\d{2}[\s-]?\d{5}[\s-]?\d{5}|\b\d{10}\b/, 'phone-like number'],
  [/\b(date of birth|DOB)\b/i, 'date of birth'],
];
const files = [];
(function walk(d) { for (const e of fs.readdirSync(d, { withFileTypes: true })) { const p = path.join(d, e.name); e.isDirectory() ? walk(p) : /\.(html|xml|txt|webmanifest|js|css)$/.test(p) && files.push(p); } })('dist');
let bad = 0;
// Private deny-list: scripts/forbidden.local.txt (gitignored, one regex per line) so those names never enter the repo.
if (fs.existsSync('scripts/forbidden.local.txt')) {
  for (const line of fs.readFileSync('scripts/forbidden.local.txt', 'utf8').split('\n').filter(Boolean)) forbidden.push([new RegExp(line, 'i'), 'private deny-list']);
} else console.log('WARNING: scripts/forbidden.local.txt missing, private deny-list not checked');
for (const f of files) { const t = fs.readFileSync(f, 'utf8'); for (const [re, why] of forbidden) { const m = t.match(re); if (m) { console.log(`LEAK  ${f}: ${why}`); bad++; } } }
const nums = new Map();
for (const f of files.filter((f) => f.endsWith('.html'))) {
  const t = fs.readFileSync(f, 'utf8').replace(/<(script|style)[\s\S]*?<\/\1>/g, ' ').replace(/<[^>]+>/g, ' ');
  for (const m of t.matchAll(/[−-]?\d[\d,.]*(?:%)?/g)) { const k = m[0]; if (!nums.has(k)) nums.set(k, new Set()); nums.get(k).add(path.relative('dist', f)); }
}
console.log(`\nNumbers in visible text (${nums.size} distinct):`);
for (const [k, v] of [...nums].sort()) console.log(`  ${k.padEnd(14)} ${[...v].slice(0, 2).join(', ')}${v.size > 2 ? ' +' + (v.size - 2) : ''}`);
console.log(bad ? `\n${bad} LEAK(S)` : '\nNo forbidden strings found.');
process.exit(bad ? 1 : 0);
