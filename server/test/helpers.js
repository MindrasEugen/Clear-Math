import request from 'supertest'
import { app } from '../src/app.js'
import { prisma } from '../src/lib/prisma.js'

export const ORIGIN = 'http://localhost:3000'

/** Svuota le tabelle tra un test e l'altro (gli utenti trascinano con sé sessioni, account e progressi). */
export async function resetDatabase() {
  // Le schede degli ospiti non sono legate a un utente: vanno cancellate a parte
  await prisma.worksheet.deleteMany()
  await prisma.verification.deleteMany()
  await prisma.user.deleteMany()
}

let counter = 0

/** Registra un utente e restituisce un agent di supertest che conserva il cookie di sessione. */
export async function signUp(overrides = {}) {
  counter += 1
  const agent = request.agent(app)
  const body = {
    name: 'Prova',
    email: `utente${counter}-${Date.now()}@example.com`,
    password: 'password-di-prova-123',
    role: 'student',
    age: 15,
    ...overrides,
  }
  const res = await agent.post('/api/auth/sign-up/email').set('Origin', ORIGIN).send(body)
  return { agent, res, body }
}

export { app, prisma, request }
