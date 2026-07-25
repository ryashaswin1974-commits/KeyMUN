// @ts-check
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
  site: 'https://keymun.org',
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
