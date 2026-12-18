/**
 * Test per il dispatcher generateExercises(grade, topicId, difficulty, count)
 *
 * Nessun altro test del progetto passa da questo entry point: tutti gli altri
 * test importano ed esercitano i generatori di un grado direttamente. Questo
 * ha permesso a un bug reale (case 9 in fallthrough su case 10 nello switch,
 * introdotto durante l'implementazione del Grado 10) di restare invisibile:
 * generateExercises(9, ...) chiamava silenziosamente i generatori del Grado 10.
 */
import { describe, it, expect } from 'vitest';
import { generateExercises } from '../index.js';
import { getGradeTopics } from '../../../../../src/data/curriculum/index.js';

describe('generateExercises(grade, topicId, difficulty, count) - dispatcher', () => {
  for (let grade = 1; grade <= 13; grade++) {
    describe(`Grado ${grade}`, () => {
      const topics = getGradeTopics(grade);

      it('il curriculum espone almeno un argomento', () => {
        expect(topics.length).toBeGreaterThan(0);
      });

      it('genera esercizi validi, con topicId coerente, per OGNI argomento del grado', () => {
        topics.forEach((topic) => {
          const exercises = generateExercises(grade, topic.id, 'low', 3);
          expect(exercises.length).toBeGreaterThan(0);
          exercises.forEach((ex) => {
            expect(ex.topicId).toBe(topic.id);
            expect(ex.question).toBeTruthy();
            expect(ex.answer?.value).toBeTruthy();
          });
        });
      });
    });
  }
});
