import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
  site: 'https://urukais.com',
  // host 0.0.0.0 + allowedHosts: el sitio se sirve también desde contenedores
  // y dominios de preview; en producción manda el `site` de arriba.
  server: { host: '0.0.0.0', port: 4321, allowedHosts: true },
  preview: { host: '0.0.0.0', port: 4321 },
});
