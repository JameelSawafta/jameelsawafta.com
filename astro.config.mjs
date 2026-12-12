// @ts-check
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://jameelsawafta.com',
  trailingSlash: 'ignore',
  // Hide Astro's floating dev toolbar during `npm run dev` (it never ships to the live site).
  devToolbar: { enabled: false },
  build: {
    // One small stylesheet per page: inlining it removes a render-blocking request.
    inlineStylesheets: 'always',
  },
});
