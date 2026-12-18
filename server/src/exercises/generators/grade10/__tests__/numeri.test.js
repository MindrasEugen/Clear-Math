import { describe, it, expect } from 'vitest';
import { generateSistemiEquazioniExercises, generateRadicaliExercises } from '../numeri.js';
import { DIFFICULTY } from '../../../../data/constants.js';

describe('Grade 10 - Nucleo Numeri', () => {
  describe('generateSistemiEquazioniExercises', () => {
    it('should generate 50 exercises with valid structure', () => {
      const exercises = generateSistemiEquazioniExercises('grado10_numeri_sistemi_equazioni', DIFFICULTY.LOW, 50);
      expect(exercises).toHaveLength(50);
      exercises.forEach((ex) => {
        expect(ex.id).toBeDefined();
        expect(ex.topicId).toBe('grado10_numeri_sistemi_equazioni');
        expect(ex.question).toBeTruthy();
        expect(ex.answer).toBeDefined();
        expect(ex.answer.value).toBeTruthy();
        expect(ex.difficulty).toBe(DIFFICULTY.LOW);
      });
    });

    it('should have correct solution format for x and y values', () => {
      const exercises = generateSistemiEquazioniExercises('grado10_numeri_sistemi_equazioni', DIFFICULTY.LOW, 10);
      exercises.forEach((ex) => {
        expect(ex.answer.value).toMatch(/x = -?\d+, y = -?\d+/);
      });
    });
  });

  describe('generateRadicaliExercises', () => {
    it('should generate 50 exercises with valid structure', () => {
      const exercises = generateRadicaliExercises('grado10_numeri_radicali', DIFFICULTY.LOW, 50);
      expect(exercises).toHaveLength(50);
      exercises.forEach((ex) => {
        expect(ex.id).toBeDefined();
        expect(ex.topicId).toBe('grado10_numeri_radicali');
        expect(ex.question).toBeTruthy();
        expect(ex.answer).toBeDefined();
        expect(ex.answer.value).toBeTruthy();
      });
    });

    it('should generate simplified radicali for LOW difficulty', () => {
      const exercises = generateRadicaliExercises('grado10_numeri_radicali', DIFFICULTY.LOW, 10);
      exercises.forEach((ex) => {
        const answer = ex.answer.value;
        expect(answer).toMatch(/^\d+√?\d*$|^√\d+$/);
      });
    });

    it('MID moltiplicazione/divisione: la risposta deve essere un radicale completamente semplificato', () => {
      // Regressione: senza semplificazione completa, combinazioni come √6×√2=√12 o
      // √18÷√4=√4.5 restavano non semplificate o addirittura non intere sotto radice.
      const exercises = generateRadicaliExercises('grado10_numeri_radicali', DIFFICULTY.MID, 200);
      exercises.forEach((ex) => {
        const m = ex.answer.value.match(/^(\d+)√(\d+)$|^(\d+)$|^√(\d+)$/);
        expect(m).not.toBeNull();
        const rem = m[2] ?? m[4];
        if (rem !== undefined) {
          const remNum = Number(rem);
          // il radicando residuo deve essere libero da quadrati (nessun fattore quadrato perfetto > 1 estraibile)
          for (let f = 2; f * f <= remNum; f++) {
            expect(remNum % (f * f)).not.toBe(0);
          }
        }

        // verifica indipendente: ricostruisci il valore atteso dal testo della domanda
        const molt = ex.question.match(/Moltiplica: √(\d+) × √(\d+)/);
        const div = ex.question.match(/Dividi: √(\d+) ÷ √(\d+)/);
        expect(molt || div).not.toBeNull();
        const expectedRadicand = molt ? Number(molt[1]) * Number(molt[2]) : Number(div[1]) / Number(div[2]);
        expect(Number.isInteger(expectedRadicand)).toBe(true);
        const coeff = m[1] ?? m[3] ?? '1';
        const actualValue = Number(coeff) * Number(coeff) * (rem !== undefined ? Number(rem) : 1);
        expect(actualValue).toBe(expectedRadicand);
      });
    });
  });
});
