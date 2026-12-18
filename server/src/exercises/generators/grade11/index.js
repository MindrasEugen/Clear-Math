/**
 * Generatori di Esercizi per Grado 11
 */

export * from './numeri.js';
export * from './spazio_e_figure.js';
export * from './relazioni_e_funzioni.js';
export * from './dati_e_previsioni.js';

import { generateGrade11NumeriExercises } from './numeri.js';
import { generateGrade11SpazioEFigureExercises } from './spazio_e_figure.js';
import { generateGrade11RelazioniEFunzioniExercises } from './relazioni_e_funzioni.js';
import { generateGrade11DatiEPrevisoniExercises } from './dati_e_previsioni.js';

const nucleusPrefixGenerators = [
  { prefix: 'grado11_numeri_', generator: generateGrade11NumeriExercises },
  { prefix: 'grado11_spazio_', generator: generateGrade11SpazioEFigureExercises },
  { prefix: 'grado11_relazioni_', generator: generateGrade11RelazioniEFunzioniExercises },
  { prefix: 'grado11_dati_', generator: generateGrade11DatiEPrevisoniExercises }
];

export function generateGrade11Exercises(topicId, difficulty = 'low', count = 10) {
  const match = nucleusPrefixGenerators.find(({ prefix }) => topicId.startsWith(prefix));
  if (match) {
    return match.generator(topicId, difficulty, count);
  }
  console.warn(`Nessun generatore trovato per l'argomento: ${topicId}`);
  return generateGrade11NumeriExercises(topicId, difficulty, count);
}

export function generateGrade11ExerciseSession(topicId, difficulty = 'low', exerciseCount = 5) {
  const exercises = generateGrade11Exercises(topicId, difficulty, exerciseCount);
  return {
    sessionId: `session_${topicId}_${Date.now()}`,
    topicId: topicId,
    difficulty: difficulty,
    exercises: exercises,
    totalPoints: exercises.reduce((sum, exercise) => sum + (exercise.points || 1), 0),
    createdAt: new Date().toISOString(),
    metadata: { generatorVersion: '1.0', grade: 11 }
  };
}

export default {
  generateGrade11Exercises,
  generateGrade11ExerciseSession
};
