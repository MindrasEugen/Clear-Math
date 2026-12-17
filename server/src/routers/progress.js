import { Router } from 'express'
import { z } from 'zod'
import { requireLogin } from '../middleware/requireLogin.js'
import { getProgress, saveProgress } from '../services/progressService.js'

const DIFFICULTIES = ['low', 'mid', 'high']
const shortText = z.string().max(200)

// Forma dei progressi accettata dal server: tutto quello che non rientra viene rifiutato con 400.
const progressSchema = z.object({
  selectedGrade: z.number().int().min(1).max(13),
  selectedTopics: z.array(shortText).max(300),
  globalDiff: z.enum(DIFFICULTIES),
  topicDiffs: z.record(shortText, z.enum(DIFFICULTIES)),
  studentAnswers: z.record(shortText, z.string().max(500)),
  recordedExerciseIds: z.array(shortText).max(20000),
  progressStats: z.object({
    totalCompleted: z.number().int().min(0),
    totalCorrect: z.number().int().min(0),
    completedToday: z.number().int().min(0),
    correctToday: z.number().int().min(0),
    lastActiveDate: z.string().max(20).nullable(),
  }),
}).strict()

export const progressRouter = Router()

progressRouter.use(requireLogin)

progressRouter.get('/', async (req, res) => {
  const progress = await getProgress(req.user.id)
  if (!progress) {
    return res.status(404).json({ error: 'Nessun progresso salvato' })
  }
  res.json(progress)
})

progressRouter.put('/', async (req, res) => {
  const parsed = progressSchema.safeParse(req.body)
  if (!parsed.success) {
    return res.status(400).json({ error: 'Progressi non validi', details: z.flattenError(parsed.error).fieldErrors })
  }
  const progress = await saveProgress(req.user.id, parsed.data)
  res.json(progress)
})
