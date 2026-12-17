import { afterAll, beforeEach, describe, expect, it } from 'vitest'
import { ORIGIN, prisma, request, app, resetDatabase, signUp } from './helpers.js'

beforeEach(resetDatabase)
afterAll(() => prisma.$disconnect())

describe('registrazione', () => {
  it('crea uno studente con età e ruolo', async () => {
    const { res, body } = await signUp({ role: 'student', age: 16 })
    expect(res.status).toBe(200)
    const user = await prisma.user.findUnique({ where: { email: body.email } })
    expect(user).toMatchObject({ role: 'student', age: 16, parentalConsent: false })
  })

  it('crea un insegnante maggiorenne', async () => {
    const { res } = await signUp({ role: 'teacher', age: 40 })
    expect(res.status).toBe(200)
  })

  it('rifiuta un ruolo non previsto (es. admin)', async () => {
    const { res } = await signUp({ role: 'admin' })
    expect(res.status).toBe(400)
    expect(await prisma.user.count()).toBe(0)
  })

  it('rifiuta la registrazione senza ruolo o senza età', async () => {
    expect((await signUp({ role: undefined })).res.status).toBe(400)
    expect((await signUp({ age: undefined })).res.status).toBe(400)
    expect((await signUp({ age: '15' })).res.status).toBe(400)
    expect((await signUp({ age: 3 })).res.status).toBe(400)
    expect(await prisma.user.count()).toBe(0)
  })

  it('rifiuta un insegnante minorenne', async () => {
    const { res } = await signUp({ role: 'teacher', age: 16 })
    expect(res.status).toBe(400)
  })

  it('sotto i 14 anni rifiuta senza la conferma del genitore', async () => {
    const { res } = await signUp({ age: 10 })
    expect(res.status).toBe(400)
    expect(res.body.message).toMatch(/genitore/)
    expect((await signUp({ age: 13, parentalConsent: 'true' })).res.status).toBe(400)
    expect(await prisma.user.count()).toBe(0)
  })

  it('sotto i 14 anni accetta con la conferma e la salva', async () => {
    const { res, body } = await signUp({ age: 10, parentalConsent: true })
    expect(res.status).toBe(200)
    const user = await prisma.user.findUnique({ where: { email: body.email } })
    expect(user.parentalConsent).toBe(true)
  })

  it('rifiuta una richiesta da un\'origine non ammessa', async () => {
    const res = await request(app)
      .post('/api/auth/sign-up/email')
      .set('Origin', 'http://sito-estraneo.example')
      .send({ name: 'X', email: 'x@example.com', password: 'password-di-prova-123', role: 'student', age: 20 })
    expect(res.status).toBe(403)
    expect(await prisma.user.count()).toBe(0)
  })
})

describe('dopo la registrazione', () => {
  it('/api/me restituisce ruolo ed età, senza dati sensibili', async () => {
    const { agent } = await signUp({ role: 'teacher', age: 35 })
    const res = await agent.get('/api/me')
    expect(res.status).toBe(200)
    expect(res.body).toMatchObject({ role: 'teacher', age: 35 })
    expect(Object.keys(res.body).sort()).toEqual(['age', 'email', 'id', 'name', 'role'])
  })

  it('ruolo ed età non si cambiano con update-user', async () => {
    const { agent, body } = await signUp({ role: 'student', age: 15 })
    const res = await agent.post('/api/auth/update-user').set('Origin', ORIGIN).send({ role: 'teacher' })
    expect(res.status).toBe(400)
    const ageRes = await agent.post('/api/auth/update-user').set('Origin', ORIGIN).send({ age: 30 })
    expect(ageRes.status).toBe(400)
    const user = await prisma.user.findUnique({ where: { email: body.email } })
    expect(user).toMatchObject({ role: 'student', age: 15 })
  })

  it('il nome invece si può cambiare', async () => {
    const { agent } = await signUp()
    const res = await agent.post('/api/auth/update-user').set('Origin', ORIGIN).send({ name: 'Nuovo nome' })
    expect(res.status).toBe(200)
  })
})

describe('rotte per ruolo', () => {
  it('senza login: 401', async () => {
    expect((await request(app).get('/api/me')).status).toBe(401)
    expect((await request(app).get('/api/teacher/status')).status).toBe(401)
  })

  it('studente sulla rotta degli insegnanti: 403', async () => {
    const { agent } = await signUp({ role: 'student' })
    expect((await agent.get('/api/teacher/status')).status).toBe(403)
  })

  it('insegnante sulla rotta degli insegnanti: 200', async () => {
    const { agent } = await signUp({ role: 'teacher', age: 30 })
    expect((await agent.get('/api/teacher/status')).status).toBe(200)
  })

  it('dopo il logout torna 401', async () => {
    const { agent } = await signUp()
    await agent.post('/api/auth/sign-out').set('Origin', ORIGIN).send({})
    expect((await agent.get('/api/me')).status).toBe(401)
  })
})
