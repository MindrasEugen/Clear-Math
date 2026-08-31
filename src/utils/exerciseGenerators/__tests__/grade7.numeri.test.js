/**
 * Test per generatori Grade 7 - Numeri
 * Test reali basati sul codice esistente - NON modificare il sorgente
 */

import { describe, it, expect, beforeEach } from 'vitest';
import { setRandomSeed } from '../../random.js';
import { DIFFICULTY } from '../../../data/constants.js';
import { generateRadiciExercises } from '../grade7/numeri.js';

describe('Grade 7 - Generatori Numeri (alto: 7-9)', () => {
  describe('generateRadiciExercises', () => {
    let exercises;
    const topicId = 'grado7_numeri_radici';
    const count = 50;

    beforeEach(() => {
      setRandomSeed(42);
      exercises = generateRadiciExercises(topicId, DIFFICULTY.HIGH, count);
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
        expect(ex.difficulty).toBe(DIFFICULTY.HIGH);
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
        expect(ex.metadata.generator).toBe('generateRadiciExercises');
      });
    });

    describe('Correttezza matematica', () => {
      beforeEach(() => {
        setRandomSeed(999);
        exercises = generateRadiciExercises(topicId, DIFFICULTY.HIGH, 50);
      });

      it('per esercizi di semplificazione radicale, la risposta deve essere corretta', () => {
        exercises.forEach(ex => {
          if (ex.question.includes('Semplifica il radicale') || ex.question.includes('portando fuori')) {
            // Estrai il radicando
            const match = ex.question.match(/√(\d+)/);
            if (match) {
              const radicand = parseInt(match[1]);
              // Trova il piu grande fattore quadrato perfetto
              let maxSquare = 1;
              for (let i = 2; i * i <= radicand; i++) {
                if (radicand % (i * i) === 0) {
                  maxSquare = i * i;
                }
              }
              const a = Math.sqrt(maxSquare);
              const b = radicand / maxSquare;
              const expected = `${Math.round(a)}√${b}`;
              expect(ex.answer.value).toBe(expected);
            }
          }
        });
      });

      it('tutti gli esercizi HIGH devono avere punti = 4', () => {
        exercises.forEach(ex => {
          expect(ex.points).toBe(4);
        });
      });
    });
  });
});
