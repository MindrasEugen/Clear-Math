import { describe, it, expect } from 'vitest';
import {
  generateCalcoloCombinatorioExercises,
  generateCombinazioniBinomioExercises,
  generateProbabilitaCondizionataExercises,
  PREDICATES,
  reduceFraction
} from '../dati_e_previsioni.js';
import { DIFFICULTY } from '../../../../data/constants.js';

const factorial = (n) => { let f = 1; for (let k = 2; k <= n; k++) f *= k; return f; };
const binomial = (n, k) => factorial(n) / (factorial(k) * factorial(n - k));

describe('Grade 12 - Nucleo Dati e Previsioni', () => {
  describe('generateCalcoloCombinatorioExercises', () => {
    it('should generate 50 exercises with valid structure', () => {
      const exercises = generateCalcoloCombinatorioExercises('grado12_dati_calcolo_combinatorio', DIFFICULTY.MID, 50);
      expect(exercises).toHaveLength(50);
      exercises.forEach((ex) => {
        expect(ex.question).toBeTruthy();
        expect(ex.answer.value).toBeTruthy();
      });
    });

    it('LOW: fattoriale/permutazioni ricalcolati indipendentemente', () => {
      const exercises = generateCalcoloCombinatorioExercises('grado12_dati_calcolo_combinatorio', DIFFICULTY.LOW, 100);
      exercises.forEach((ex) => {
        const m1 = ex.question.match(/^Calcola (\d+)!$/);
        const m2 = ex.question.match(/ordinare (\d+) oggetti distinti/);
        const n = Number((m1 || m2)[1]);
        expect(ex.answer.value).toBe(`${factorial(n)}`);
      });
    });

    it('MID: disposizioni semplici ricalcolate indipendentemente', () => {
      const exercises = generateCalcoloCombinatorioExercises('grado12_dati_calcolo_combinatorio', DIFFICULTY.MID, 100);
      exercises.forEach((ex) => {
        const m = ex.question.match(/(\d+) elementi si possono formare scegliendo da (\d+) oggetti distinti \(disposizioni semplici\)/);
        expect(m).not.toBeNull();
        const k = Number(m[1]), n = Number(m[2]);
        expect(ex.answer.value).toBe(`${factorial(n) / factorial(n - k)}`);
      });
    });

    it('HIGH: disposizioni con ripetizione n^k ricalcolate indipendentemente', () => {
      const exercises = generateCalcoloCombinatorioExercises('grado12_dati_calcolo_combinatorio', DIFFICULTY.HIGH, 100);
      exercises.forEach((ex) => {
        const m = ex.question.match(/(\d+) elementi \(con possibili ripetizioni\) si possono formare da un insieme di (\d+) elementi/);
        expect(m).not.toBeNull();
        const k = Number(m[1]), n = Number(m[2]);
        expect(ex.answer.value).toBe(`${n ** k}`);
      });
    });
  });

  describe('generateCombinazioniBinomioExercises', () => {
    it('should generate 50 exercises with valid structure', () => {
      const exercises = generateCombinazioniBinomioExercises('grado12_dati_combinazioni_binomio', DIFFICULTY.MID, 50);
      expect(exercises).toHaveLength(50);
      exercises.forEach((ex) => {
        expect(ex.question).toBeTruthy();
        expect(ex.answer.value).toBeTruthy();
      });
    });

    it('LOW/MID: combinazioni e coefficiente binomiale ricalcolati indipendentemente', () => {
      [DIFFICULTY.LOW, DIFFICULTY.MID].forEach((diff) => {
        const exercises = generateCombinazioniBinomioExercises('grado12_dati_combinazioni_binomio', diff, 100);
        exercises.forEach((ex) => {
          const m1 = ex.question.match(/scegliere (\d+) oggetti da un insieme di (\d+)/);
          const m2 = ex.question.match(/coefficiente binomiale \((\d+) su (\d+)\)/);
          let n, k;
          if (m1) { k = Number(m1[1]); n = Number(m1[2]); }
          else { n = Number(m2[1]); k = Number(m2[2]); }
          expect(ex.answer.value).toBe(`${binomial(n, k)}`);
        });
      });
    });

    it('HIGH: termine del binomio di Newton ricalcolato indipendentemente', () => {
      const exercises = generateCombinazioniBinomioExercises('grado12_dati_combinazioni_binomio', DIFFICULTY.HIGH, 100);
      exercises.forEach((ex) => {
        const m = ex.question.match(/sviluppo di \((\d+)\+(\d+)\)\^(\d+) secondo il binomio di Newton, calcola il termine di indice k=(\d+)/);
        expect(m).not.toBeNull();
        const [, aStr, bStr, nStr, kStr] = m;
        const a = Number(aStr), b = Number(bStr), n = Number(nStr), k = Number(kStr);
        expect(ex.answer.value).toBe(`${binomial(n, k) * a ** (n - k) * b ** k}`);
      });
    });
  });

  describe('generateProbabilitaCondizionataExercises', () => {
    it('should generate 50 exercises with valid structure', () => {
      const exercises = generateProbabilitaCondizionataExercises('grado12_dati_probabilita_condizionata', DIFFICULTY.HIGH, 50);
      expect(exercises).toHaveLength(50);
      exercises.forEach((ex) => {
        expect(ex.question).toBeTruthy();
        expect(ex.answer.value).toBeTruthy();
      });
    });

    it('LOW/MID: P(A|B) ricalcolata per enumerazione indipendente su 1..6', () => {
      [DIFFICULTY.LOW, DIFFICULTY.MID].forEach((diff) => {
        const exercises = generateProbabilitaCondizionataExercises('grado12_dati_probabilita_condizionata', diff, 100);
        exercises.forEach((ex) => {
          const m = ex.question.match(/evento B: "(.+?)", calcola la probabilita condizionata P\(A\|B\) che si sia verificato anche A: "(.+?)"/);
          expect(m).not.toBeNull();
          const descB = m[1], descA = m[2];
          const A = PREDICATES.find((p) => p.desc === descA);
          const B = PREDICATES.find((p) => p.desc === descB);
          let countB = 0, countAB = 0;
          for (let n = 1; n <= 6; n++) {
            if (B.test(n)) { countB++; if (A.test(n)) countAB++; }
          }
          expect(ex.answer.value).toBe(reduceFraction(countAB, countB));
        });
      });
    });

    it('HIGH: Teorema di Bayes ricalcolato indipendentemente con aritmetica intera esatta', () => {
      const exercises = generateProbabilitaCondizionataExercises('grado12_dati_probabilita_condizionata', DIFFICULTY.HIGH, 100);
      exercises.forEach((ex) => {
        const m = ex.question.match(/urna 1 contiene (\d+) palline rosse e (\d+) blu, un'urna 2 contiene (\d+) palline rosse e (\d+) blu/);
        expect(m).not.toBeNull();
        const [r1, b1, r2, b2] = m.slice(1).map(Number);
        const t1 = r1 + b1, t2 = r2 + b2;
        expect(ex.answer.value).toBe(reduceFraction(r1 * t2, r1 * t2 + r2 * t1));
      });
    });

    it('la risposta deve sempre essere una frazione ridotta ai minimi termini (o un intero)', () => {
      const gcd = (a, b) => { a = Math.abs(a); b = Math.abs(b); while (b) [a, b] = [b, a % b]; return a; };
      [DIFFICULTY.LOW, DIFFICULTY.MID, DIFFICULTY.HIGH].forEach((diff) => {
        const exercises = generateProbabilitaCondizionataExercises('grado12_dati_probabilita_condizionata', diff, 60);
        exercises.forEach((ex) => {
          const m = ex.answer.value.match(/^(\d+)\/(\d+)$|^(\d+)$/);
          expect(m).not.toBeNull();
          if (m[1] !== undefined) {
            expect(gcd(Number(m[1]), Number(m[2]))).toBe(1);
          }
        });
      });
    });
  });
});
