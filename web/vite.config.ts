import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  server: {
    host: '0.0.0.0',
    port: 5173,
    strictPort: true,
    proxy: {
      // Proxy API requests to the Rust engine running on 8080
      '/v1': { target: process.env.STRATA_ENGINE || 'http://127.0.0.1:8080', changeOrigin: true },
      '/api': { target: process.env.STRATA_ENGINE || 'http://127.0.0.1:8080', changeOrigin: true },
      '/health': { target: process.env.STRATA_ENGINE || 'http://127.0.0.1:8080', changeOrigin: true },
      '/tokenize': { target: process.env.STRATA_ENGINE || 'http://127.0.0.1:8080', changeOrigin: true },
      '/detokenize': { target: process.env.STRATA_ENGINE || 'http://127.0.0.1:8080', changeOrigin: true },
      '/slots': { target: process.env.STRATA_ENGINE || 'http://127.0.0.1:8080', changeOrigin: true },
      '/metrics': { target: process.env.STRATA_ENGINE || 'http://127.0.0.1:8080', changeOrigin: true },
      '/katex': { target: process.env.STRATA_ENGINE || 'http://127.0.0.1:8080', changeOrigin: true },
    },
  },
  plugins: [react(), tailwindcss()],
  resolve: { alias: { '@': '/src' } },
  build: { outDir: 'dist' },
});
