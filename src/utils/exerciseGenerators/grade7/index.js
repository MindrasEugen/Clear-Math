/**
 * Generatori di Esercizi per Grado 7
 * Esportazione unificata di tutti i generatori per il settimo grado scolastico
 */

export * from './numeri.js';
export * from './spazio_e_figure.js';
export * from './relazioni_e_funzioni.js';
export * from './dati_e_previsioni.js';

import { generateGrade7NumeriExercises } from './numeri.js';
import { generateGrade7SpazioEFigureExercises } from './spazio_e_figure.js';
import { generateGrade7RelazioniEFunzioniExercises } from './relazioni_e_funzioni.js';
import { generateGrade7DatiEPrevisoniExercises } from './dati_e_previsioni.js';

const nucleusPrefixGenerators = [
  { prefix: 'grado7_numeri_', generator: generateGrade7NumeriExercises },
  { prefix: 'grado7_spazio_', generator: generateGrade7SpazioEFigureExercises },
  { prefix: 'grado7_relazioni_', generator: generateGrade7RelazioniEFunzioniExercises },
  { prefix: 'grado7_dati_', generator: generateGrade7DatiEPrevisoniExercises }
];

/**
 * Genera esercizi per qualsiasi argomento del Grado 7
 *
 * @param {string} topicId - ID dell'argomento
 * @param {string} difficulty - Livello di difficolta ('low', 'mid', 'high')
 * @param {number} count - Numero di esercizi da generare
 * @returns {Array} Array di esercizi generati
 */
export function generateGrade7Exercises(topicId, difficulty = 'low', count = 10) {
  const match = nucleusPrefixGenerators.find(({ prefix }) => topicId.startsWith(prefix));

  if (match) {
    return match.generator(topicId, difficulty, count);
  }

  console.warn(`Nessun generatore trovato per l'argomento: ${topicId}`);
  return generateGrade7NumeriExercises(topicId, difficulty, count);
}

/**
 * Genera una sessione di esercizi per un argomento del Grado 7
 *
 * @param {string} topicId - ID dell'argomento
 * @param {string} difficulty - Livello di difficolta
 * @param {number} exerciseCount - Numero di esercizi
 * @returns {Object} Sessione di esercizi con metadata
 */
export function generateGrade7ExerciseSession(topicId, difficulty = 'low', exerciseCount = 5) {
  const exercises = generateGrade7Exercises(topicId, difficulty, exerciseCount);

  return {
    sessionId: `session_${topicId}_${Date.now()}`,
    topicId: topicId,
    difficulty: difficulty,
    exercises: exercises,
    totalPoints: exercises.reduce((sum, exercise) => sum + (exercise.points || 1), 0),
    createdAt: new Date().toISOString(),
    metadata: {
      generatorVersion: '1.0',
      grade: 7
    }
  };
}

export default {
  generateGrade7Exercises,
  generateGrade7ExerciseSession
};
