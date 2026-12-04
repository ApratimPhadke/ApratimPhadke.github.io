// One-off: generates favicon set from a simple "AP" monogram. Output is committed in public/.
import sharp from 'sharp';
import fs from 'node:fs';
const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" fill="#0a0e0b"/><rect x="3" y="3" width="58" height="58" fill="none" stroke="#34453a" stroke-width="2"/><text x="32" y="43" text-anchor="middle" font-family="monospace" font-weight="700" font-size="30" fill="#4ee07f">AP</text></svg>`;
fs.writeFileSync('public/favicon.svg', svg);
const png = (s) => sharp(Buffer.from(svg)).resize(s, s).png().toBuffer();
fs.writeFileSync('public/apple-touch-icon.png', await png(180));
fs.writeFileSync('public/icon-192.png', await png(192));
fs.writeFileSync('public/icon-512.png', await png(512));
// favicon.ico wrapping a 32px PNG
const p32 = await png(32);
const hdr = Buffer.alloc(22);
hdr.writeUInt16LE(0, 0); hdr.writeUInt16LE(1, 2); hdr.writeUInt16LE(1, 4);
hdr[6] = 32; hdr[7] = 32; hdr.writeUInt16LE(1, 10); hdr.writeUInt16LE(32, 12);
hdr.writeUInt32LE(p32.length, 14); hdr.writeUInt32LE(22, 18);
fs.writeFileSync('public/favicon.ico', Buffer.concat([hdr, p32]));
fs.writeFileSync('public/site.webmanifest', JSON.stringify({ name: 'Apratim Phadke', short_name: 'AP', icons: [{ src: '/icon-192.png', sizes: '192x192', type: 'image/png' }, { src: '/icon-512.png', sizes: '512x512', type: 'image/png' }], theme_color: '#0a0e0b', background_color: '#0a0e0b', display: 'browser' }));
