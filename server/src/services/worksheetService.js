import { randomUUID } from 'node:crypto'
import { prisma } from '../lib/prisma.js'
import { generateExercises } from '../exercises/generators/index.js'
import { createChallengeExercise } from '../exercises/challenge.js'
import { toPublicExercise } from '../exercises/publicExercise.js'
import { isAnswerCorrect } from '../exercises/answerValidator.js'

// Una scheda resta controllabile per 7 giorni, poi viene cancellata
export const WORKSHEET_TTL_MS = 7 * 24 * 60 * 60 * 1000

function expiryDate() {
  return new Date(Date.now() + WORKSHEET_TTL_MS)
}

/** Cancella le schede scadute (indice su expiresAt: è una query veloce). */
export function deleteExpiredWorksheets() {
  return prisma.worksheet.deleteMany({ where: { expiresAt: { lt: new Date() } } })
}

/**
 * Crea una scheda: genera gli esercizi, li salva COMPLETI nel database e restituisce
 * solo il formato pubblico, raggruppato per argomento come lo usa il frontend.
 *
 * @param {{ userId: string|null, grade: number, topics: Array<{ topicId: string, difficulty: string, count: number }> }} input
 */
export async function createWorksheet({ userId, grade, topics }) {
  const exercisesByTopic = {}
  const allExercises = []
  for (const { topicId, difficulty, count } of topics) {
    const generated = generateExercises(grade, topicId, difficulty, count).map((exercise) => ({
      ...exercise,
      // Id nuovo e imprevedibile: quello dei generatori contiene l'ora e l'argomento
      id: randomUUID()
    }))
    exercisesByTopic[topicId] = [...(exercisesByTopic[topicId] ?? []), ...generated]
    allExercises.push(...generated)
  }

  await deleteExpiredWorksheets()
  const worksheet = await prisma.worksheet.create({
    data: { userId, kind: 'worksheet', grade, exercises: allExercises, expiresAt: expiryDate() },
    select: { id: true, expiresAt: true }
  })

  const publicByTopic = {}
  for (const [topicId, exercises] of Object.entries(exercisesByTopic)) {
    publicByTopic[topicId] = exercises.map(toPublicExercise)
  }
  return { id: worksheet.id, expiresAt: worksheet.expiresAt, exercises: publicByTopic }
}

/** Crea una sfida del Centro Ripasso: una scheda con un solo esercizio. */
export async function createChallenge({ userId }) {
  const exercise = createChallengeExercise(randomUUID())
  await deleteExpiredWorksheets()
  const worksheet = await prisma.worksheet.create({
    data: { userId, kind: 'challenge', grade: 0, exercises: [exercise], expiresAt: expiryDate() },
    select: { id: true, expiresAt: true }
  })
  return { id: worksheet.id, expiresAt: worksheet.expiresAt, exercise: toPublicExercise(exercise) }
}

/**
 * Controlla le risposte di una scheda. Restituisce solo giusto/sbagliato per esercizio,
 * mai la risposta attesa. Le risposte vuote e gli id sconosciuti vengono ignorati.
 *
 * @param {{ worksheetId: string, userId: string|null, answers: Record<string, string> }} input
 * @returns {Promise<Record<string, boolean>|null>} null se la scheda non esiste, è scaduta
 *   o appartiene a un altro utente (stessa risposta nei tre casi: non si rivela nulla)
 */
export async function checkWorksheet({ worksheetId, userId, answers }) {
  const worksheet = await prisma.worksheet.findUnique({ where: { id: worksheetId } })
  if (!worksheet || worksheet.expiresAt < new Date()) return null
  // La scheda di un utente la controlla solo lui; quella di un ospite chi ne conosce l'id
  if (worksheet.userId && worksheet.userId !== userId) return null

  const results = {}
  for (const exercise of worksheet.exercises) {
    const answer = answers[exercise.id]
    if (typeof answer === 'string' && answer.trim()) {
      results[exercise.id] = isAnswerCorrect(answer, exercise)
    }
  }
  return results
}
