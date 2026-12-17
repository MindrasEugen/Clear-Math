import { execSync } from 'node:child_process'
import dotenv from 'dotenv'

// Prima di tutti i test: porta il database dei test all'ultima migrazione.
export default function setup() {
  const env = dotenv.config({ quiet: true }).parsed ?? {}
  const { hostname } = new URL(env.TEST_DATABASE_URL)
  if (!['localhost', '127.0.0.1'].includes(hostname)) {
    throw new Error('TEST_DATABASE_URL deve puntare al Postgres locale')
  }
  execSync('pnpm exec prisma migrate deploy', {
    stdio: 'ignore',
    env: { ...process.env, DIRECT_URL: env.TEST_DATABASE_URL, DATABASE_SCHEMA: env.DATABASE_SCHEMA },
  })
}
