import { sanitizeHtml } from './sanitizeHtml.js'

/**
 * Formato pubblico di un esercizio: quello che arriva al browser di studenti e ospiti (ADR 0009).
 *
 * Si copia SOLO un elenco di campi ammessi, invece di togliere quelli segreti: se un generatore
 * aggiunge un campo nuovo (per esempio "steps"), non esce per sbaglio.
 * Restano fuori: answer, solution, hints (possono contenere la risposta e oggi non sono mostrati),
 * metadata, e il flag correct delle opzioni.
 */
export const PUBLIC_FIELDS = ['id', 'topicId', 'type', 'question', 'difficulty', 'points', 'estimatedTime']

/**
 * @param {object} exercise esercizio completo, come lo crea il generatore
 * @returns {object} esercizio senza risposte
 */
export function toPublicExercise(exercise) {
  const publicExercise = {
    id: exercise.id,
    topicId: exercise.topicId,
    type: exercise.type,
    question: sanitizeHtml(exercise.question),
    difficulty: exercise.difficulty,
    points: exercise.points,
    estimatedTime: exercise.estimatedTime
  }
  if (Array.isArray(exercise.options) && exercise.options.length > 0) {
    // Solo il testo dell'opzione: l'id e il flag correct possono rivelare la risposta.
    // È testo semplice (il frontend non lo mostra come HTML).
    publicExercise.options = exercise.options.map((option) => ({ label: String(option.label) }))
  }
  return publicExercise
}
