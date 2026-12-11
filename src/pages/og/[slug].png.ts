import type { APIRoute, GetStaticPaths } from 'astro';
import { getCollection } from 'astro:content';
import satori from 'satori';
import { Resvg } from '@resvg/resvg-js';
import sharp from 'sharp';
import fs from 'node:fs';
import path from 'node:path';
import { site } from '../../data/site';

const font = (w: number) => fs.readFileSync(path.resolve(`node_modules/@fontsource/jetbrains-mono/files/jetbrains-mono-latin-${w}-normal.woff`));
const C = { bg: '#f3f7f2', fg: '#12261f', dim: '#4a5d54', accent: '#1f6a4c', amber: '#8a5a12', line: '#cfdcd3', btn: '#173f32', card: '#ffffff' };

export const getStaticPaths: GetStaticPaths = async () => {
  const flagships = (await getCollection('projects')).filter((p) => p.data.og);
  return [
    { params: { slug: 'home' }, props: { kind: 'home', title: site.headline, sub: '' } },
    ...flagships.map((p) => ({ params: { slug: p.id }, props: { kind: 'project', title: p.data.title, sub: p.data.tagline } })),
  ];
};

async function headshotUri(): Promise<string | undefined> {
  const dir = path.resolve('assets/raw/profile');
  if (!fs.existsSync(dir)) return;
  const f = fs.readdirSync(dir).find((n) => /headshot\.(jpe?g|png|webp)$/i.test(n));
  if (!f) return;
  const buf = await sharp(path.join(dir, f)).rotate().resize(300, 300, { fit: 'cover', position: 'attention' }).jpeg({ quality: 82 }).toBuffer();
  return `data:image/jpeg;base64,${buf.toString('base64')}`;
}

const el = (type: string, style: Record<string, any>, children?: any) => ({ type, props: { style, children } });

export const GET: APIRoute = async ({ props }) => {
  const { kind, title, sub } = props as { kind: string; title: string; sub: string };
  const photo = kind === 'home' ? await headshotUri() : undefined;
  const mono = el('div', { display: 'flex', flexShrink: 0, width: 220, height: 220, border: `2px solid ${C.line}`, alignItems: 'center', justifyContent: 'center', fontSize: 96, fontWeight: 700, color: C.accent, background: C.card }, 'AP');
  const side = photo ? { type: 'img', props: { src: photo, width: 220, height: 220, style: { flexShrink: 0, border: `2px solid ${C.line}` } } } : mono;
  const tree = el('div', { display: 'flex', flexDirection: 'column', width: 1200, height: 630, boxSizing: 'border-box', background: C.bg, color: C.fg, padding: 64, fontFamily: 'JetBrains Mono', justifyContent: 'space-between' }, [
    el('div', { display: 'flex', fontSize: 24, color: C.bg, background: C.btn, borderRadius: 999, padding: '10px 22px', fontWeight: 700, alignSelf: 'flex-start', letterSpacing: 3 }, kind === 'home' ? 'PORTFOLIO' : 'PROJECT'),
    el('div', { display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 48 }, [
      el('div', { display: 'flex', flexDirection: 'column', width: kind === 'home' ? 780 : 1072, gap: 20 }, [
        el('div', { display: 'flex', fontSize: kind === 'home' ? 40 : 48, fontWeight: 700, lineHeight: 1.2 }, title),
        sub ? el('div', { display: 'flex', fontSize: 28, color: C.dim, lineHeight: 1.35 }, sub) : el('div', { display: 'flex' }, ''),
      ]),
      ...(kind === 'home' ? [side] : []),
    ]),
    el('div', { display: 'flex', justifyContent: 'space-between', fontSize: 28 }, [
      el('div', { display: 'flex', color: C.amber, fontWeight: 700 }, site.name),
      el('div', { display: 'flex', color: C.dim }, 'apratimphadke.github.io'),
    ]),
  ]);
  const svg = await satori(tree as any, {
    width: 1200, height: 630,
    fonts: [
      { name: 'JetBrains Mono', data: font(400), weight: 400, style: 'normal' },
      { name: 'JetBrains Mono', data: font(700), weight: 700, style: 'normal' },
    ],
  });
  const png = new Resvg(svg).render().asPng();
  return new Response(png, { headers: { 'Content-Type': 'image/png' } });
};
