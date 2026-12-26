import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

const destination = new URL(process.env.SITE_URL || 'https://alienx2001.github.io/');

export default defineConfig({
  site: destination.origin,
  base: destination.pathname,
  trailingSlash: 'always',
  output: 'static',
  compressHTML: true,
  vite: { build: { sourcemap: false, minify: true } },
  integrations: [sitemap()],
  devToolbar: { enabled: false },
});
