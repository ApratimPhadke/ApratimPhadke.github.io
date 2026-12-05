import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const tracks = z.enum(['firmware', 'robotics', 'linux', 'silicon', 'tools']);

const projects = defineCollection({
  loader: glob({ pattern: '*.{md,mdx}', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    command: z.string().optional(), // name shown in `~/projects/<command>`, defaults to slug
    tagline: z.string(),
    tracks: z.array(tracks).default([]),
    flagship: z.boolean().default(false),
    order: z.number().default(100),
    diagram: z.string().optional(), // key in src/diagrams/index.ts
    spec: z.object({
      platform: z.string().optional(),
      interfaces: z.string().optional(),
      tools: z.string().optional(),
      status: z.string().optional(),
      repo: z.string().url().optional(), // leave out until the repo is public
    }).default({}),
    verification: z.array(z.string()).default([]),
    related: z.array(z.string()).default([]),
    og: z.boolean().default(false),
    galleryFit: z.enum(['cover', 'contain']).default('contain'), // photos crop to fill; screenshots are shown whole
    metric: z.string().optional(), // one-line headline on the home card
    cover: z.enum(['auto', 'diagram']).default('auto'), // 'diagram' keeps the block diagram on the card even when photos exist
    stats: z.array(z.object({ value: z.string(), label: z.string() })).default([]),
  }),
});

const experience = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/experience' }),
  schema: z.object({
    org: z.string(),
    short: z.string(),
    role: z.string(),
    location: z.string(),
    stamp: z.string().optional(), // e.g. 2026-06
    dates: z.string().optional(), // shown under the heading
    order: z.number(),
    kpis: z.array(z.object({ value: z.string(), label: z.string() })).default([]),
    photos: z.array(z.string()).default([]), // project slugs whose photos are shown as a strip
  }),
});

export const collections = { projects, experience };
