import { afterAll, beforeEach, describe, expect, it } from 'vitest'
import { prisma, request, app, resetDatabase, signUp } from './helpers.js'

beforeEach(resetDatabase)
afterAll(() => prisma.$disconnect())

const validProgress = {
  selectedGrade: 5,
  selectedTopics: ['g5_numeri_frazioni'],
  globalDiff: 'mid',
  topicDiffs: { g5_numeri_frazioni: 'high' },
  studentAnswers: { 'es-1': '3/4' },
  recordedExerciseIds: ['es-1'],
  progressStats: { totalCompleted: 1, totalCorrect: 1, completedToday: 1, correctToday: 1, lastActiveDate: '17/12/2026' },
}

describe('progressi', () => {
  it('senza login: 401 in lettura e scrittura', async () => {
    expect((await request(app).get('/api/progress')).status).toBe(401)
    expect((await request(app).put('/api/progress').send(validProgress)).status).toBe(401)
  })

  it('utente nuovo: 404, poi salva e rilegge', async () => {
    const { agent } = await signUp()
    expect((await agent.get('/api/progress')).status).toBe(404)
    const saved = await agent.put('/api/progress').send(validProgress)
    expect(saved.status).toBe(200)
    const res = await agent.get('/api/progress')
    expect(res.status).toBe(200)
    expect(res.body).toMatchObject(validProgress)
    expect(res.body.userId).toBeUndefined()
  })

  it('il secondo salvataggio aggiorna la stessa riga', async () => {
    const { agent } = await signUp()
    await agent.put('/api/progress').send(validProgress)
    await agent.put('/api/progress').send({ ...validProgress, selectedGrade: 7 })
    expect(await prisma.progress.count()).toBe(1)
    expect((await agent.get('/api/progress')).body.selectedGrade).toBe(7)
  })

  it('ognuno vede e scrive solo i propri progressi', async () => {
    const anna = await signUp()
    const luca = await signUp()
    await anna.agent.put('/api/progress').send(validProgress)
    expect((await luca.agent.get('/api/progress')).status).toBe(404)
    // Un userId nel body non serve a scrivere i progressi di un altro: viene rifiutato
    const annaUser = await prisma.user.findUnique({ where: { email: anna.body.email } })
    const res = await luca.agent.put('/api/progress').send({ ...validProgress, userId: annaUser.id })
    expect(res.status).toBe(400)
    expect((await anna.agent.get('/api/progress')).body.selectedGrade).toBe(5)
  })

  it('rifiuta progressi non validi', async () => {
    const { agent } = await signUp()
    const casi = [
      { ...validProgress, selectedGrade: 14 },
      { ...validProgress, globalDiff: 'facile' },
      { ...validProgress, selectedTopics: 'tutti' },
      { ...validProgress, progressStats: { totalCompleted: -1 } },
      { selectedGrade: 3 },
    ]
    for (const body of casi) {
      expect((await agent.put('/api/progress').send(body)).status).toBe(400)
    }
    expect(await prisma.progress.count()).toBe(0)
  })

  it('JSON rotto: 400', async () => {
    const { agent } = await signUp()
    const res = await agent.put('/api/progress').set('Content-Type', 'application/json').send('{rotto')
    expect(res.status).toBe(400)
  })

  it('cancellando l\'utente spariscono anche i progressi', async () => {
    const { agent, body } = await signUp()
    await agent.put('/api/progress').send(validProgress)
    await prisma.user.delete({ where: { email: body.email } })
    expect(await prisma.progress.count()).toBe(0)
  })
})
