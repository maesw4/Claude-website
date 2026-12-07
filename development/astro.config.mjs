import { defineConfig } from 'astro/config';
import vercel from '@astrojs/vercel';

// Pages stay pre-rendered static HTML. Only routes that opt out with
// `export const prerender = false` (src/pages/api/audit.ts) run as Vercel functions.
export default defineConfig({
  site: 'https://autoflowstudio.net',
  output: 'static',
  adapter: vercel(),
  server: { port: 4321 },
  devToolbar: { enabled: false },
});
