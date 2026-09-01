import { describe, it, expect } from 'vitest';
import { generateComplessiAlgebricaExercises, generateComplessiTrigonometricaExercises } from '../numeri.js';
import { DIFFICULTY } from '../../../../data/constants.js';

const formatComplex = (re, im) => {
  if (im === 0) return `${re}`;
  if (re === 0) return im === 1 ? 'i' : im === -1 ? '-i' : `${im}i`;
  const impart = Math.abs(im) === 1 ? '' : `${Math.abs(im)}`;
  return `${re} ${im >= 0 ? '+' : '-'} ${impart}i`;
};

describe('Grade 12 - Nucleo Numeri (complessi)', () => {
  describe('generateComplessiAlgebricaExercises', () => {
    it('should generate 50 exercises with valid structure', () => {
      const exercises = generateComplessiAlgebricaExercises('grado12_numeri_complessi_algebrica', DIFFICULTY.LOW, 50);
      expect(exercises).toHaveLength(50);
      exercises.forEach((ex) => {
        expect(ex.question).toBeTruthy();
        expect(ex.answer.value).toBeTruthy();
        expect(ex.topicId).toBe('grado12_numeri_complessi_algebrica');
      });
    });

    it('LOW: somma/differenza ricalcolata indipendentemente deve coincidere con la risposta', () => {
      const exercises = generateComplessiAlgebricaExercises('grado12_numeri_complessi_algebrica', DIFFICULTY.LOW, 100);
      exercises.forEach((ex) => {
        const parseComplex = (s) => {
          s = s.trim();
          const mPure = s.match(/^(-?\d+)$/);
          if (mPure) return [Number(mPure[1]), 0];
          const mI = s.match(/^(-?)i$/);
          if (mI) return [0, mI[1] === '-' ? -1 : 1];
          const mBi = s.match(/^(-?\d+)i$/);
          if (mBi) return [0, Number(mBi[1])];
          const mFull = s.match(/^(-?\d+)\s([+-])\s(\d*)i$/);
          if (mFull) {
            const re = Number(mFull[1]);
            const imAbs = mFull[3] === '' ? 1 : Number(mFull[3]);
            const im = mFull[2] === '+' ? imAbs : -imAbs;
            return [re, im];
          }
          throw new Error(`Impossibile parsare complesso: ${s}`);
        };
        const matches = [...ex.question.matchAll(/z\d = ([^,.\n]+?)(?=\s(?:e\s)?z\d|\.)/g)];
        expect(matches.length).toBe(2);
        const [a1, b1] = parseComplex(matches[0][1]);
        const [a2, b2] = parseComplex(matches[1][1]);
        const isSomma = ex.question.includes('somma');
        const expected = isSomma ? formatComplex(a1 + a2, b1 + b2) : formatComplex(a1 - a2, b1 - b2);
        expect(ex.answer.value).toBe(expected);
      });
    });

    it('MID: prodotto ricalcolato indipendentemente deve coincidere con la risposta', () => {
      const exercises = generateComplessiAlgebricaExercises('grado12_numeri_complessi_algebrica', DIFFICULTY.MID, 100);
      exercises.forEach((ex) => {
        const parseComplex = (s) => {
          s = s.trim();
          const mPure = s.match(/^(-?\d+)$/);
          if (mPure) return [Number(mPure[1]), 0];
          const mI = s.match(/^(-?)i$/);
          if (mI) return [0, mI[1] === '-' ? -1 : 1];
          const mBi = s.match(/^(-?\d+)i$/);
          if (mBi) return [0, Number(mBi[1])];
          const mFull = s.match(/^(-?\d+)\s([+-])\s(\d*)i$/);
          if (mFull) {
            const re = Number(mFull[1]);
            const imAbs = mFull[3] === '' ? 1 : Number(mFull[3]);
            const im = mFull[2] === '+' ? imAbs : -imAbs;
            return [re, im];
          }
          throw new Error(`Impossibile parsare complesso: ${s}`);
        };
        const matches = [...ex.question.matchAll(/z\d = ([^,.\n]+?)(?=\s(?:e\s)?z\d|\.)/g)];
        expect(matches.length).toBe(2);
        const [a1, b1] = parseComplex(matches[0][1]);
        const [a2, b2] = parseComplex(matches[1][1]);
        const expected = formatComplex(a1 * a2 - b1 * b2, a1 * b2 + a2 * b1);
        expect(ex.answer.value).toBe(expected);
      });
    });

    it('HIGH: coniugato e modulo devono corrispondere ai valori parsati dalla domanda', () => {
      const exercises = generateComplessiAlgebricaExercises('grado12_numeri_complessi_algebrica', DIFFICULTY.HIGH, 100);
      exercises.forEach((ex) => {
        const m = ex.question.match(/z = \((-?\d+)\) \+ \((-?\d+)\)i/);
        expect(m).not.toBeNull();
        const a = Number(m[1]), b = Number(m[2]);
        const modulo = Math.sqrt(a * a + b * b);
        expect(Number.isInteger(modulo)).toBe(true);
        const expected = `coniugato = ${formatComplex(a, -b)}, modulo = ${modulo}`;
        expect(ex.answer.value).toBe(expected);
      });
    });
  });

  describe('generateComplessiTrigonometricaExercises', () => {
    it('should generate 50 exercises with valid structure', () => {
      const exercises = generateComplessiTrigonometricaExercises('grado12_numeri_complessi_trigonometrica', DIFFICULTY.MID, 50);
      expect(exercises).toHaveLength(50);
      exercises.forEach((ex) => {
        expect(ex.question).toBeTruthy();
        expect(ex.answer.value).toBeTruthy();
      });
    });

    it('De Moivre: r^n e (n*theta)%360 ricalcolati devono coincidere con la risposta', () => {
      [DIFFICULTY.LOW, DIFFICULTY.MID, DIFFICULTY.HIGH].forEach((diff) => {
        const exercises = generateComplessiTrigonometricaExercises('grado12_numeri_complessi_trigonometrica', diff, 60);
        exercises.forEach((ex) => {
          const m = ex.question.match(/z\^(\d+) dove z = (\d+)\(cos (\d+)° \+ i sin \d+°\)/);
          expect(m).not.toBeNull();
          const n = Number(m[1]), r = Number(m[2]), theta = Number(m[3]);
          const expectedRn = r ** n;
          const expectedAngle = (n * theta) % 360;
          expect(ex.answer.value).toBe(`${expectedRn}(cos ${expectedAngle}° + i sin ${expectedAngle}°)`);
        });
      });
    });
  });
});
