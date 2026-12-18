/**
 * Test per generatori Grade 4 - Numeri
 * Test reali basati sul codice esistente - NON modificare il sorgente
 */

import { describe, it, expect, beforeEach } from 'vitest';
import { setRandomSeed } from '../../random.js';
import { DIFFICULTY } from '../../../data/constants.js';
import { generateDecimaliExercises } from '../grade4/numeri.js';

describe('Grade 4 - Generatori Numeri (intermedio: 4-5)', () => {
  describe('generateDecimaliExercises', () => {
    let exercises;
    const topicId = 'grado4_numeri_decimali';
    const count = 50;

    beforeEach(() => {
      setRandomSeed(42);
      exercises = generateDecimaliExercises(topicId, DIFFICULTY.MID, count);
    });

    it('deve generare esattamente count esercizi', () => {
      expect(exercises.length).toBe(count);
    });

    it('ogni esercizio deve avere question non vuota', () => {
      exercises.forEach(ex => {
        expect(ex.question).toBeTruthy();
        expect(ex.question.length).toBeGreaterThan(0);
      });
    });

    it('ogni esercizio deve avere answer definita (non NaN/undefined)', () => {
      exercises.forEach(ex => {
        expect(ex.answer).toBeDefined();
        expect(ex.answer.value).toBeDefined();
        expect(ex.answer.value).not.toBeNaN();
        expect(ex.answer.value).not.toBe('NaN');
      });
    });

    it('ogni esercizio deve avere id univoco nel batch', () => {
      const ids = exercises.map(e => e.id);
      const uniqueIds = new Set(ids);
      expect(uniqueIds.size).toBe(ids.length);
    });

    it('ogni esercizio deve avere topicId corretto', () => {
      exercises.forEach(ex => {
        expect(ex.topicId).toBe(topicId);
      });
    });

    it('ogni esercizio deve avere difficulty corretta', () => {
      exercises.forEach(ex => {
        expect(ex.difficulty).toBe(DIFFICULTY.MID);
      });
    });

    it('ogni esercizio deve avere type = calcolo', () => {
      exercises.forEach(ex => {
        expect(ex.type).toBe('calcolo');
      });
    });

    it('ogni esercizio deve avere metadata definito', () => {
      exercises.forEach(ex => {
        expect(ex.metadata).toBeDefined();
        expect(ex.metadata.generator).toBe('generateDecimaliExercises');
      });
    });

    describe('Correttezza matematica', () => {
      beforeEach(() => {
        setRandomSeed(789);
        exercises = generateDecimaliExercises(topicId, DIFFICULTY.MID, 50);
      });

      it('per esercizi di sottrazione decimale, la risposta deve essere corretta', () => {
        exercises.forEach(ex => {
          if (ex.question.includes('-')) {
            const match = ex.question.match(/(\d+\.\d+)\s*-\s*(\d+\.\d+)/);
            if (match) {
              const num1 = parseFloat(match[1]);
              const num2 = parseFloat(match[2]);
              const expected = (num1 - num2).toFixed(1);
              // La risposta potrebbe essere un numero intero come stringa
              expect(ex.answer.value).toBe(expected);
            }
          }
        });
      });

      it('tutti gli esercizi MID devono avere punti = 3', () => {
        exercises.forEach(ex => {
          expect(ex.points).toBe(3);
        });
      });
    });
  });
});
