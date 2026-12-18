/**
 * Generatori di Esercizi per Grado 6
 * Esportazione unificata di tutti i generatori per il sesto grado scolastico
 */

export * from './numeri.js';
export * from './spazio_e_figure.js';
export * from './relazioni_e_funzioni.js';
export * from './dati_e_previsioni.js';

import { generateGrade6NumeriExercises } from './numeri.js';
import { generateGrade6SpazioEFigureExercises } from './spazio_e_figure.js';
import { generateGrade6RelazioniEFunzioniExercises } from './relazioni_e_funzioni.js';
import { generateGrade6DatiEPrevisoniExercises } from './dati_e_previsioni.js';

const nucleusPrefixGenerators = [
  { prefix: 'grado6_numeri_', generator: generateGrade6NumeriExercises },
  { prefix: 'grado6_spazio_', generator: generateGrade6SpazioEFigureExercises },
  { prefix: 'grado6_relazioni_', generator: generateGrade6RelazioniEFunzioniExercises },
  { prefix: 'grado6_dati_', generator: generateGrade6DatiEPrevisoniExercises }
];

/**
 * Genera esercizi per qualsiasi argomento del Grado 6
 *
 * @param {string} topicId - ID dell'argomento
 * @param {string} difficulty - Livello di difficolta ('low', 'mid', 'high')
 * @param {number} count - Numero di esercizi da generare
 * @returns {Array} Array di esercizi generati
 */
export function generateGrade6Exercises(topicId, difficulty = 'low', count = 10) {
  const match = nucleusPrefixGenerators.find(({ prefix }) => topicId.startsWith(prefix));

  if (match) {
    return match.generator(topicId, difficulty, count);
  }

  console.warn(`Nessun generatore trovato per l'argomento: ${topicId}`);
  return generateGrade6NumeriExercises(topicId, difficulty, count);
}

/**
 * Genera una sessione di esercizi per un argomento del Grado 6
 *
 * @param {string} topicId - ID dell'argomento
 * @param {string} difficulty - Livello di difficolta
 * @param {number} exerciseCount - Numero di esercizi
 * @returns {Object} Sessione di esercizi con metadata
 */
export function generateGrade6ExerciseSession(topicId, difficulty = 'low', exerciseCount = 5) {
  const exercises = generateGrade6Exercises(topicId, difficulty, exerciseCount);

  return {
    sessionId: `session_${topicId}_${Date.now()}`,
    topicId: topicId,
    difficulty: difficulty,
    exercises: exercises,
    totalPoints: exercises.reduce((sum, exercise) => sum + (exercise.points || 1), 0),
    createdAt: new Date().toISOString(),
    metadata: {
      generatorVersion: '1.0',
      grade: 6
    }
  };
}

export default {
  generateGrade6Exercises,
  generateGrade6ExerciseSession
};
