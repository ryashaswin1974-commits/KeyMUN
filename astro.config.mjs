// @ts-check
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
  // Public address of the finished site. Only affects canonical URLs, sitemap
  // links and social-share previews — the site builds and runs fine either way.
  // Set a SITE_URL environment variable on the host, or edit the fallback here.
  site: process.env.SITE_URL || 'https://keymun.org',

  // Plain static HTML/CSS/JS — no server, no adapter, no host-specific runtime.
  output: 'static',
  
  // Build configuration
  build: {
    inlineStylesheets: 'auto',
  },
  
  // Vite configuration for better development experience
  vite: {
    optimizeDeps: {
      exclude: ['decap-cms-app'],
    },
  },
});
