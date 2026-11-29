// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

// Site statique : `npm run build` produit le dossier `dist/`,
// déployable tel quel sur Cloudflare Pages, Netlify ou Vercel.
export default defineConfig({
  site: 'https://miroir.fr',
  trailingSlash: 'never',
  build: { format: 'file' },
  integrations: [sitemap()],
  vite: { plugins: [tailwindcss()] },
});
