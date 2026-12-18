import { describe, it, expect } from 'vitest';
import { generateParabolaExercises, generateCirconferenzaAnaliticaExercises, generateEllisseExercises, generateIperboleExercises } from '../spazio_e_figure.js';
import { DIFFICULTY } from '../../../../data/constants.js';

const gcd = (x, y) => { x = Math.abs(x); y = Math.abs(y); while (y) [x, y] = [y, x % y]; return x; };

describe('Grade 11 - Nucleo Spazio e Figure', () => {
  describe('generateParabolaExercises', () => {
    it('should generate 50 exercises with valid structure', () => {
      const exercises = generateParabolaExercises('grado11_spazio_parabola', DIFFICULTY.LOW, 50);
      expect(exercises).toHaveLength(50);
      exercises.forEach((ex) => {
        expect(ex.question).toBeTruthy();
        expect(ex.answer.value).toBeTruthy();
        expect(ex.topicId).toBe('grado11_spazio_parabola');
      });
    });

    it('il vertice riportato deve corrispondere a quello calcolato da a, b, c letti dal testo', () => {
      [DIFFICULTY.LOW, DIFFICULTY.MID, DIFFICULTY.HIGH].forEach((diff) => {
        const exercises = generateParabolaExercises('grado11_spazio_parabola', diff, 100);
        exercises.forEach((ex) => {
          const m = ex.question.match(/y = (-?\d*)x²\s*\+?\s*(-?\d+)x\s*\+?\s*(-?\d+)/);
          expect(m).not.toBeNull();
          const a = m[1] === '' ? 1 : m[1] === '-' ? -1 : Number(m[1]);
          const b = Number(m[2]), c = Number(m[3]);
          const h = (-b / (2 * a)) || 0; // normalizza -0 a 0 (Object.is le distingue, ma sono lo stesso vertice)
          const k = (a * h * h + b * h + c) || 0;
          const vm = ex.answer.value.match(/V\((-?\d+), (-?\d+)\)/);
          expect(vm).not.toBeNull();
          expect(Number(vm[1])).toBe(h);
          expect(Number(vm[2])).toBe(k);
          if (diff === DIFFICULTY.HIGH) {
            expect(ex.answer.value).toMatch(new RegExp(`asse di simmetria: x = ${h}$`));
          }
        });
      });
    });
  });

  describe('generateCirconferenzaAnaliticaExercises', () => {
    it('should generate 50 exercises with valid structure', () => {
      const exercises = generateCirconferenzaAnaliticaExercises('grado11_spazio_circonferenza_analitica', DIFFICULTY.LOW, 50);
      expect(exercises).toHaveLength(50);
      exercises.forEach((ex) => {
        expect(ex.question).toBeTruthy();
        expect(ex.answer.value).toBeTruthy();
      });
    });

    it('centro e raggio riportati devono corrispondere a quelli calcolati da a, b, c letti dal testo', () => {
      const exercises = generateCirconferenzaAnaliticaExercises('grado11_spazio_circonferenza_analitica', DIFFICULTY.MID, 150);
      exercises.forEach((ex) => {
        const m = ex.question.match(/x² \+ y²\s*\+?\s*(-?\d+)x\s*\+?\s*(-?\d+)y\s*\+?\s*(-?\d+)\s*=\s*0/);
        expect(m).not.toBeNull();
        const a = Number(m[1]), b = Number(m[2]), c = Number(m[3]);
        const cx = (-a / 2) || 0, cy = (-b / 2) || 0; // normalizza -0 a 0 (stesso centro)
        const r = Math.sqrt((a / 2) ** 2 + (b / 2) ** 2 - c);
        const cm = ex.answer.value.match(/C\((-?\d+), (-?\d+)\), r = (\d+(?:\.\d+)?)/);
        expect(cm).not.toBeNull();
        expect(Number(cm[1])).toBe(cx);
        expect(Number(cm[2])).toBe(cy);
        expect(Math.abs(Number(cm[3]) - r)).toBeLessThan(1e-9);
      });
    });
  });

  describe('generateEllisseExercises', () => {
    it('should generate 50 exercises with valid structure', () => {
      const exercises = generateEllisseExercises('grado11_spazio_ellisse', DIFFICULTY.LOW, 50);
      expect(exercises).toHaveLength(50);
      exercises.forEach((ex) => {
        expect(ex.question).toBeTruthy();
        expect(ex.answer.value).toBeTruthy();
      });
    });

    it('fuochi ed eccentricita devono corrispondere a c = sqrt(a²-b²) calcolato da a², b² letti dal testo', () => {
      [DIFFICULTY.LOW, DIFFICULTY.MID, DIFFICULTY.HIGH].forEach((diff) => {
        const exercises = generateEllisseExercises('grado11_spazio_ellisse', diff, 100);
        exercises.forEach((ex) => {
          const m = ex.question.match(/x²\/(\d+) \+ y²\/(\d+) = 1/);
          expect(m).not.toBeNull();
          const aSq = Number(m[1]), bSq = Number(m[2]);
          const a = Math.sqrt(aSq);
          const c = Math.sqrt(aSq - bSq);
          expect(Number.isInteger(c)).toBe(true);
          const fm = ex.answer.value.match(/F1\(-(\d+), 0\), F2\((\d+), 0\)/);
          expect(fm).not.toBeNull();
          expect(Number(fm[1])).toBe(c);
          expect(Number(fm[2])).toBe(c);
          if (diff !== DIFFICULTY.LOW) {
            const em = ex.answer.value.match(/e = (\d+)\/(\d+)/);
            expect(em).not.toBeNull();
            expect(Number(em[1])).toBe(c);
            expect(Number(em[2])).toBe(a);
          }
        });
      });
    });
  });

  describe('generateIperboleExercises', () => {
    it('should generate 50 exercises with valid structure', () => {
      const exercises = generateIperboleExercises('grado11_spazio_iperbole', DIFFICULTY.LOW, 50);
      expect(exercises).toHaveLength(50);
      exercises.forEach((ex) => {
        expect(ex.question).toBeTruthy();
        expect(ex.answer.value).toBeTruthy();
      });
    });

    it('gli asintoti devono avere pendenza b/a ridotta ai minimi termini con gcd calcolato indipendentemente', () => {
      const exercises = generateIperboleExercises('grado11_spazio_iperbole', DIFFICULTY.HIGH, 150);
      exercises.forEach((ex) => {
        const m = ex.question.match(/x²\/(\d+) - y²\/(\d+) = 1/);
        expect(m).not.toBeNull();
        const a = Math.sqrt(Number(m[1])), b = Math.sqrt(Number(m[2]));
        const g = gcd(a, b);
        const aR = a / g, bR = b / g;
        const expected = aR === 1
          ? (bR === 1 ? 'y = x, y = -x' : `y = ${bR}x, y = -${bR}x`)
          : `y = ${bR}/${aR}x, y = -${bR}/${aR}x`;
        expect(ex.answer.value).toBe(expected);
      });
    });
  });
});
