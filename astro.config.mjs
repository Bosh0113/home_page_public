// @ts-check
import { defineConfig } from 'astro/config';

// SITE_URL / BASE_PATH are set by the GitHub Pages workflow.
// With a custom domain, set BASE_PATH to "/" (or leave it unset).
export default defineConfig({
  site: process.env.SITE_URL || 'https://bosh0113.github.io',
  base: process.env.BASE_PATH || '/',
  trailingSlash: 'ignore',
  build: { format: 'directory' },
});
