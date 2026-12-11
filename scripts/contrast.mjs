// WCAG contrast check for every text/background token pair in both themes. Exit 1 on any AA failure.
import fs from 'node:fs';
const css = fs.readFileSync('src/styles/tokens.css', 'utf8');
const block = (re) => Object.fromEntries([...css.match(re)[1].matchAll(/--([\w-]+):\s*(#[0-9a-fA-F]{6})/g)].map((m) => [m[1], m[2]]));
const light = block(/:root\s*\{([^}]*)\}/);
const dark = { ...light, ...block(/:root\[data-theme='dark'\]\s*\{([^}]*)\}/) };
const lum = (h) => { const c = [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255).map((v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4)); return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2]; };
const ratio = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };
const pairs = [
  ['fg', 'bg', 4.5, 'body text'], ['fg', 'bg-2', 4.5, 'text on panels'],
  ['fg-dim', 'bg', 4.5, 'secondary text'], ['fg-dim', 'bg-2', 4.5, 'secondary text on panels'],
  ['accent', 'bg', 4.5, 'links / prompts'], ['accent', 'bg-2', 4.5, 'links on panels'],
  ['amber', 'bg', 4.5, 'highlights'], ['amber', 'bg-2', 4.5, 'highlights on panels'],
  ['on-accent', 'btn', 4.5, 'filled buttons / active chips'],
  ['fg', 'bg-3', 4.5, 'text on wells'], ['fg-dim', 'bg-3', 4.5, 'secondary text on wells'], ['accent', 'bg-3', 4.5, 'links on wells'], ['amber', 'bg-3', 4.5, 'highlights on wells'],
  ['focus', 'bg', 3, 'focus ring (non-text, 3:1)'], ['ctl', 'bg', 3, 'control borders (3:1)'], ['ctl', 'bg-2', 3, 'control borders on cards (3:1)'],
];
let bad = 0;
for (const [name, t] of [['light', light], ['dark', dark]]) {
  console.log(`\n${name} theme`);
  for (const [f, b, min, note] of pairs) {
    const r = ratio(t[f], t[b]); const ok = r >= min; if (!ok) bad++;
    console.log(`  ${ok ? 'PASS' : 'FAIL'}  ${r.toFixed(2).padStart(5)}:1  (min ${min})  ${f} on ${b}  ${note}`);
  }
}
console.log(bad ? `\n${bad} FAILURE(S)` : '\nAll pairs pass WCAG AA.');
process.exit(bad ? 1 : 0);
