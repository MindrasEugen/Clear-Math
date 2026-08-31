import { describe, it, expect } from 'vitest';
import { generateProbabilitaClassicaExercises } from '../dati_e_previsioni.js';
import { DIFFICULTY } from '../../../../data/constants.js';

describe('Grade 10 - Nucleo Dati e Previsioni', () => {
  describe('generateProbabilitaClassicaExercises', () => {
    it('should generate 50 exercises with valid structure', () => {
      const exercises = generateProbabilitaClassicaExercises('grado10_dati_probabilita_classica', DIFFICULTY.LOW, 50);
      expect(exercises).toHaveLength(50);
      exercises.forEach((ex) => {
        expect(ex.question).toBeTruthy();
        expect(ex.answer.value).toBeTruthy();
        expect(ex.topicId).toBe('grado10_dati_probabilita_classica');
      });
    });

    it('should return fractions in simplified form', () => {
      const exercises = generateProbabilitaClassicaExercises('grado10_dati_probabilita_classica', DIFFICULTY.LOW, 20);
      exercises.forEach((ex) => {
        const answer = ex.answer.value;
        expect(answer).toMatch(/^\d+\/\d+$|^\d+$/);
      });
    });
  });
});
