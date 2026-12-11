import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import mdx from '@astrojs/mdx';

// User site (ApratimPhadke.github.io) is served from the root, so no `base`.
export default defineConfig({
  site: 'https://apratimphadke.github.io',
  trailingSlash: 'always',
  integrations: [mdx(), sitemap()],
  build: { inlineStylesheets: 'always' },
});
