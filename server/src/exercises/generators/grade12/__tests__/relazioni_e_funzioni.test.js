import { describe, it, expect } from 'vitest';
import {
  generateFormuleGoniometricheExercises,
  generateEquazioniGoniometricheExercises,
  generateDisequazioniGoniometricheExercises
} from '../relazioni_e_funzioni.js';
import { DIFFICULTY } from '../../../../data/constants.js';

const parseExact = (s) => {
  let sign = 1;
  if (s.startsWith('-')) { sign = -1; s = s.slice(1); }
  if (s.includes('/')) {
    const [n, d] = s.split('/');
    const parseTerm = (t) => (t.startsWith('√') ? Math.sqrt(Number(t.slice(1))) : Number(t));
    return (sign * parseTerm(n)) / parseTerm(d);
  }
  if (s.startsWith('√')) return sign * Math.sqrt(Number(s.slice(1)));
  return sign * Number(s);
};

describe('Grade 12 - Nucleo Relazioni e Funzioni', () => {
  describe('generateFormuleGoniometricheExercises', () => {
    it('should generate 50 exercises with valid structure', () => {
      const exercises = generateFormuleGoniometricheExercises('grado12_relazioni_formule_goniometriche', DIFFICULTY.MID, 50);
      expect(exercises).toHaveLength(50);
      exercises.forEach((ex) => {
        expect(ex.question).toBeTruthy();
        expect(ex.answer.value).toBeTruthy();
      });
    });

    it('duplicazione (LOW): il valore deve corrispondere numericamente a sin/cos(2α)', () => {
      const exercises = generateFormuleGoniometricheExercises('grado12_relazioni_formule_goniometriche', DIFFICULTY.LOW, 100);
      exercises.forEach((ex) => {
        const m = ex.question.match(/^Applicando la formula di duplicazione, calcola (sin|cos)\(2 · (\d+)°\)\.$/);
        expect(m).not.toBeNull();
        const [, fn, alfaStr] = m;
        const alfa = Number(alfaStr);
        const target = fn === 'sin' ? Math.sin((2 * alfa * Math.PI) / 180) : Math.cos((2 * alfa * Math.PI) / 180);
        expect(Math.abs(parseExact(ex.answer.value) - target)).toBeLessThan(1e-6);
      });
    });

    it('addizione (MID): il valore deve corrispondere numericamente a sin/cos(α+β)', () => {
      const exercises = generateFormuleGoniometricheExercises('grado12_relazioni_formule_goniometriche', DIFFICULTY.MID, 100);
      const addExercises = exercises.filter((ex) => ex.question.includes('formula di addizione'));
      expect(addExercises.length).toBeGreaterThan(0);
      addExercises.forEach((ex) => {
        const m = ex.question.match(/Calcola (sin|cos)\((\d+)°\+(\d+)°\)/);
        expect(m).not.toBeNull();
        const [, fn, a, b] = m;
        const somma = Number(a) + Number(b);
        const target = fn === 'sin' ? Math.sin((somma * Math.PI) / 180) : Math.cos((somma * Math.PI) / 180);
        expect(Math.abs(parseExact(ex.answer.value) - target)).toBeLessThan(1e-6);
      });
    });

    it('sottrazione (HIGH): il valore deve corrispondere numericamente a sin/cos(α-β)', () => {
      const exercises = generateFormuleGoniometricheExercises('grado12_relazioni_formule_goniometriche', DIFFICULTY.HIGH, 100);
      const subExercises = exercises.filter((ex) => ex.question.includes('formula di sottrazione'));
      expect(subExercises.length).toBeGreaterThan(0);
      subExercises.forEach((ex) => {
        const m = ex.question.match(/Calcola (sin|cos)\((\d+)°-(\d+)°\)/);
        expect(m).not.toBeNull();
        const [, fn, a, b] = m;
        const diff = Number(a) - Number(b);
        const target = fn === 'sin' ? Math.sin((diff * Math.PI) / 180) : Math.cos((diff * Math.PI) / 180);
        expect(Math.abs(parseExact(ex.answer.value) - target)).toBeLessThan(1e-6);
      });
    });
  });

  describe('generateEquazioniGoniometricheExercises', () => {
    it('should generate 50 exercises with valid structure', () => {
      const exercises = generateEquazioniGoniometricheExercises('grado12_relazioni_equazioni_goniometriche', DIFFICULTY.HIGH, 50);
      expect(exercises).toHaveLength(50);
      exercises.forEach((ex) => {
        expect(ex.question).toBeTruthy();
        expect(ex.answer.value).toBeTruthy();
      });
    });

    it('ogni soluzione elencata deve verificare l\'equazione, e non devono mancarne altre in [0,360)', () => {
      [DIFFICULTY.LOW, DIFFICULTY.MID, DIFFICULTY.HIGH].forEach((diff) => {
        const exercises = generateEquazioniGoniometricheExercises('grado12_relazioni_equazioni_goniometriche', diff, 150);
        exercises.forEach((ex) => {
          const m = ex.question.match(/(sin|cos|tan)\(x\) = (.+?) per x/);
          expect(m).not.toBeNull();
          const [, fn, vStr] = m;
          const v = parseExact(vStr);
          const fnEval = (deg) => {
            const rad = (deg * Math.PI) / 180;
            return fn === 'sin' ? Math.sin(rad) : fn === 'cos' ? Math.cos(rad) : Math.tan(rad);
          };
          const solutions = [...ex.answer.value.matchAll(/(\d+)°/g)].map((mm) => Number(mm[1]));
          expect(solutions.length).toBeGreaterThan(0);
          solutions.forEach((deg) => {
            expect(Math.abs(fnEval(deg) - v)).toBeLessThan(1e-9);
          });
          for (let deg = 0; deg < 360; deg++) {
            if (Math.abs(fnEval(deg) - v) < 1e-6) {
              expect(solutions).toContain(deg);
            }
          }
        });
      });
    });
  });

  describe('generateDisequazioniGoniometricheExercises', () => {
    it('should generate 50 exercises with valid structure', () => {
      const exercises = generateDisequazioniGoniometricheExercises('grado12_relazioni_disequazioni_goniometriche', DIFFICULTY.HIGH, 50);
      expect(exercises).toHaveLength(50);
      exercises.forEach((ex) => {
        expect(ex.question).toBeTruthy();
        expect(ex.answer.value).toBeTruthy();
      });
    });

    it('la disuguaglianza deve essere vera esattamente nell\'intervallo indicato dalla risposta (lontano dai confini)', () => {
      [DIFFICULTY.LOW, DIFFICULTY.MID, DIFFICULTY.HIGH].forEach((diff) => {
        const exercises = generateDisequazioniGoniometricheExercises('grado12_relazioni_disequazioni_goniometriche', diff, 150);
        exercises.forEach((ex) => {
          const m = ex.question.match(/(sin|cos)\(x\) (>|<) (.+?) per x/);
          expect(m).not.toBeNull();
          const [, fn, op, vStr] = m;
          const v = parseExact(vStr);
          const fnEval = (deg) => (fn === 'sin' ? Math.sin((deg * Math.PI) / 180) : Math.cos((deg * Math.PI) / 180));
          const holds = (deg) => (op === '>' ? fnEval(deg) > v : fnEval(deg) < v);

          // confini noti citati nella risposta: tutti i gradi che compaiono nella stringa risposta
          const confini = [...ex.answer.value.matchAll(/(\d+)°/g)].map((mm) => Number(mm[1]));

          // costruisci gli intervalli dalla risposta
          const inSolutionSet = (deg) => {
            // singolo intervallo "A° < x < B°"
            let mm = ex.answer.value.match(/^(\d+)° < x < (\d+)°$/);
            if (mm) { const [, a, b] = mm.map(Number); return deg > a && deg < b; }
            // doppio intervallo "0° ≤ x < A° oppure B° < x ≤ 360°"
            mm = ex.answer.value.match(/^0° ≤ x < (\d+)° oppure (\d+)° < x ≤ 360°$/);
            if (mm) { const [, a, b] = mm.map(Number); return deg < a || deg > b; }
            throw new Error(`Formato risposta non riconosciuto: ${ex.answer.value}`);
          };

          // Testiamo solo gradi interi che non cadono esattamente su un confine (0 e 360 sono lo stesso punto sulla circonferenza)
          for (let deg = 0; deg < 360; deg++) {
            if (confini.includes(deg) || (confini.includes(360) && deg === 0)) continue;
            expect(holds(deg)).toBe(inSolutionSet(deg));
          }
        });
      });
    });
  });
});
