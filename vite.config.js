import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    proxy: {
      '/api/v1/': {
        target: 'https://pulsework-backend-unwl.onrender.com',
        changeOrigin: true,
        headers: { origin: '', cookie: '' },
      },
    },
  },
});
