import { defineConfig } from 'astro/config';

import sitemap from '@astrojs/sitemap';

// The site is served from https://wbare36.github.io/Website/
// If you move it to a custom domain, set `site` to that domain and `base` to '/'.
export default defineConfig({
  site: 'https://wbare36.github.io',
  base: '/Website',
  trailingSlash: 'ignore',
  integrations: [sitemap()],
});