// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  site: 'https://rocioperiago.com',
  // Todas las URLs con barra final (/trabajos/). Vercel redirige las variantes sin barra (ver vercel.json).
  trailingSlash: 'always',
  build: {
    format: 'directory',
  },
  integrations: [
    sitemap({
      // Las fichas de proyecto (/servicios/<proyecto>) ya no se enlazan desde ninguna página.
      // Las páginas legales llevan noindex y tampoco van al sitemap.
      filter: (page) => {
        const path = new URL(page).pathname;
        return !/\/servicios\/[^/]+\/?$/.test(path) && !/^\/(aviso-legal|politica-privacidad|politica-cookies)\/?$/.test(path);
      },
    }),
  ],
});
