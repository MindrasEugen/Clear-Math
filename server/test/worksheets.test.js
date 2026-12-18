import { afterAll, beforeEach, describe, expect, it } from 'vitest'
import { prisma, request, app, resetDatabase, signUp } from './helpers.js'

beforeEach(resetDatabase)
afterAll(() => prisma.$disconnect())

// Campi che non devono MAI arrivare al browser di uno studente o di un ospite
const SECRET_KEYS = ['answer', 'solution', 'steps', 'hints', 'metadata', 'correct']

/** Cerca le chiavi segrete in tutta la risposta, a qualunque profondità. */
function findSecretKeys(value, path = '') {
  if (Array.isArray(value)) return value.flatMap((item, index) => findSecretKeys(item, `${path}[${index}]`))
  if (value && typeof value === 'object') {
    return Object.entries(value).flatMap(([key, child]) => [
      ...(SECRET_KEYS.includes(key) ? [`${path}.${key}`] : []),
      ...findSecretKeys(child, `${path}.${key}`),
    ])
  }
  return []
}

const sheetRequest = {
  grade: 2,
  topics: [
    { topicId: 'grado2_numeri_tabelline', difficulty: 'low', count: 8 },
    { topicId: 'grado2_spazio_figure_piane', difficulty: 'high', count: 5 },
  ],
}

/** Esercizi completi salvati nel database per una scheda */
async function storedExercises(worksheetId) {
  const worksheet = await prisma.worksheet.findUnique({ where: { id: worksheetId } })
  return worksheet.exercises
}

