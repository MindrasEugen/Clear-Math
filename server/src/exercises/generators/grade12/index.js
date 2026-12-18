/**
 * Generatori di Esercizi per Grado 12
 */

export * from './numeri.js';
export * from './spazio_e_figure.js';
export * from './relazioni_e_funzioni.js';
export * from './dati_e_previsioni.js';

import { generateGrade12NumeriExercises } from './numeri.js';
import { generateGrade12SpazioEFigureExercises } from './spazio_e_figure.js';
import { generateGrade12RelazioniEFunzioniExercises } from './relazioni_e_funzioni.js';
import { generateGrade12DatiEPrevisoniExercises } from './dati_e_previsioni.js';

const nucleusPrefixGenerators = [
  { prefix: 'grado12_numeri_', generator: generateGrade12NumeriExercises },
  { prefix: 'grado12_spazio_', generator: generateGrade12SpazioEFigureExercises },
  { prefix: 'grado12_relazioni_', generator: generateGrade12RelazioniEFunzioniExercises },
  { prefix: 'grado12_dati_', generator: generateGrade12DatiEPrevisoniExercises }
];

export function generateGrade12Exercises(topicId, difficulty = 'low', count = 10) {
  const match = nucleusPrefixGenerators.find(({ prefix }) => topicId.startsWith(prefix));
  if (match) {
    return match.generator(topicId, difficulty, count);
  }
  console.warn(`Nessun generatore trovato per l'argomento: ${topicId}`);
  return generateGrade12NumeriExercises(topicId, difficulty, count);
}

export function generateGrade12ExerciseSession(topicId, difficulty = 'low', exerciseCount = 5) {
  const exercises = generateGrade12Exercises(topicId, difficulty, exerciseCount);
  return {
    sessionId: `session_${topicId}_${Date.now()}`,
    topicId: topicId,
    difficulty: difficulty,
    exercises: exercises,
    totalPoints: exercises.reduce((sum, exercise) => sum + (exercise.points || 1), 0),
    createdAt: new Date().toISOString(),
    metadata: { generatorVersion: '1.0', grade: 12 }
  };
}

export default {
  generateGrade12Exercises,
  generateGrade12ExerciseSession
};
