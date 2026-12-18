import { defineConfig } from 'vitest/config'
import dotenv from 'dotenv'

// I test usano SEMPRE il database dei test (clearmath_test): mai quello di sviluppo o di Supabase.
// Le variabili vanno impostate qui, prima che src/config.js le legga.
const env = dotenv.config({ quiet: true }).parsed ?? {}
if (!env.TEST_DATABASE_URL) {
  throw new Error('TEST_DATABASE_URL manca in server/.env')
}

export default defineConfig({
  test: {
    env: {
      DATABASE_URL: env.TEST_DATABASE_URL,
      DIRECT_URL: env.TEST_DATABASE_URL,
      // Nei test si fanno molte richieste di fila: il limite vero è provato a parte (rateLimit.test.js)
      RATE_LIMIT_CREATE: '1000',
      RATE_LIMIT_CHECK: '1000',
    },
    globalSetup: './test/global-setup.js',
    // Un file alla volta: condividono lo stesso database
    fileParallelism: false,
  },
})
