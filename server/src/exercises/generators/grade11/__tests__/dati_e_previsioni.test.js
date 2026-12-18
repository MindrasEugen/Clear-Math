import { describe, it, expect } from 'vitest';
import { generateProbabilitaCompostaExercises, PREDICATES, reduceFraction } from '../dati_e_previsioni.js';
import { DIFFICULTY } from '../../../../data/constants.js';

// Ricalcola la probabilita attesa enumerando gli esiti da zero, senza usare la logica
// interna del generatore: garantisce che il test non validi semplicemente se stesso.
const expectedSingleDie = (descA, descB) => {
  const A = PREDICATES.find((p) => p.desc === descA);
  const B = PREDICATES.find((p) => p.desc === descB);
  let count = 0;
  for (let n = 1; n <= 6; n++) if (A.test(n) || B.test(n)) count++;
  return reduceFraction(count, 6);
};

const expectedTwoDice = (descA, descB) => {
  const A = PREDICATES.find((p) => p.desc === descA);
  const B = PREDICATES.find((p) => p.desc === descB);
  let count = 0;
  for (let d1 = 1; d1 <= 6; d1++) {
    for (let d2 = 1; d2 <= 6; d2++) {
      if (A.test(d1) || B.test(d2)) count++;
    }
  }
  return reduceFraction(count, 36);
};

describe('Grade 11 - Nucleo Dati e Previsioni', () => {
  describe('generateProbabilitaCompostaExercises', () => {
    it('should generate 50 exercises with valid structure', () => {
      const exercises = generateProbabilitaCompostaExercises('grado11_dati_probabilita_composta', DIFFICULTY.LOW, 50);
      expect(exercises).toHaveLength(50);
      exercises.forEach((ex) => {
        expect(ex.question).toBeTruthy();
        expect(ex.answer.value).toBeTruthy();
        expect(ex.topicId).toBe('grado11_dati_probabilita_composta');
      });
    });

    it('LOW/MID (singolo dado): P(A∪B) deve coincidere con il conteggio per enumerazione su 1..6', () => {
      [DIFFICULTY.LOW, DIFFICULTY.MID].forEach((diff) => {
        const exercises = generateProbabilitaCompostaExercises('grado11_dati_probabilita_composta', diff, 100);
        exercises.forEach((ex) => {
          const m = ex.question.match(/A: "(.+?)" e B: "(.+?)"/);
          expect(m).not.toBeNull();
          expect(ex.answer.value).toBe(expectedSingleDie(m[1], m[2]));
        });
      });
    });

    it('HIGH (due dadi indipendenti): P(A∪B) deve coincidere con il conteggio per enumerazione sulle 36 coppie', () => {
      const exercises = generateProbabilitaCompostaExercises('grado11_dati_probabilita_composta', DIFFICULTY.HIGH, 100);
      exercises.forEach((ex) => {
        const m = ex.question.match(/evento "(.+?) sul primo dado" e B l'evento "(.+?) sul secondo dado"/);
        expect(m).not.toBeNull();
        expect(ex.answer.value).toBe(expectedTwoDice(m[1], m[2]));
      });
    });

    it('la risposta deve sempre essere una frazione ridotta ai minimi termini (o un intero)', () => {
      const gcd = (a, b) => { a = Math.abs(a); b = Math.abs(b); while (b) [a, b] = [b, a % b]; return a; };
      [DIFFICULTY.LOW, DIFFICULTY.MID, DIFFICULTY.HIGH].forEach((diff) => {
        const exercises = generateProbabilitaCompostaExercises('grado11_dati_probabilita_composta', diff, 60);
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
