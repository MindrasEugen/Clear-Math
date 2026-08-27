/**
 * Generatori di Esercizi per Grado 8
 * Esportazione unificata di tutti i generatori per l'ottavo grado scolastico
 */

export * from './numeri.js';
export * from './spazio_e_figure.js';
export * from './relazioni_e_funzioni.js';
export * from './dati_e_previsioni.js';

import { generateGrade8NumeriExercises } from './numeri.js';
import { generateGrade8SpazioEFigureExercises } from './spazio_e_figure.js';
import { generateGrade8RelazioniEFunzioniExercises } from './relazioni_e_funzioni.js';
import { generateGrade8DatiEPrevisoniExercises } from './dati_e_previsioni.js';

const nucleusPrefixGenerators = [
  { prefix: 'grado8_numeri_', generator: generateGrade8NumeriExercises },
  { prefix: 'grado8_spazio_', generator: generateGrade8SpazioEFigureExercises },
  { prefix: 'grado8_relazioni_', generator: generateGrade8RelazioniEFunzioniExercises },
  { prefix: 'grado8_dati_', generator: generateGrade8DatiEPrevisoniExercises }
];

/**
 * Genera esercizi per qualsiasi argomento del Grado 8
 *
 * @param {string} topicId - ID dell'argomento
 * @param {string} difficulty - Livello di difficolta ('low', 'mid', 'high')
 * @param {number} count - Numero di esercizi da generare
 * @returns {Array} Array di esercizi generati
 */
export function generateGrade8Exercises(topicId, difficulty = 'low', count = 10) {
  const match = nucleusPrefixGenerators.find(({ prefix }) => topicId.startsWith(prefix));

  if (match) {
    return match.generator(topicId, difficulty, count);
  }

  console.warn(`Nessun generatore trovato per l'argomento: ${topicId}`);
  return generateGrade8NumeriExercises(topicId, difficulty, count);
}

/**
 * Genera una sessione di esercizi per un argomento del Grado 8
 *
 * @param {string} topicId - ID dell'argomento
 * @param {string} difficulty - Livello di difficolta
 * @param {number} exerciseCount - Numero di esercizi
 * @returns {Object} Sessione di esercizi con metadata
 */
export function generateGrade8ExerciseSession(topicId, difficulty = 'low', exerciseCount = 5) {
  const exercises = generateGrade8Exercises(topicId, difficulty, exerciseCount);

  return {
    sessionId: `session_${topicId}_${Date.now()}`,
    topicId: topicId,
    difficulty: difficulty,
    exercises: exercises,
    totalPoints: exercises.reduce((sum, exercise) => sum + (exercise.points || 1), 0),
    createdAt: new Date().toISOString(),
    metadata: {
      generatorVersion: '1.0',
      grade: 8
    }
  };
}

export default {
  generateGrade8Exercises,
  generateGrade8ExerciseSession
};
