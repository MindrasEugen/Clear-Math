import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: {
    port: 3000,
    open: true,
    // Le chiamate a /api vanno al server Express (cartella server/): così frontend e server
    // sembrano lo stesso sito e il cookie di sessione funziona senza configurazioni in più.
    proxy: {
      '/api': 'http://localhost:4000'
    }
  },
  build: {
    outDir: 'dist',
    sourcemap: true
  }
});
