import type { ImageMetadata } from 'astro';

// Drop images into assets/raw/<project-slug>/ and they appear on the card/page automatically.
// Optional assets/raw/<slug>/alt.json maps file name -> alt text. Without an entry, alt falls back to a humanised file name.
// The headshot lives in assets/raw/profile/headshot.(jpg|jpeg|png|webp).
export interface Pic { src: ImageMetadata; alt: string }

const files = import.meta.glob<{ default: ImageMetadata }>('/assets/raw/*/*.{jpg,jpeg,png,webp,JPG,JPEG,PNG}', { eager: true });
const alts = import.meta.glob<Record<string, string>>('/assets/raw/*/alt.json', { eager: true, import: 'default' });

const human = (file: string) => file.replace(/\.[^.]+$/, '').replace(/[-_]+/g, ' ').trim();
const bySlug: Record<string, Pic[]> = {};
for (const [path, mod] of Object.entries(files).sort(([a], [b]) => a.localeCompare(b))) {
  const [, , , slug, file] = path.split('/');
  const alt = alts[`/assets/raw/${slug}/alt.json`]?.[file] ?? human(file);
  (bySlug[slug] ??= []).push({ src: mod.default, alt });
}

export const imagesFor = (slug: string): Pic[] => bySlug[slug] ?? [];
export const headshot = (): ImageMetadata | undefined =>
  (bySlug['profile']?.find((p) => /headshot/i.test(p.alt)) ?? bySlug['profile']?.[0])?.src;
