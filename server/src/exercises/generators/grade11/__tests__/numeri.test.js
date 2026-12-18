import { describe, it, expect } from 'vitest';
import { generateMisuraAngoliExercises, generateValoriNotevoliExercises } from '../numeri.js';
import { DIFFICULTY } from '../../../../data/constants.js';

const RAD_VALUES = {
  '0': 0, 'π/6': Math.PI / 6, 'π/4': Math.PI / 4, 'π/3': Math.PI / 3, 'π/2': Math.PI / 2,
  '2π/3': 2 * Math.PI / 3, '3π/4': 3 * Math.PI / 4, '5π/6': 5 * Math.PI / 6, 'π': Math.PI,
  '7π/6': 7 * Math.PI / 6, '5π/4': 5 * Math.PI / 4, '4π/3': 4 * Math.PI / 3, '3π/2': 3 * Math.PI / 2,
  '5π/3': 5 * Math.PI / 3, '7π/4': 7 * Math.PI / 4, '11π/6': 11 * Math.PI / 6, '2π': 2 * Math.PI
};

describe('Grade 11 - Nucleo Numeri', () => {
  describe('generateMisuraAngoliExercises', () => {
    it('should generate 50 exercises with valid structure', () => {
      const exercises = generateMisuraAngoliExercises('grado11_numeri_misura_angoli', DIFFICULTY.LOW, 50);
      expect(exercises).toHaveLength(50);
      exercises.forEach((ex) => {
        expect(ex.question).toBeTruthy();
        expect(ex.answer.value).toBeTruthy();
        expect(ex.topicId).toBe('grado11_numeri_misura_angoli');
      });
    });

    it('la conversione gradi<->radianti deve essere numericamente corretta in entrambe le direzioni', () => {
      [DIFFICULTY.LOW, DIFFICULTY.MID, DIFFICULTY.HIGH].forEach((diff) => {
        const exercises = generateMisuraAngoliExercises('grado11_numeri_misura_angoli', diff, 100);
        exercises.forEach((ex) => {
          let deg, radStr;
          const toRad = ex.question.match(/Converti (-?\d+)° in radianti/);
          if (toRad) {
            deg = Number(toRad[1]);
            radStr = ex.answer.value;
          } else {
            const toDeg = ex.question.match(/Converti l'angolo di (.+?) radianti in gradi sessagesimali\./);
            expect(toDeg).not.toBeNull();
            radStr = toDeg[1];
            deg = Number(ex.answer.value.replace('°', ''));
          }
          expect(RAD_VALUES[radStr]).not.toBeUndefined();
          expect(Math.abs(deg * Math.PI / 180 - RAD_VALUES[radStr])).toBeLessThan(1e-9);
        });
      });
    });
  });

  describe('generateValoriNotevoliExercises', () => {
    it('should generate 50 exercises with valid structure', () => {
      const exercises = generateValoriNotevoliExercises('grado11_numeri_valori_notevoli', DIFFICULTY.LOW, 50);
      expect(exercises).toHaveLength(50);
      exercises.forEach((ex) => {
        expect(ex.question).toBeTruthy();
        expect(ex.answer.value).toBeTruthy();
      });
    });

    it('LOW: i valori esatti devono corrispondere a Math.sin/cos/tan entro una tolleranza numerica', () => {
      const parseExact = (s) => {
        const table = { '0': 0, '1': 1, '1/2': 0.5, '√2/2': Math.SQRT2 / 2, '√3/2': Math.sqrt(3) / 2, '√3/3': Math.sqrt(3) / 3, '√3': Math.sqrt(3) };
        return s in table ? table[s] : null;
      };
      const exercises = generateValoriNotevoliExercises('grado11_numeri_valori_notevoli', DIFFICULTY.LOW, 100);
      exercises.forEach((ex) => {
        const m = ex.question.match(/Calcola il valore esatto di (sin|cos|tan)\((\d+)°\)\./);
        expect(m).not.toBeNull();
        const [, fn, angDeg] = m;
        const angRad = Number(angDeg) * Math.PI / 180;
        if (Number(angDeg) === 90 && fn === 'tan') {
          expect(ex.answer.value).toBe('non definita');
          return;
        }
        const expected = fn === 'sin' ? Math.sin(angRad) : fn === 'cos' ? Math.cos(angRad) : Math.tan(angRad);
        const actual = parseExact(ex.answer.value);
        expect(actual).not.toBeNull();
        expect(Math.abs(expected - actual)).toBeLessThan(1e-6);
      });
    });

    it('MID/HIGH: cos(x) ricavato dalla relazione fondamentale deve coincidere con Math.cos', () => {
      [DIFFICULTY.MID, DIFFICULTY.HIGH].forEach((diff) => {
        const exercises = generateValoriNotevoliExercises('grado11_numeri_valori_notevoli', diff, 50);
        exercises.forEach((ex) => {
          const m = ex.question.match(/sin\((\d+)°\) = (.+?) e che l'angolo/);
          expect(m).not.toBeNull();
          const angRad = Number(m[1]) * Math.PI / 180;
          const table = { '1/2': 0.5, '√2/2': Math.SQRT2 / 2, '√3/2': Math.sqrt(3) / 2 };
          const actualCos = table[ex.answer.value];
          expect(actualCos).not.toBeUndefined();
          expect(Math.abs(Math.cos(angRad) - actualCos)).toBeLessThan(1e-6);
        });
      });
    });
  });
});
