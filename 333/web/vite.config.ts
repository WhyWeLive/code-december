import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';
import tailwindcss from '@tailwindcss/vite';

const base = '/proxy/5173/';

export default defineConfig({
  base,
  plugins: [
    {
      name: 'gigaide-proxy',
      configureServer(server) {
        server.middlewares.use((req, _res, next) => {
          if (req.url && !req.url.startsWith(base)) {
            req.url = base + req.url.replace(/^\//, '');
          }
          next();
        });
      },
    },
    react(),
    tailwindcss(),
  ],
  server: {
    allowedHosts: true,
  },
});