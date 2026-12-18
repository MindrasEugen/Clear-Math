import { describe, it, expect } from 'vitest';
import {
  generateTriangoliRettangoliExercises,
  generateTeoremaSeniCosenoExercises,
  generateRettePianiSpazioExercises,
  generateSolidiRotazioneExercises
} from '../spazio_e_figure.js';
import { DIFFICULTY } from '../../../../data/constants.js';

const parseRadical = (s) => {
  s = s.trim();
  const mPure = s.match(/^(\d+)$/);
  if (mPure) return Number(mPure[1]);
  const mPureRad = s.match(/^√(\d+)$/);
  if (mPureRad) return Math.sqrt(Number(mPureRad[1]));
  const mCoefRad = s.match(/^(\d+)√(\d+)$/);
  if (mCoefRad) return Number(mCoefRad[1]) * Math.sqrt(Number(mCoefRad[2]));
  throw new Error(`Impossibile parsare termine radicale: ${s}`);
};

describe('Grade 12 - Nucleo Spazio e Figure', () => {
  describe('generateTriangoliRettangoliExercises', () => {
    it('should generate 50 exercises with valid structure', () => {
      const exercises = generateTriangoliRettangoliExercises('grado12_spazio_triangoli_rettangoli', DIFFICULTY.MID, 50);
      expect(exercises).toHaveLength(50);
      exercises.forEach((ex) => {
        expect(ex.question).toBeTruthy();
        expect(ex.answer.value).toBeTruthy();
      });
    });

    it('il cateto calcolato deve coincidere con ipotenusa*sin/cos(angolo) entro tolleranza numerica', () => {
      [DIFFICULTY.LOW, DIFFICULTY.MID, DIFFICULTY.HIGH].forEach((diff) => {
        const exercises = generateTriangoliRettangoliExercises('grado12_spazio_triangoli_rettangoli', diff, 80);
        exercises.forEach((ex) => {
          const m = ex.question.match(/ipotenusa (\d+) e un angolo acuto di (\d+)°.*cateto (opposto|adiacente) a tale angolo/);
          expect(m).not.toBeNull();
          const ipotenusa = Number(m[1]), alfa = Number(m[2]), tipo = m[3];
          const rad = alfa * Math.PI / 180;
          const expected = tipo === 'opposto' ? ipotenusa * Math.sin(rad) : ipotenusa * Math.cos(rad);
          const actual = parseRadical(ex.answer.value);
          expect(Math.abs(expected - actual)).toBeLessThan(1e-9);
        });
      });
    });
  });

  describe('generateTeoremaSeniCosenoExercises', () => {
    it('should generate 50 exercises with valid structure', () => {
      const exercises = generateTeoremaSeniCosenoExercises('grado12_spazio_teorema_seni_coseno', DIFFICULTY.HIGH, 50);
      expect(exercises).toHaveLength(50);
      exercises.forEach((ex) => {
        expect(ex.question).toBeTruthy();
        expect(ex.answer.value).toBeTruthy();
      });
    });

    it('teorema dei seni: 2R ricalcolato con Math.sin deve coincidere con la risposta', () => {
      [DIFFICULTY.LOW, DIFFICULTY.MID, DIFFICULTY.HIGH].forEach((diff) => {
        const exercises = generateTeoremaSeniCosenoExercises('grado12_spazio_teorema_seni_coseno', diff, 150);
        const seniExercises = exercises.filter((ex) => ex.question.includes('teorema dei seni'));
        expect(seniExercises.length).toBeGreaterThan(0);
        seniExercises.forEach((ex) => {
          const m = ex.question.match(/lato a = (\d+) e opposto all'angolo A = (\d+)°/);
          expect(m).not.toBeNull();
          const a = Number(m[1]), angA = Number(m[2]);
          const expected2R = a / Math.sin(angA * Math.PI / 180);
          const actual = parseRadical(ex.answer.value);
          expect(Math.abs(expected2R - actual)).toBeLessThan(1e-6);
        });
      });
    });

    it('teorema del coseno (Carnot): il lato calcolato deve soddisfare c² = a² + b² - 2ab·cosC', () => {
      const cosByAngle = { 60: 0.5, 90: 0, 120: -0.5 };
      [DIFFICULTY.LOW, DIFFICULTY.MID, DIFFICULTY.HIGH].forEach((diff) => {
        const exercises = generateTeoremaSeniCosenoExercises('grado12_spazio_teorema_seni_coseno', diff, 150);
        const cosenoExercises = exercises.filter((ex) => ex.question.includes('Teorema del Coseno'));
        expect(cosenoExercises.length).toBeGreaterThan(0);
        cosenoExercises.forEach((ex) => {
          const m = ex.question.match(/AB = (\d+) e AC = (\d+) formano un angolo di (\d+)°/);
          expect(m).not.toBeNull();
          const a = Number(m[1]), b = Number(m[2]), C = Number(m[3]);
          const val = a * a + b * b - 2 * a * b * cosByAngle[C];
          const c = Math.sqrt(val);
          expect(Number.isInteger(c)).toBe(true);
          expect(ex.answer.value).toBe(`${c}`);
        });
      });
    });
  });

  describe('generateRettePianiSpazioExercises', () => {
    it('should generate 50 exercises with valid structure', () => {
      const exercises = generateRettePianiSpazioExercises('grado12_spazio_rette_piani_spazio', DIFFICULTY.MID, 50);
      expect(exercises).toHaveLength(50);
      exercises.forEach((ex) => {
        expect(ex.question).toBeTruthy();
        expect(['parallele', 'perpendicolari', 'nessuna delle due']).toContain(ex.answer.value);
      });
    });

    it('la classificazione (parallele/perpendicolari/nessuna) ricalcolata indipendentemente deve coincidere', () => {
      [DIFFICULTY.LOW, DIFFICULTY.MID, DIFFICULTY.HIGH].forEach((diff) => {
        const exercises = generateRettePianiSpazioExercises('grado12_spazio_rette_piani_spazio', diff, 150);
        exercises.forEach((ex) => {
          const m = ex.question.match(/v_r = \((-?\d+), (-?\d+), (-?\d+)\) e v_s = \((-?\d+), (-?\d+), (-?\d+)\)/);
          expect(m).not.toBeNull();
          const v1 = [Number(m[1]), Number(m[2]), Number(m[3])];
          const v2 = [Number(m[4]), Number(m[5]), Number(m[6])];
          const dot = v1[0] * v2[0] + v1[1] * v2[1] + v1[2] * v2[2];
          let k = null, proporzionale = true;
          for (let idx = 0; idx < 3; idx++) {
            if (v1[idx] !== 0) {
              const candidateK = v2[idx] / v1[idx];
              if (k === null) k = candidateK;
              else if (Math.abs(candidateK - k) > 1e-9) proporzionale = false;
            } else if (v2[idx] !== 0) {
              proporzionale = false;
            }
          }
          const expected = proporzionale ? 'parallele' : dot === 0 ? 'perpendicolari' : 'nessuna delle due';
          expect(ex.answer.value).toBe(expected);
        });
      });
    });
  });

  describe('generateSolidiRotazioneExercises', () => {
    it('should generate 50 exercises with valid structure per difficolta', () => {
      [DIFFICULTY.LOW, DIFFICULTY.MID, DIFFICULTY.HIGH].forEach((diff) => {
        const exercises = generateSolidiRotazioneExercises('grado12_spazio_solidi_rotazione', diff, 50);
        expect(exercises).toHaveLength(50);
        exercises.forEach((ex) => {
          expect(ex.question).toBeTruthy();
          expect(ex.answer.value).toMatch(/^\d+π$/);
        });
      });
    });

    it('LOW (cilindro): coefficiente di π ricalcolato deve coincidere con la risposta', () => {
      const exercises = generateSolidiRotazioneExercises('grado12_spazio_solidi_rotazione', DIFFICULTY.LOW, 100);
      exercises.forEach((ex) => {
        const mv = ex.question.match(/raggio di base (\d+) e altezza (\d+)/);
        expect(mv).not.toBeNull();
        const r = Number(mv[1]), h = Number(mv[2]);
        const coef = Number(ex.answer.value.match(/^(\d+)π$/)[1]);
        const isVolume = ex.question.includes('volume');
        const expected = isVolume ? r * r * h : 2 * r * (r + h);
        expect(coef).toBe(expected);
      });
    });

    it('MID (cono): superficie laterale r*apotema deve coincidere con la risposta', () => {
      const exercises = generateSolidiRotazioneExercises('grado12_spazio_solidi_rotazione', DIFFICULTY.MID, 100);
      exercises.forEach((ex) => {
        const mv = ex.question.match(/raggio di base (\d+), altezza (\d+) e apotema \(generatrice\) (\d+)/);
        expect(mv).not.toBeNull();
        const r = Number(mv[1]), h = Number(mv[2]), apotema = Number(mv[3]);
        expect(r * r + h * h).toBe(apotema * apotema);
        const coef = Number(ex.answer.value.match(/^(\d+)π$/)[1]);
        expect(coef).toBe(r * apotema);
      });
    });

    it('HIGH (sfera): coefficiente di π ricalcolato deve coincidere con la risposta', () => {
      const exercises = generateSolidiRotazioneExercises('grado12_spazio_solidi_rotazione', DIFFICULTY.HIGH, 100);
      exercises.forEach((ex) => {
        const mv = ex.question.match(/raggio (\d+)/);
        expect(mv).not.toBeNull();
        const r = Number(mv[1]);
        expect(r % 3).toBe(0);
        const coef = Number(ex.answer.value.match(/^(\d+)π$/)[1]);
        const isVolume = ex.question.includes('volume');
        const expected = isVolume ? (4 * r * r * r) / 3 : 4 * r * r;
        expect(coef).toBe(expected);
      });
    });
  });
});