describe('POST /api/worksheets', () => {
  it('ospite: 201, esercizi raggruppati per argomento, senza risposte', async () => {
    const res = await request(app).post('/api/worksheets').send(sheetRequest)
    expect(res.status).toBe(201)
    expect(res.body.id).toMatch(/^[0-9a-f-]{36}$/)
    expect(Object.keys(res.body.exercises)).toEqual(['grado2_numeri_tabelline', 'grado2_spazio_figure_piane'])
    expect(res.body.exercises.grado2_numeri_tabelline).toHaveLength(8)
    expect(findSecretKeys(res.body)).toEqual([])

    const saved = await prisma.worksheet.findUnique({ where: { id: res.body.id } })
    expect(saved.userId).toBeNull()
    expect(saved.exercises).toHaveLength(13)
    // Nel database invece la risposta c'è
    expect(saved.exercises[0].answer.value).toBeDefined()
  })

  it('le opzioni arrivano solo come testo, senza id né flag correct', async () => {
    const res = await request(app).post('/api/worksheets').send(sheetRequest)
    const withOptions = Object.values(res.body.exercises).flat().filter((exercise) => exercise.options)
    expect(withOptions.length).toBeGreaterThan(0)
    for (const exercise of withOptions) {
      for (const option of exercise.options) {
        expect(Object.keys(option)).toEqual(['label'])
      }
    }
  })

  it('studente collegato: stessa protezione, scheda legata al suo utente', async () => {
    const { agent, res: signUpRes } = await signUp()
    const res = await agent.post('/api/worksheets').send(sheetRequest)
    expect(res.status).toBe(201)
    expect(findSecretKeys(res.body)).toEqual([])
    const saved = await prisma.worksheet.findUnique({ where: { id: res.body.id } })
    expect(saved.userId).toBe(signUpRes.body.user.id)
  })

  it('id degli esercizi nuovi e imprevedibili (non quelli dei generatori)', async () => {
    const res = await request(app).post('/api/worksheets').send(sheetRequest)
    for (const exercise of Object.values(res.body.exercises).flat()) {
      expect(exercise.id).toMatch(/^[0-9a-f-]{36}$/)
    }
  })

  it('richieste non valide: 400', async () => {
    const cases = [
      { ...sheetRequest, grade: 14 },
      { grade: 1, topics: [{ topicId: 'grado2_numeri_tabelline', difficulty: 'low', count: 3 }] },
      { grade: 2, topics: [{ topicId: 'inventato', difficulty: 'low', count: 3 }] },
      { grade: 2, topics: [{ topicId: 'grado2_numeri_tabelline', difficulty: 'facile', count: 3 }] },
      { grade: 2, topics: [{ topicId: 'grado2_numeri_tabelline', difficulty: 'low', count: 21 }] },
      { grade: 2, topics: [] },
      { ...sheetRequest, userId: 'qualcuno' },
      // 11 argomenti da 20: 220 esercizi, sopra il massimo di 200
      { grade: 2, topics: Array.from({ length: 11 }, () => ({ topicId: 'grado2_numeri_tabelline', difficulty: 'low', count: 20 })) },
    ]
    for (const body of cases) {
      const res = await request(app).post('/api/worksheets').send(body)
      expect(res.status, JSON.stringify(body).slice(0, 80)).toBe(400)
    }
    expect(await prisma.worksheet.count()).toBe(0)
  })

  it('crea una scheda e cancella quelle scadute', async () => {
    const old = await request(app).post('/api/worksheets').send(sheetRequest)
    await prisma.worksheet.update({ where: { id: old.body.id }, data: { expiresAt: new Date(Date.now() - 1000) } })
    await request(app).post('/api/worksheets').send(sheetRequest)
    expect(await prisma.worksheet.findUnique({ where: { id: old.body.id } })).toBeNull()
    expect(await prisma.worksheet.count()).toBe(1)
  })

  it('l\'HTML delle domande arriva ripulito: niente attributi pericolosi', async () => {
    const res = await request(app).post('/api/worksheets').send({
      grade: 1,
      topics: [{ topicId: 'grado1_numeri_conteggio', difficulty: 'low', count: 20 }],
    })
    const questions = res.body.exercises.grado1_numeri_conteggio.map((exercise) => exercise.question).join('\n')
    expect(questions).not.toMatch(/on[a-z]+=|javascript:|<script/i)
    // Il testo alternativo delle immagini non contiene più il numero da contare
    expect(questions).not.toMatch(/alt="\d/)
  })
})

describe('POST /api/worksheets/:id/check', () => {
  it('giusto/sbagliato per esercizio, senza rivelare la risposta', async () => {
    const created = await request(app).post('/api/worksheets').send(sheetRequest)
    const [first, second, third] = await storedExercises(created.body.id)

    const res = await request(app).post(`/api/worksheets/${created.body.id}/check`).send({
      answers: {
        [first.id]: String(first.answer.value),
        [second.id]: 'risposta sicuramente sbagliata',
        [third.id]: '   ',
        'id-inventato': '3',
      },
    })
    expect(res.status).toBe(200)
    expect(res.body).toEqual({ results: { [first.id]: true, [second.id]: false } })
  })

  it('usa le regole del validatore (virgola decimale, spazi, maiuscole)', async () => {
    const created = await request(app).post('/api/worksheets').send({
      grade: 10,
      topics: [{ topicId: 'grado10_relazioni_equazioni_biquadratiche', difficulty: 'low', count: 5 }],
    })
    const exercises = await storedExercises(created.body.id)
    const withTwoSolutions = exercises.find((exercise) => exercise.answer.value.includes(','))
    // Soluzioni in ordine inverso: accettate (ADR 0017)
    const reversed = withTwoSolutions.answer.value.split(', ').reverse().join(', ')
    const res = await request(app).post(`/api/worksheets/${created.body.id}/check`).send({
      answers: { [withTwoSolutions.id]: reversed.toUpperCase() },
    })
    expect(res.body.results[withTwoSolutions.id]).toBe(true)
  })

  it('la scheda di un utente non la controlla nessun altro (404)', async () => {
    const { agent } = await signUp()
    const created = await agent.post('/api/worksheets').send(sheetRequest)
    const [first] = await storedExercises(created.body.id)
    const body = { answers: { [first.id]: String(first.answer.value) } }

    expect((await request(app).post(`/api/worksheets/${created.body.id}/check`).send(body)).status).toBe(404)
    const { agent: other } = await signUp()
    expect((await other.post(`/api/worksheets/${created.body.id}/check`).send(body)).status).toBe(404)
    expect((await agent.post(`/api/worksheets/${created.body.id}/check`).send(body)).status).toBe(200)
  })

  it('scheda di un ospite: la controlla chi ne conosce l\'id', async () => {
    const created = await request(app).post('/api/worksheets').send(sheetRequest)
    const [first] = await storedExercises(created.body.id)
    const { agent } = await signUp()
    const res = await agent.post(`/api/worksheets/${created.body.id}/check`).send({ answers: { [first.id]: String(first.answer.value) } })
    expect(res.status).toBe(200)
  })

  it('scheda scaduta, inesistente o con id non valido: 404', async () => {
    const created = await request(app).post('/api/worksheets').send(sheetRequest)
    await prisma.worksheet.update({ where: { id: created.body.id }, data: { expiresAt: new Date(Date.now() - 1000) } })
    const body = { answers: {} }
    expect((await request(app).post(`/api/worksheets/${created.body.id}/check`).send(body)).status).toBe(404)
    expect((await request(app).post('/api/worksheets/00000000-0000-4000-8000-000000000000/check').send(body)).status).toBe(404)
    expect((await request(app).post('/api/worksheets/non-un-id/check').send(body)).status).toBe(404)
  })

  it('risposte non valide: 400', async () => {
    const created = await request(app).post('/api/worksheets').send(sheetRequest)
    const url = `/api/worksheets/${created.body.id}/check`
    expect((await request(app).post(url).send({})).status).toBe(400)
    expect((await request(app).post(url).send({ answers: { a: 3 } })).status).toBe(400)
    expect((await request(app).post(url).send({ answers: { a: 'x'.repeat(501) } })).status).toBe(400)
  })
})

describe('tetto di controlli per scheda (ADR 0019)', () => {
  it('scheda: 20 controlli, poi 429 con un messaggio; il conteggio sta nel database', async () => {
    const created = await request(app).post('/api/worksheets').send(sheetRequest)
    const [first] = await storedExercises(created.body.id)
    const url = `/api/worksheets/${created.body.id}/check`
    const body = { answers: { [first.id]: '123456' } }
    for (let i = 0; i < 20; i++) {
      expect((await request(app).post(url).send(body)).status).toBe(200)
    }
    const blocked = await request(app).post(url).send({ answers: { [first.id]: String(first.answer.value) } })
    expect(blocked.status).toBe(429)
    expect(blocked.body.error).toMatch(/generane una nuova/)
    expect(blocked.body.results).toBeUndefined()
    const saved = await prisma.worksheet.findUnique({ where: { id: created.body.id } })
    expect(saved.checkCount).toBe(20)
  })

  it('richieste in contemporanea non superano il tetto', async () => {
    const created = await request(app).post('/api/worksheets/challenge').send({})
    const url = `/api/worksheets/${created.body.id}/check`
    const statuses = await Promise.all(
      Array.from({ length: 12 }, () => request(app).post(url).send({ answers: {} }).then((res) => res.status)),
    )
    expect(statuses.filter((status) => status === 200)).toHaveLength(5)
    expect(statuses.filter((status) => status === 429)).toHaveLength(7)
  })

  it('una scheda di un altro utente resta 404 e non consuma tentativi', async () => {
    const { agent } = await signUp()
    const created = await agent.post('/api/worksheets').send(sheetRequest)
    await request(app).post(`/api/worksheets/${created.body.id}/check`).send({ answers: {} })
    const saved = await prisma.worksheet.findUnique({ where: { id: created.body.id } })
    expect(saved.checkCount).toBe(0)
  })
})

describe('POST /api/worksheets/challenge', () => {
  it('sfida senza risposta; il controllo funziona come per le schede', async () => {
    const res = await request(app).post('/api/worksheets/challenge').send({})
    expect(res.status).toBe(201)
    expect(res.body.exercise.question).toMatch(/= \?$/)
    expect(findSecretKeys(res.body)).toEqual([])

    const [exercise] = await storedExercises(res.body.id)
    const check = await request(app).post(`/api/worksheets/${res.body.id}/check`).send({
      answers: { [exercise.id]: exercise.answer.value },
    })
    expect(check.body.results).toEqual({ [exercise.id]: true })
  })
})
