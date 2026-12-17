import 'dotenv/config'
import { defineConfig } from 'prisma/config'

// La CLI di Prisma (migrazioni) usa DIRECT_URL; l'applicazione usa DATABASE_URL tramite
// l'adapter di Postgres (src/lib/prisma.js).
// process.env invece di env(): così `prisma generate` (postinstall) funziona anche senza database.

/** Aggiunge ?schema= all'indirizzo: le tabelle di Clear-Math stanno nello schema aaa1 (ADR 0005). */
function withSchema(url, schema) {
  if (!url || !schema || schema === 'public') return url ?? ''
  const parsed = new URL(url)
  parsed.searchParams.set('schema', schema)
  return parsed.toString()
}

export default defineConfig({
  schema: 'prisma/schema.prisma',
  migrations: {
    path: 'prisma/migrations',
  },
  datasource: {
    url: withSchema(process.env.DIRECT_URL, process.env.DATABASE_SCHEMA),
  },
})
