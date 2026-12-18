/**
 * Generatori di Esercizi per Grado 13
 *
 * Solo il nucleo Relazioni e Funzioni ha generatori in questo grado
 * (vedi src/data/curriculum/grade13/index.js per il motivo).
 */

export * from './relazioni_e_funzioni.js';

import { generateGrade13RelazioniEFunzioniExercises } from './relazioni_e_funzioni.js';

const nucleusPrefixGenerators = [
  { prefix: 'grado13_relazioni_', generator: generateGrade13RelazioniEFunzioniExercises }
];

export function generateGrade13Exercises(topicId, difficulty = 'low', count = 10) {
  const match = nucleusPrefixGenerators.find(({ prefix }) => topicId.startsWith(prefix));
  if (match) {
    return match.generator(topicId, difficulty, count);
  }
  console.warn(`Nessun generatore trovato per l'argomento: ${topicId}`);
  return generateGrade13RelazioniEFunzioniExercises(topicId, difficulty, count);
}

export function generateGrade13ExerciseSession(topicId, difficulty = 'low', exerciseCount = 5) {
  const exercises = generateGrade13Exercises(topicId, difficulty, exerciseCount);
  return {
    sessionId: `session_${topicId}_${Date.now()}`,
    topicId: topicId,
    difficulty: difficulty,
    exercises: exercises,
    totalPoints: exercises.reduce((sum, exercise) => sum + (exercise.points || 1), 0),
    createdAt: new Date().toISOString(),
    metadata: { generatorVersion: '1.0', grade: 13 }
  };
}

export default {
  generateGrade13Exercises,
  generateGrade13ExerciseSession
};
