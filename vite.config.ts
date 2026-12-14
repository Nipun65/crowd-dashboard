import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

const target = 'https://hiring-dev.internal.kloudspot.com';

export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      '/api': { target, changeOrigin: true },
      '/socket.io': { target, changeOrigin: true, ws: true },
    },
  },
});
