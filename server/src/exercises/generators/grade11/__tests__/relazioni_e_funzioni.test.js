import { describe, it, expect } from 'vitest';
import { generateDominioFunzioniExercises, generateEquazioniEsponenzialiExercises, generateEquazioniLogaritmicheExercises } from '../relazioni_e_funzioni.js';
import { DIFFICULTY } from '../../../../data/constants.js';

describe('Grade 11 - Nucleo Relazioni e Funzioni', () => {
  describe('generateDominioFunzioniExercises', () => {
    it('should generate 50 exercises with valid structure', () => {
      const exercises = generateDominioFunzioniExercises('grado11_relazioni_dominio_funzioni', DIFFICULTY.LOW, 50);
      expect(exercises).toHaveLength(50);
      exercises.forEach((ex) => {
        expect(ex.question).toBeTruthy();
        expect(ex.answer.value).toBeTruthy();
      });
    });

    it('il valore escluso/limite nella risposta deve coincidere con quello letto dal testo della domanda', () => {
      [DIFFICULTY.LOW, DIFFICULTY.MID, DIFFICULTY.HIGH].forEach((diff) => {
        const exercises = generateDominioFunzioniExercises('grado11_relazioni_dominio_funzioni', diff, 100);
        exercises.forEach((ex) => {
          const den = ex.question.match(/\(x - \(?(-?\d+)\)?\)$/);
          const sqrtGrow = ex.question.match(/√\(x - \(?(-?\d+)\)?\)$/);
          const sqrtShrink = ex.question.match(/√\((-?\d+) - x\)$/);
          const sqrtSquare = ex.question.match(/√\(x² - (\d+)\)$/);
          if (sqrtGrow) {
            expect(ex.answer.value).toBe(`x ≥ ${Number(sqrtGrow[1])}`);
          } else if (sqrtShrink) {
            expect(ex.answer.value).toBe(`x ≤ ${Number(sqrtShrink[1])}`);
          } else if (sqrtSquare) {
            const k = Math.sqrt(Number(sqrtSquare[1]));
            expect(Number.isInteger(k)).toBe(true);
            expect(ex.answer.value).toBe(`x ≤ -${k} oppure x ≥ ${k}`);
          } else if (den) {
            expect(ex.answer.value).toBe(`x ≠ ${Number(den[1])}`);
          } else {
            throw new Error(`Forma di dominio non riconosciuta: ${ex.question}`);
          }
        });
      });
    });
  });

  describe('generateEquazioniEsponenzialiExercises', () => {
    it('should generate 50 exercises with valid structure', () => {
      const exercises = generateEquazioniEsponenzialiExercises('grado11_relazioni_equazioni_esponenziali', DIFFICULTY.LOW, 50);
      expect(exercises).toHaveLength(50);
      exercises.forEach((ex) => {
        expect(ex.question).toBeTruthy();
        expect(ex.answer.value).toMatch(/^x = -?\d+$/);
      });
    });

    it('sostituendo la x della risposta nei due esponenti si deve ottenere lo stesso valore numerico', () => {
      const evalLinear = (expr, x) => {
        const m = expr.match(/^(-?\d*)x([+-]\d+)?$/);
        expect(m).not.toBeNull();
        const coeff = m[1] === '' ? 1 : m[1] === '-' ? -1 : Number(m[1]);
        const cost = m[2] ? Number(m[2]) : 0;
        return coeff * x + cost;
      };
      [DIFFICULTY.LOW, DIFFICULTY.MID, DIFFICULTY.HIGH].forEach((diff) => {
        const exercises = generateEquazioniEsponenzialiExercises('grado11_relazioni_equazioni_esponenziali', diff, 100);
        exercises.forEach((ex) => {
          const m = ex.question.match(/\d+\^\((.+?)\) = \d+\^\((.+?)\)/);
          expect(m).not.toBeNull();
          const x0 = Number(ex.answer.value.match(/x = (-?\d+)/)[1]);
          expect(evalLinear(m[1], x0)).toBe(evalLinear(m[2], x0));
        });
      });
    });
  });

  describe('generateEquazioniLogaritmicheExercises', () => {
    it('should generate 50 exercises with valid structure', () => {
      const exercises = generateEquazioniLogaritmicheExercises('grado11_relazioni_equazioni_logaritmiche', DIFFICULTY.LOW, 50);
      expect(exercises).toHaveLength(50);
      exercises.forEach((ex) => {
        expect(ex.question).toBeTruthy();
        expect(ex.answer.value).toBeTruthy();
      });
    });

    it('LOW/MID: x deve coincidere esattamente con a^n (o 1/a^|n|) calcolato da base ed esponente letti dal testo', () => {
      [DIFFICULTY.LOW, DIFFICULTY.MID].forEach((diff) => {
        const exercises = generateEquazioniLogaritmicheExercises('grado11_relazioni_equazioni_logaritmiche', diff, 100);
        exercises.forEach((ex) => {
          const m = ex.question.match(/log_(\d+)\(x\) = (-?\d+)/);
          expect(m).not.toBeNull();
          const a = Number(m[1]), n = Number(m[2]);
          if (n >= 0) {
            expect(ex.answer.value).toBe(`x = ${a ** n}`);
          } else {
            expect(ex.answer.value).toBe(`x = 1/${a ** Math.abs(n)}`);
          }
        });
      });
    });

    it('HIGH: k*x deve corrispondere esattamente a a^n (argomento lineare log_a(kx) = n)', () => {
      const exercises = generateEquazioniLogaritmicheExercises('grado11_relazioni_equazioni_logaritmiche', DIFFICULTY.HIGH, 100);
      exercises.forEach((ex) => {
        const m = ex.question.match(/log_(\d+)\((\d+)x\) = (\d+)/);
        expect(m).not.toBeNull();
        const a = Number(m[1]), k = Number(m[2]), n = Number(m[3]);
        const xm = ex.answer.value.match(/x = (\d+)/);
        expect(xm).not.toBeNull();
        expect(k * Number(xm[1])).toBe(a ** n);
      });
    });
  });
});
