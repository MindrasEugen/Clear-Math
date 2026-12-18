import { Router } from 'express'
import { z } from 'zod'
import { optionalLogin } from '../middleware/optionalLogin.js'
import { createRateLimit } from '../middleware/rateLimit.js'
import { config } from '../config.js'
import { isTopicOfGrade } from '../data/topics.js'
import { createWorksheet, createChallenge, checkWorksheet } from '../services/worksheetService.js'

/**
 * Schede di esercizi e sfide (Tappa 11.1, ADR 0009 e 0018). Aperte anche agli ospiti:
 * gli esercizi nascono qui e il browser non riceve mai le risposte.
 *
 *   POST /api/worksheets            genera una scheda      → 201 { id, expiresAt, exercises: { [topicId]: [...] } }
 *   POST /api/worksheets/challenge  genera una sfida       → 201 { id, expiresAt, exercise }
 *   POST /api/worksheets/:id/check  controlla le risposte  → 200 { results: { [exerciseId]: true|false } }
 *                                   (429 oltre il tetto di controlli della scheda, ADR 0019)
 */

const DIFFICULTIES = ['low', 'mid', 'high']
// Massimo di esercizi in una scheda (oggi l'interfaccia ne chiede al più qualche decina)
const MAX_EXERCISES = 200

const createSchema = z.object({
  grade: z.number().int().min(1).max(13),
  topics: z.array(z.object({
    topicId: z.string().max(100),
    difficulty: z.enum(DIFFICULTIES),
    count: z.number().int().min(1).max(20),
  }).strict()).min(1).max(40),
}).strict()

const checkSchema = z.object({
  answers: z.record(z.string().max(100), z.string().max(500)),
}).strict()

// Generare costa di più che controllare: limiti diversi, per indirizzo IP e per minuto
const createLimit = createRateLimit({ windowMs: 60 * 1000, max: config.rateLimit.create })
const checkLimit = createRateLimit({ windowMs: 60 * 1000, max: config.rateLimit.check })

export const worksheetsRouter = Router()

worksheetsRouter.use(optionalLogin)

worksheetsRouter.post('/', createLimit, async (req, res) => {
  const parsed = createSchema.safeParse(req.body)
  if (!parsed.success) {
    return res.status(400).json({ error: 'Richiesta non valida', details: z.flattenError(parsed.error).fieldErrors })
  }
  const { grade, topics } = parsed.data
  const unknown = topics.filter(({ topicId }) => !isTopicOfGrade(grade, topicId)).map(({ topicId }) => topicId)
  if (unknown.length > 0) {
    return res.status(400).json({ error: 'Argomenti non validi per questo grado', details: { topics: unknown } })
  }
  const total = topics.reduce((sum, { count }) => sum + count, 0)
  if (total > MAX_EXERCISES) {
    return res.status(400).json({ error: `Troppi esercizi in una scheda (massimo ${MAX_EXERCISES})` })
  }

  const worksheet = await createWorksheet({ userId: req.user?.id ?? null, grade, topics })
  res.status(201).json(worksheet)
})

worksheetsRouter.post('/challenge', createLimit, async (req, res) => {
  const challenge = await createChallenge({ userId: req.user?.id ?? null })
  res.status(201).json(challenge)
})

worksheetsRouter.post('/:id/check', checkLimit, async (req, res) => {
  const worksheetId = z.uuid().safeParse(req.params.id)
  const parsed = checkSchema.safeParse(req.body)
  if (!parsed.success) {
    return res.status(400).json({ error: 'Risposte non valide', details: z.flattenError(parsed.error).fieldErrors })
  }
  if (Object.keys(parsed.data.answers).length > MAX_EXERCISES) {
    return res.status(400).json({ error: 'Troppe risposte' })
  }
  // Id con un formato sbagliato: come una scheda che non esiste
  const outcome = worksheetId.success
    ? await checkWorksheet({ worksheetId: worksheetId.data, userId: req.user?.id ?? null, answers: parsed.data.answers })
    : { status: 'notFound' }
  if (outcome.status === 'notFound') {
    return res.status(404).json({ error: 'Scheda non trovata o scaduta' })
  }
  if (outcome.status === 'tooManyChecks') {
    const error = outcome.kind === 'challenge'
      ? 'Hai finito i tentativi per questa sfida: chiedine una nuova.'
      : 'Hai controllato questa scheda troppe volte: generane una nuova.'
    return res.status(429).json({ error })
  }
  res.json({ results: outcome.results })
})
