import { betterAuth } from 'better-auth'
import { prismaAdapter } from 'better-auth/adapters/prisma'
import { APIError, createAuthMiddleware } from 'better-auth/api'
import { config } from '../config.js'
import { prisma } from './prisma.js'

export const ROLES = ['student', 'teacher']
export const MIN_AGE = 6
export const MAX_AGE = 120
// Sotto questa età serve la conferma di un genitore (in Italia: 14 anni, ADR 0008)
export const PARENTAL_CONSENT_AGE = 14

/**
 * Controlla i dati extra della registrazione: ruolo, età e conferma del genitore.
 * Il ruolo lo sceglie l'utente (ADR 0008), quindi va controllato qui: senza questo controllo
 * un client potrebbe mandare "role": "admin" e Better Auth lo salverebbe.
 */
export function validateSignUp(body) {
  const { role, age, parentalConsent } = body ?? {}
  if (!ROLES.includes(role)) {
    throw new APIError('BAD_REQUEST', { message: 'Ruolo non valido: scegli studente o insegnante' })
  }
  if (!Number.isInteger(age) || age < MIN_AGE || age > MAX_AGE) {
    throw new APIError('BAD_REQUEST', { message: `Età non valida: inserisci un numero tra ${MIN_AGE} e ${MAX_AGE}` })
  }
  if (role === 'teacher' && age < 18) {
    throw new APIError('BAD_REQUEST', { message: 'Per un account insegnante serve avere almeno 18 anni' })
  }
  if (age < PARENTAL_CONSENT_AGE && parentalConsent !== true) {
    throw new APIError('BAD_REQUEST', {
      message: 'Sotto i 14 anni serve la conferma di un genitore o di chi ne fa le veci',
    })
  }
}

export const auth = betterAuth({
  baseURL: config.baseUrl,
  secret: config.authSecret,
  // Rifiuta le richieste da origini non elencate (protezione CSRF)
  trustedOrigins: config.clientOrigins,
  // Utenti, sessioni e account stanno nel database di Clear-Math (schema aaa1)
  database: prismaAdapter(prisma, { provider: 'postgresql' }),
  emailAndPassword: { enabled: true },
  advanced: {
    // Better Auth spegne il controllo dell'origine quando gira nei test (NODE_ENV=test):
    // lo teniamo acceso, così i test provano lo stesso comportamento della produzione.
    disableOriginCheck: false,
  },
  user: {
    // Il model Prisma si chiama User, la tabella AAA1_clearmath_User (@@map nello schema)
    additionalFields: {
      role: { type: 'string', required: true, defaultValue: 'student', input: true },
      age: { type: 'number', required: true, input: true },
      // Data della conferma = data di creazione dell'utente (createdAt)
      parentalConsent: { type: 'boolean', required: false, defaultValue: false, input: true },
    },
  },
  hooks: {
    before: createAuthMiddleware(async (ctx) => {
      if (ctx.path === '/sign-up/email') {
        validateSignUp(ctx.body)
      }
      // Ruolo, età e conferma si decidono solo alla registrazione: dopo, nessuno li cambia
      // dal client (altrimenti uno studente potrebbe diventare insegnante con /update-user).
      if (ctx.path === '/update-user') {
        const body = ctx.body ?? {}
        if ('role' in body || 'age' in body || 'parentalConsent' in body) {
          throw new APIError('BAD_REQUEST', { message: 'Ruolo, età e conferma non si possono modificare' })
        }
      }
    }),
  },
})
