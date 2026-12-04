// Prepares images in assets/raw/ and public/ in place: strips EXIF/XMP/IPTC (incl. GPS), bakes in rotation,
// caps the long edge at 2400 px, fails on any file over 5 MB, and warns about images with no alt text entry.
import sharp from 'sharp';
import fs from 'node:fs';
import path from 'node:path';
const exts = /\.(jpe?g|png|webp)$/i;
const MAX = 2400, LIMIT = 5 * 1024 * 1024;
function* walk(d) {
  if (!fs.existsSync(d)) return;
  for (const e of fs.readdirSync(d, { withFileTypes: true })) {
    const p = path.join(d, e.name);
    if (e.isDirectory()) yield* walk(p); else if (exts.test(e.name)) yield p;
  }
}
let n = 0, fail = 0;
for (const f of [...walk('assets/raw'), ...walk('public')]) {
  const m = await sharp(f).metadata();
  const meta = m.exif || m.xmp || m.iptc;
  const big = Math.max(m.width ?? 0, m.height ?? 0) > MAX;
  if (meta || big) {
    const buf = await sharp(f).rotate().resize({ width: MAX, height: MAX, fit: 'inside', withoutEnlargement: true }).toBuffer();
    fs.writeFileSync(f, buf);
    console.log(`prepared: ${f}${meta ? ' (metadata stripped)' : ''}${big ? ' (downscaled)' : ''}`); n++;
  }
  if (fs.statSync(f).size > LIMIT) { console.log(`TOO BIG (>5 MB): ${f}`); fail++; }
  const [root, slug, file] = f.split(path.sep);
  if (root === 'assets' && f.split(path.sep)[2] && slug === 'raw') {
    const dir = path.dirname(f); const altFile = path.join(dir, 'alt.json');
    const alts = fs.existsSync(altFile) ? JSON.parse(fs.readFileSync(altFile, 'utf8')) : {};
    if (!alts[path.basename(f)] && !dir.endsWith('profile')) console.log(`note: no alt text for ${f} (add it to ${altFile})`);
  }
}
console.log(`strip-exif: ${n} file(s) rewritten, ${fail} oversized`);
process.exit(fail ? 1 : 0);
