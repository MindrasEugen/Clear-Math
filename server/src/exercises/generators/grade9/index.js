/**
 * Generatori di Esercizi per Grado 9
 * Esportazione unificata di tutti i generatori per il nono grado scolastico
 */

export * from './numeri.js';
export * from './spazio_e_figure.js';
export * from './relazioni_e_funzioni.js';
export * from './dati_e_previsioni.js';

import { generateGrade9NumeriExercises } from './numeri.js';
import { generateGrade9SpazioEFigureExercises } from './spazio_e_figure.js';
import { generateGrade9RelazioniEFunzioniExercises } from './relazioni_e_funzioni.js';
import { generateGrade9DatiEPrevisoniExercises } from './dati_e_previsioni.js';

const nucleusPrefixGenerators = [
  { prefix: 'grado9_numeri_', generator: generateGrade9NumeriExercises },
  { prefix: 'grado9_spazio_', generator: generateGrade9SpazioEFigureExercises },
  { prefix: 'grado9_relazioni_', generator: generateGrade9RelazioniEFunzioniExercises },
  { prefix: 'grado9_dati_', generator: generateGrade9DatiEPrevisoniExercises }
];

/**
 * Genera esercizi per qualsiasi argomento del Grado 9
 *
 * @param {string} topicId - ID dell'argomento
 * @param {string} difficulty - Livello di difficolta ('low', 'mid', 'high')
 * @param {number} count - Numero di esercizi da generare
 * @returns {Array} Array di esercizi generati
 */
export function generateGrade9Exercises(topicId, difficulty = 'low', count = 10) {
  const match = nucleusPrefixGenerators.find(({ prefix }) => topicId.startsWith(prefix));

  if (match) {
    return match.generator(topicId, difficulty, count);
  }

  console.warn(`Nessun generatore trovato per l'argomento: ${topicId}`);
  return generateGrade9NumeriExercises(topicId, difficulty, count);
}

/**
 * Genera una sessione di esercizi per un argomento del Grado 9
 *
 * @param {string} topicId - ID dell'argomento
 * @param {string} difficulty - Livello di difficolta
 * @param {number} exerciseCount - Numero di esercizi
 * @returns {Object} Sessione di esercizi con metadata
 */
export function generateGrade9ExerciseSession(topicId, difficulty = 'low', exerciseCount = 5) {
  const exercises = generateGrade9Exercises(topicId, difficulty, exerciseCount);

  return {
    sessionId: `session_${topicId}_${Date.now()}`,
    topicId: topicId,
    difficulty: difficulty,
    exercises: exercises,
    totalPoints: exercises.reduce((sum, exercise) => sum + (exercise.points || 1), 0),
    createdAt: new Date().toISOString(),
    metadata: {
      generatorVersion: '1.0',
      grade: 9
    }
  };
}

export default {
  generateGrade9Exercises,
  generateGrade9ExerciseSession
};
