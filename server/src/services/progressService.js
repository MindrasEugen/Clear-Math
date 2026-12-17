import { prisma } from '../lib/prisma.js'

// Campi dei progressi che il client può leggere e scrivere (niente userId né date)
const PROGRESS_FIELDS = {
  selectedGrade: true,
  selectedTopics: true,
  globalDiff: true,
  topicDiffs: true,
  studentAnswers: true,
  recordedExerciseIds: true,
  progressStats: true,
  updatedAt: true,
}

/** Progressi dell'utente, o null se non ha ancora salvato nulla. */
export function getProgress(userId) {
  return prisma.progress.findUnique({ where: { userId }, select: PROGRESS_FIELDS })
}

/**
 * Salva i progressi dell'utente (crea la riga la prima volta). L'userId arriva sempre dalla sessione,
 * mai dal body: così nessuno può scrivere i progressi di un altro.
 */
export function saveProgress(userId, data) {
  return prisma.progress.upsert({
    where: { userId },
    create: { userId, ...data },
    update: data,
    select: PROGRESS_FIELDS,
  })
}
