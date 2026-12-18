/**
 * Generatori di Esercizi Unificati
 * Entry point principale per la generazione di esercizi per tutti i gradi
 */

// Generatori Grado 1
import { generateGrade1Exercises } from './grade1/index.js';
// Generatori Grado 2
import { generateGrade2Exercises } from './grade2/index.js';
// Generatori Grado 3
import { generateGrade3Exercises } from './grade3/index.js';
// Generatori Grado 4
import { generateGrade4Exercises } from './grade4/index.js';
// Generatori Grado 5
import { generateGrade5Exercises } from './grade5/index.js';
// Generatori Grado 6
import { generateGrade6Exercises } from './grade6/index.js';
// Generatori Grado 7
import { generateGrade7Exercises } from './grade7/index.js';
// Generatori Grado 8
import { generateGrade8Exercises } from './grade8/index.js';
// Generatori Grado 9
import { generateGrade9Exercises } from './grade9/index.js';
// Generatori Grado 10
import { generateGrade10Exercises } from './grade10/index.js';
// Generatori Grado 11
import { generateGrade11Exercises } from './grade11/index.js';
// Generatori Grado 12
import { generateGrade12Exercises } from './grade12/index.js';
// Generatori Grado 13
import { generateGrade13Exercises } from './grade13/index.js';

/**
 * Genera esercizi per qualsiasi grado e argomento
 *
 * @param {number} grade - Numero del grado (1-9)
 * @param {string} topicId - ID dell'argomento
 * @param {string} difficulty - Livello di difficolta ('low', 'mid', 'high')
 * @param {number} count - Numero di esercizi da generare
 * @returns {Array} Array di esercizi generati
 * @throws {Error} Se il grado non e supportato
 */
export function generateExercises(grade, topicId, difficulty = 'low', count = 10) {
  switch (grade) {
    case 1:
      return generateGrade1Exercises(topicId, difficulty, count);
    case 2:
      return generateGrade2Exercises(topicId, difficulty, count);
    case 3:
      return generateGrade3Exercises(topicId, difficulty, count);
    case 4:
      return generateGrade4Exercises(topicId, difficulty, count);
    case 5:
      return generateGrade5Exercises(topicId, difficulty, count);
    case 6:
      return generateGrade6Exercises(topicId, difficulty, count);
    case 7:
      return generateGrade7Exercises(topicId, difficulty, count);
    case 8:
      return generateGrade8Exercises(topicId, difficulty, count);
    case 9:
      return generateGrade9Exercises(topicId, difficulty, count);
    case 10:
      return generateGrade10Exercises(topicId, difficulty, count);
    case 11:
      return generateGrade11Exercises(topicId, difficulty, count);
    case 12:
      return generateGrade12Exercises(topicId, difficulty, count);
    case 13:
      return generateGrade13Exercises(topicId, difficulty, count);
    default:
      throw new Error(`Grado ${grade} non supportato. Gradi disponibili: 1-13`);
  }
}

/**
 * Verifica se un esercizio e un placeholder
 *
 * @param {Object} exercise - Esercizio da verificare
 * @returns {boolean} True se e un placeholder
 */
export function isPlaceholderExercise(exercise) {
  return exercise && exercise.isPlaceholder === true;
}

/**
 * Ottieni lo stato di implementazione dei generatori per grado
 *
 * @returns {Object} Oggetto con lo stato di implementazione per ogni grado
 */
export function getGeneratorsStatus() {
  return {
    1: { implemented: true, message: 'Generatori completi per tutti i nuclei' },
    2: { implemented: true, message: 'Generatori completi per tutti i nuclei' },
    3: { implemented: true, message: 'Generatori completi per tutti i nuclei' },
    4: { implemented: true, message: 'Generatori completi per tutti i nuclei' },
    5: { implemented: true, message: 'Generatori completi per tutti i nuclei' },
    6: { implemented: true, message: 'Generatori completi per tutti i nuclei' },
    7: { implemented: true, message: 'Generatori completi per tutti i nuclei' },
    8: { implemented: true, message: 'Generatori completi per tutti i nuclei' },
    9: { implemented: true, message: 'Generatori completi per tutti i nuclei' },
    10: { implemented: true, message: 'Generatori completi per tutti i nuclei' },
    11: { implemented: true, message: 'Generatori completi per tutti i nuclei' },
    12: { implemented: true, message: 'Generatori completi per tutti i nuclei' },
    13: { implemented: true, message: 'Generatori completi per tutti i nuclei' }
  };
}

export default {
  generateExercises,
  isPlaceholderExercise,
  getGeneratorsStatus
};
