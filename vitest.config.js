/**
 * Configurazione Vitest per Clear-math
 * Compatibile con Vite 5, ambiente Node (nessun jsdom)
 */
import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    environment: 'node',
    globals: true,
    include: ['src/**/*.{test,spec}.{js,mjs,cjs,ts,mts,cts}'],
    coverage: {
      provider: 'v8',
      reporter: ['text', 'json', 'html'],
      include: ['src/utils/**/*.js'],
      exclude: ['src/**/*.test.js', 'src/**/__tests__/**']
    }
  }
});
