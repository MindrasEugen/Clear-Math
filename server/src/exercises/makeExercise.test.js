/**
 * Test di makeExercise.js: costruzione unica degli esercizi e identità a tre livelli (Tappa 19).
 */
import { describe, it, expect, beforeEach } from 'vitest';
import {
  canonicalJson,
  createExerciseFactory,
  contentHashOf,
  instanceFingerprintOf
} from './makeExercise.js';
import { randomInt, setRandomSeed } from './random.js';

const base = {
  question: 'Quanto fa 12 + 8?',
  answer: '20',
  difficulty: 'low',
  generator: 'generateProvaExercises'
};

describe('canonicalJson', () => {
  it('dà lo stesso testo con le chiavi in ordine diverso', () => {
    expect(canonicalJson({ b: 1, a: { d: 2, c: 3 } })).toBe(canonicalJson({ a: { c: 3, d: 2 }, b: 1 }));
  });

  it('tiene l\'ordine degli array', () => {
    expect(canonicalJson([1, 2])).not.toBe(canonicalJson([2, 1]));
  });

  it('ignora le chiavi undefined', () => {
    expect(canonicalJson({ a: 1, b: undefined })).toBe(canonicalJson({ a: 1 }));
  });

  it('rifiuta NaN, Infinity e funzioni', () => {
    expect(() => canonicalJson({ a: NaN })).toThrow();
    expect(() => canonicalJson({ a: Infinity })).toThrow();
    expect(() => canonicalJson({ a: () => 1 })).toThrow();
  });

  it('distingue il numero 1 dalla stringa "1"', () => {
    expect(canonicalJson({ a: 1 })).not.toBe(canonicalJson({ a: '1' }));
  });
});

describe('createExerciseFactory', () => {
  beforeEach(() => setRandomSeed(1));

  it('usa i valori predefiniti (3 minuti, punti 2/3/4, tipo aperta)', () => {
    const make = createExerciseFactory();
    const low = make('t', 0, base);
    const high = make('t', 1, { ...base, difficulty: 'high' });
    expect(low.estimatedTime).toBe(3);
    expect(low.points).toBe(2);
    expect(high.points).toBe(4);
    expect(low.type).toBe('aperta');
    expect(low.answer).toEqual({ type: 'string', value: '20' });
    expect(low.solution).toBe('La risposta corretta è: 20');
  });

  it('applica le differenze dichiarate dal file', () => {
    const make = createExerciseFactory({ estimatedTime: 2, points: [1, 2, 3], type: 'calcolo' });
    const ex = make('t', 0, { ...base, difficulty: 'mid' });
    expect(ex.estimatedTime).toBe(2);
    expect(ex.points).toBe(2);
    expect(ex.type).toBe('calcolo');
  });

  it('tempo e punti della singola chiamata vincono su quelli del file', () => {
    const make = createExerciseFactory({ estimatedTime: 3 });
    const ex = make('t', 0, { ...base, difficulty: 'high', estimatedTime: 2, points: [1, 2, 3] });
    expect(ex.estimatedTime).toBe(2);
    expect(ex.points).toBe(3);
  });

  it('con le opzioni diventa una scelta multipla', () => {
    const make = createExerciseFactory();
    const options = [{ id: 'a', label: '20', correct: true }, { id: 'b', label: '18', correct: false }];
    const ex = make('t', 0, { ...base, options });
    expect(ex.type).toBe('multipla');
    expect(ex.answer.type).toBe('multiple_choice');
    expect(ex.options).toBe(options);
  });

  it('senza opzioni non aggiunge il campo options', () => {
    const ex = createExerciseFactory()('t', 0, base);
    expect('options' in ex).toBe(false);
  });

  it('consuma un solo numero del seme, come le copie di prima', () => {
    // Le copie di prima chiamavano randomInt(1000, 9999) una volta: la sequenza deve restare quella
    setRandomSeed(7);
    const expectedSeed = randomInt(1000, 9999);
    const expectedNext = randomInt(0, 1000000);
    setRandomSeed(7);
    const ex = createExerciseFactory()('t', 0, base);
    expect(ex.metadata.seed).toBe(expectedSeed);
    expect(randomInt(0, 1000000)).toBe(expectedNext);
  });

  it('senza template: niente impronta d\'istanza, ma il contentHash c\'è', () => {
    const { metadata } = createExerciseFactory()('t', 0, base);
    expect(metadata.templateKey).toBeNull();
    expect(metadata.instanceFingerprint).toBeNull();
    expect(metadata.contentHash).toMatch(/^[0-9a-f]{64}$/);
  });

  it('un template senza key è un errore', () => {
    expect(() => createExerciseFactory()('t', 0, { ...base, template: { params: { a: 1 } } })).toThrow();
  });
});

describe('identità a tre livelli', () => {
  const make = createExerciseFactory();
  const template = { key: 'prova.addizione', family: 'calcolo', params: { a: 12, b: 8 } };

  it('stesso templateKey e stessi params → stessa impronta d\'istanza, anche con id diversi', () => {
    const first = make('t', 0, { ...base, template });
    const second = make('t', 5, { ...base, template: { ...template, params: { b: 8, a: 12 } } });
    expect(first.id).not.toBe(second.id);
    expect(first.metadata.instanceFingerprint).toBe(second.metadata.instanceFingerprint);
    expect(first.metadata.instanceFingerprint).toBe(instanceFingerprintOf('prova.addizione', { a: 12, b: 8 }));
  });

  it('correggere il testo cambia solo il contentHash', () => {
    const before = make('t', 0, { ...base, question: 'Quanto fa 12 + 8 ?', template });
    const after = make('t', 0, { ...base, template });
    expect(after.metadata.instanceFingerprint).toBe(before.metadata.instanceFingerprint);
    expect(after.metadata.contentHash).not.toBe(before.metadata.contentHash);
  });

  it('12 + 8 e 8 + 12 sono istanze diverse (nessuna equivalenza algebrica)', () => {
    const a = make('t', 0, { ...base, template });
    const b = make('t', 0, { ...base, template: { ...template, params: { a: 8, b: 12 } } });
    expect(a.metadata.instanceFingerprint).not.toBe(b.metadata.instanceFingerprint);
  });

  it('stessi params ma variante diversa → impronte diverse', () => {
    expect(instanceFingerprintOf('x.a', { n: 1 })).not.toBe(instanceFingerprintOf('x.b', { n: 1 }));
  });

  it('il contentHash non dipende dall\'ordine delle opzioni, ma dall\'HTML sì', () => {
    const options = [{ label: 'A', correct: true }, { label: 'B', correct: false }];
    const answer = { value: 'A' };
    expect(contentHashOf({ question: 'q', answer, options }))
      .toBe(contentHashOf({ question: 'q', answer, options: [...options].reverse() }));
    expect(contentHashOf({ question: '2<sup>3</sup>', answer }))
      .not.toBe(contentHashOf({ question: '23', answer }));
  });

  it('templateVersion vale 1 se non dichiarata', () => {
    expect(make('t', 0, { ...base, template }).metadata.templateVersion).toBe(1);
  });
});
