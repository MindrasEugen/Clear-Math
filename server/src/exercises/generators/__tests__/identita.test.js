/**
 * Identità degli esercizi (Tappa 19): per i gradi in cui ogni variante dichiara il suo template,
 * controlla chiavi, famiglie e params con le regole di identityCheck.js.
 * Quando un grado viene completato, si aggiunge qui con il numero delle sue varianti.
 */
import { describe, it, expect } from 'vitest';
import { checkExerciseIdentity } from '../../identityCheck.js';
import { FAMILIES, FAMILY_NAMES } from '../../families.js';

// Grado → numero di varianti (case) dei suoi generatori
const GRADES_WITH_IDENTITY = { 1: 93, 2: 120, 5: 108 };

describe('elenco delle famiglie', () => {
  it('ogni famiglia ha un nome in minuscolo e una descrizione', () => {
    for (const name of FAMILY_NAMES) {
      expect(name).toMatch(/^[a-z_]+$/);
      expect(FAMILIES[name].length).toBeGreaterThan(20);
    }
  });
});

describe.each(Object.entries(GRADES_WITH_IDENTITY))('identità degli esercizi del Grado %s', (grade, variants) => {
  const { problems, keysByGrade } = checkExerciseIdentity({ grades: [Number(grade)] });

  it('nessun problema su chiavi, famiglie e params', () => {
    expect(problems).toEqual([]);
  });

  it(`tutte le ${variants} varianti hanno una templateKey diversa`, () => {
    expect(keysByGrade[grade]).toHaveLength(variants);
  });
});
