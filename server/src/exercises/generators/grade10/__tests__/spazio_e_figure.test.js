import { describe, it, expect } from 'vitest';
import { generateCirconferenzaExercises, generatePitagoraEuclideExercises, generateRettaAnaliticaExercises } from '../spazio_e_figure.js';
import { DIFFICULTY } from '../../../../data/constants.js';

describe('Grade 10 - Nucleo Spazio e Figure', () => {
  describe('generateCirconferenzaExercises', () => {
    it('should generate 50 exercises', () => {
      const exercises = generateCirconferenzaExercises('grado10_spazio_circonferenza', DIFFICULTY.LOW, 50);
      expect(exercises).toHaveLength(50);
      exercises.forEach((ex) => {
        expect(ex.question).toBeTruthy();
        expect(ex.answer.value).toBeTruthy();
      });
    });
  });

  describe('generatePitagoraEuclideExercises', () => {
    it('should generate 50 exercises using Pythagorean triples', () => {
      const exercises = generatePitagoraEuclideExercises('grado10_spazio_pitagora_euclide', DIFFICULTY.LOW, 50);
      expect(exercises).toHaveLength(50);
      exercises.forEach((ex) => {
        expect(ex.question).toBeTruthy();
        expect(ex.answer.value).toBeTruthy();
        expect(ex.answer.value).toMatch(/\d+ cm/);
      });
    });

    it('HIGH: altezza relativa all\'ipotenusa deve essere una frazione esatta uguale a (cateto1*cateto2)/ipotenusa', () => {
      // Regressione: con terne come (5,12,13) o (8,15,17), 60/13 e 120/17 sono decimali
      // periodici infiniti - il vecchio codice li stampava come float JS non ritrovabili da uno studente.
      const exercises = generatePitagoraEuclideExercises('grado10_spazio_pitagora_euclide', DIFFICULTY.HIGH, 100);
      exercises.forEach((ex) => {
        const q = ex.question.match(/cateti (\d+) e (\d+) cm e ipotenusa (\d+) cm/);
        expect(q).not.toBeNull();
        const [, a, b, c] = q.map(Number);
        const ans = ex.answer.value.match(/^(-?\d+)(?:\/(\d+))? cm$/);
        expect(ans).not.toBeNull();
        const num = Number(ans[1]);
        const den = ans[2] ? Number(ans[2]) : 1;
        expect(num / den).toBeCloseTo((a * b) / c, 10);
      });
    });
  });

  describe('generateRettaAnaliticaExercises', () => {
    it('should generate 50 exercises', () => {
      const exercises = generateRettaAnaliticaExercises('grado10_spazio_retta_analitica', DIFFICULTY.LOW, 50);
      expect(exercises).toHaveLength(50);
      exercises.forEach((ex) => {
        expect(ex.question).toBeTruthy();
        expect(ex.answer.value).toBeTruthy();
      });
    });

    it('HIGH: il coefficiente angolare perpendicolare deve soddisfare m1*m2=-1, mai -Infinity/NaN', () => {
      // Regressione: m1 poteva essere 0 (randomInt anziche randomNonZero), producendo m2=-1/0=-Infinity.
      const exercises = generateRettaAnaliticaExercises('grado10_spazio_retta_analitica', DIFFICULTY.HIGH, 100);
      exercises.forEach((ex) => {
        const qMatch = ex.question.match(/m = (-?\d+)/);
        expect(qMatch).not.toBeNull();
        const m1 = Number(qMatch[1]);
        expect(m1).not.toBe(0);

        const ans = ex.answer.value.match(/^(-?\d+)(?:\/(\d+))?$/);
        expect(ans).not.toBeNull();
        const m2 = Number(ans[1]) / (ans[2] ? Number(ans[2]) : 1);
        expect(Number.isFinite(m2)).toBe(true);
        expect(m1 * m2).toBeCloseTo(-1, 10);
      });
    });

    it('MID: il coefficiente angolare deve essere sempre una frazione ridotta ai minimi termini', () => {
      const exercises = generateRettaAnaliticaExercises('grado10_spazio_retta_analitica', DIFFICULTY.MID, 100);
      exercises.forEach((ex) => {
        const ans = ex.answer.value.match(/^(-?\d+)\/(\d+)$/);
        if (ans) {
          const num = Number(ans[1]), den = Number(ans[2]);
          const gcd = (a, b) => (b === 0 ? a : gcd(b, a % b));
          expect(gcd(Math.abs(num), den)).toBe(1);
          expect(den).toBeGreaterThan(1);
        }
      });
    });
  });
});
