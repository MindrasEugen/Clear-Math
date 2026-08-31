/**
 * Generatori di Esercizi per Grado 10
 */

export * from './numeri.js';
export * from './spazio_e_figure.js';
export * from './relazioni_e_funzioni.js';
export * from './dati_e_previsioni.js';

import { generateGrade10NumeriExercises } from './numeri.js';
import { generateGrade10SpazioEFigureExercises } from './spazio_e_figure.js';
import { generateGrade10RelazioniEFunzioniExercises } from './relazioni_e_funzioni.js';
import { generateGrade10DatiEPrevisoniExercises } from './dati_e_previsioni.js';

const nucleusPrefixGenerators = [
  { prefix: 'grado10_numeri_', generator: generateGrade10NumeriExercises },
  { prefix: 'grado10_spazio_', generator: generateGrade10SpazioEFigureExercises },
  { prefix: 'grado10_relazioni_', generator: generateGrade10RelazioniEFunzioniExercises },
  { prefix: 'grado10_dati_', generator: generateGrade10DatiEPrevisoniExercises }
];

export function generateGrade10Exercises(topicId, difficulty = 'low', count = 10) {
  const match = nucleusPrefixGenerators.find(({ prefix }) => topicId.startsWith(prefix));
  if (match) {
    return match.generator(topicId, difficulty, count);
  }
  console.warn(`Nessun generatore trovato per l'argomento: ${topicId}`);
  return generateGrade10NumeriExercises(topicId, difficulty, count);
}

export function generateGrade10ExerciseSession(topicId, difficulty = 'low', exerciseCount = 5) {
  const exercises = generateGrade10Exercises(topicId, difficulty, exerciseCount);
  return {
    sessionId: `session_${topicId}_${Date.now()}`,
    topicId: topicId,
    difficulty: difficulty,
    exercises: exercises,
    totalPoints: exercises.reduce((sum, exercise) => sum + (exercise.points || 1), 0),
    createdAt: new Date().toISOString(),
    metadata: { generatorVersion: '1.0', grade: 10 }
  };
}

export default {
  generateGrade10Exercises,
  generateGrade10ExerciseSession
};
