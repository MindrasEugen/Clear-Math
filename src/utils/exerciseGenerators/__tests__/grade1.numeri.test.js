/**
 * Test per generatori Grade 1 - Numeri
 * Test reali basati sul codice esistente - NON modificare il sorgente
 */

import { describe, it, expect, beforeEach } from 'vitest';
import { setRandomSeed } from '../../random.js';
import { DIFFICULTY } from '../../../data/constants.js';

// Import delle funzioni specifiche
import { generateAddizioneSottrazioneExercises } from '../grade1/numeri.js';

describe('Grade 1 - Generatori Numeri', () => {
  describe('generateAddizioneSottrazioneExercises (basso: 1-2)', () => {
    let exercises;
    const topicId = 'grado1_numeri_addizione';
    const count = 50;

    beforeEach(() => {
      setRandomSeed(42);
      exercises = generateAddizioneSottrazioneExercises(topicId, DIFFICULTY.LOW, count);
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
        expect(ex.difficulty).toBe(DIFFICULTY.LOW);
      });
    });

    it('ogni esercizio deve avere type definito', () => {
      exercises.forEach(ex => {
        expect(ex.type).toBeDefined();
      });
    });

    it('ogni esercizio deve avere metadata definito', () => {
      exercises.forEach(ex => {
        expect(ex.metadata).toBeDefined();
        expect(ex.metadata.generator).toBe('generateAddizioneSottrazioneExercises');
      });
    });

    describe('Correttezza matematica', () => {
      beforeEach(() => {
        setRandomSeed(123);
        exercises = generateAddizioneSottrazioneExercises(topicId, DIFFICULTY.LOW, 50);
      });

      it('per esercizi di addizione, la risposta deve essere corretta', () => {
        exercises.forEach(ex => {
          if (ex.question.includes('+')) {
            // Estrai numeri dalla domanda
            const match = ex.question.match(/(\d+)\s*\+\s*(\d+)/);
            if (match) {
              const num1 = parseInt(match[1]);
              const num2 = parseInt(match[2]);
              const expected = (num1 + num2).toString();
              expect(ex.answer.value).toBe(expected);
            }
          }
        });
      });

      it('per esercizi di sottrazione, la risposta deve essere corretta', () => {
        exercises.forEach(ex => {
          if (ex.question.includes('-')) {
            const match = ex.question.match(/(\d+)\s*-\s*(\d+)/);
            if (match) {
              const num1 = parseInt(match[1]);
              const num2 = parseInt(match[2]);
              const expected = (num1 - num2).toString();
              expect(ex.answer.value).toBe(expected);
            }
          }
        });
      });

      it('tutti gli esercizi LOW devono avere punti = 2', () => {
        exercises.forEach(ex => {
          expect(ex.points).toBe(2);
        });
      });
    });
  });
});
