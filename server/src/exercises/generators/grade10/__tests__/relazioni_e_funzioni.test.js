import { describe, it, expect } from 'vitest';
import { generateEquazioni2GradoExercises, generateRelazioneRadiciCoefficientiExercises, generateDisequazioni2GradoExercises, generateEquazioniBiquadraticheExercises } from '../relazioni_e_funzioni.js';
import { DIFFICULTY } from '../../../../data/constants.js';

describe('Grade 10 - Nucleo Relazioni e Funzioni', () => {
  describe('generateEquazioni2GradoExercises', () => {
    it('should generate 50 exercises with valid structure', () => {
      const exercises = generateEquazioni2GradoExercises('grado10_relazioni_equazioni_secondo_grado', DIFFICULTY.LOW, 50);
      expect(exercises).toHaveLength(50);
      exercises.forEach((ex) => {
        expect(ex.question).toBeTruthy();
        expect(ex.answer.value).toBeTruthy();
        expect(ex.topicId).toBe('grado10_relazioni_equazioni_secondo_grado');
      });
    });
  });

  describe('generateRelazioneRadiciCoefficientiExercises', () => {
    it('should generate 50 exercises', () => {
      const exercises = generateRelazioneRadiciCoefficientiExercises('grado10_relazioni_relazione_radici_coefficienti', DIFFICULTY.LOW, 50);
      expect(exercises).toHaveLength(50);
      exercises.forEach((ex) => {
        expect(ex.question).toBeTruthy();
        expect(ex.answer.value).toBeTruthy();
      });
    });
  });

  describe('generateDisequazioni2GradoExercises', () => {
    it('should generate 50 exercises', () => {
      const exercises = generateDisequazioni2GradoExercises('grado10_relazioni_disequazioni_secondo_grado', DIFFICULTY.LOW, 50);
      expect(exercises).toHaveLength(50);
      exercises.forEach((ex) => {
        expect(ex.question).toBeTruthy();
        expect(ex.answer.value).toBeTruthy();
      });
    });

    it('non deve mai generare radici coincidenti (risposta degenere tipo "x < 5 o x > 5")', () => {
      // Regressione: senza l'esclusione r1 !== r2, ~10% degli esercizi produceva
      // un intervallo degenere invece di un intervallo valido con due estremi distinti.
      const exercises = generateDisequazioni2GradoExercises('grado10_relazioni_disequazioni_secondo_grado', DIFFICULTY.LOW, 200);
      exercises.forEach((ex) => {
        const match = ex.answer.value.match(/^x < (-?\d+) o x > (-?\d+)$|^(-?\d+) < x < (-?\d+)$/);
        expect(match).not.toBeNull();
        const nums = match.slice(1).filter((v) => v !== undefined).map(Number);
        expect(nums[0]).not.toBe(nums[1]);
      });
    });

    it('la soluzione riportata deve corrispondere al segno reale di x²+bx+c', () => {
      const exercises = generateDisequazioni2GradoExercises('grado10_relazioni_disequazioni_secondo_grado', DIFFICULTY.LOW, 50);
      exercises.forEach((ex) => {
        const coeffMatch = ex.question.match(/x²\s*([+-]\s*\d+)x\s*([+-]\s*\d+)\s*([<>])\s*0/);
        expect(coeffMatch).not.toBeNull();
        const b = Number(coeffMatch[1].replace(/\s/g, ''));
        const c = Number(coeffMatch[2].replace(/\s/g, ''));
        const op = coeffMatch[3];
        const f = (x) => x * x + b * x + c;

        const outer = ex.answer.value.match(/^x < (-?\d+) o x > (-?\d+)$/);
        const inner = ex.answer.value.match(/^(-?\d+) < x < (-?\d+)$/);
        expect(op === '>' ? outer : inner).not.toBeNull();

        if (outer) {
          const [, lo, hi] = outer.map(Number);
          expect(f(lo - 1)).toBeGreaterThan(0);
          expect(f(hi + 1)).toBeGreaterThan(0);
          expect(f((lo + hi) / 2)).toBeLessThan(0);
        } else {
          const [, lo, hi] = inner.map(Number);
          expect(f((lo + hi) / 2)).toBeLessThan(0);
          expect(f(lo - 1)).toBeGreaterThan(0);
          expect(f(hi + 1)).toBeGreaterThan(0);
        }
      });
    });
  });

  describe('generateEquazioniBiquadraticheExercises', () => {
    it('should generate 50 exercises', () => {
      const exercises = generateEquazioniBiquadraticheExercises('grado10_relazioni_equazioni_biquadratiche', DIFFICULTY.LOW, 50);
      expect(exercises).toHaveLength(50);
      exercises.forEach((ex) => {
        expect(ex.question).toBeTruthy();
        expect(ex.answer.value).toBeTruthy();
      });
    });
  });
});
