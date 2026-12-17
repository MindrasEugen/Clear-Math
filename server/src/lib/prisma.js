import { PrismaPg } from '@prisma/adapter-pg'
import { PrismaClient } from '../generated/prisma/client.ts'
import { config } from '../config.js'

// Un solo client Prisma per tutto il server.
// schema: le query usano le tabelle dello schema aaa1 (ADR 0005), sia in locale sia su Supabase.
const adapter = new PrismaPg({ connectionString: config.databaseUrl }, { schema: config.databaseSchema })

export const prisma = new PrismaClient({ adapter })
