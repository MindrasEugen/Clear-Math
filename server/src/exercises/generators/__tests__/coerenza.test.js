/**
 * Test globale di coerenza su TUTTI i generatori (Tappa 23, audit del 2026-12-17).
 *
 * Genera molti esercizi per ogni grado, argomento e difficoltà con un seme fisso
 * (quindi il risultato è sempre lo stesso) e controlla regole che valgono per tutti:
 * - scelte multiple: opzioni tutte diverse, una sola giusta, e la risposta attesa
 *   è proprio quella dell'opzione giusta (lo studente la scrive nel campo di testo);
 * - la risposta giusta non sta sempre nella stessa posizione (nel PDF si vedrebbe);
 * - a domanda uguale (con le stesse opzioni) corrisponde sempre la stessa risposta:
 *   se no la domanda non contiene i dati per rispondere;
 * - casi particolari: scomposizione completa (Grado 9), soluzioni in ordine (Grado 10).
 */
import { describe, it, expect, beforeAll, afterAll } from 'vitest';
import { generateExercises } from '../index.js';
import { getGradeTopics } from '../../../../../src/data/curriculum/index.js';
import { setRandomSeed, resetRandomSeed } from '../../random.js';
import { isAnswerCorrect } from '../../answerValidator.js';

const DIFFICULTIES = ['low', 'mid', 'high'];
// 20 lotti da 50 esercizi per combinazione: abbastanza per vedere i casi rari
const BATCHES = 20;
const PER_BATCH = 50;
// Sotto questo numero di scelte multiple la posizione della risposta non si giudica
const MIN_MC_FOR_POSITION = 30;

const normalize = (value) => String(value ?? '').replace(/\s+/g, ' ').trim().toLowerCase();

/** Massimo comun divisore */
function gcd(a, b) {
  return b === 0 ? Math.abs(a) : gcd(b, a % b);
}

/** Tutti gli esercizi generati, raggruppati per combinazione grado/argomento/difficoltà */
const combos = [];

beforeAll(() => {
  setRandomSeed(12345);
  for (let grade = 1; grade <= 13; grade++) {
    for (const topic of getGradeTopics(grade)) {
      for (const difficulty of DIFFICULTIES) {
        const exercises = [];
        for (let k = 0; k < BATCHES; k++) {
          exercises.push(...generateExercises(grade, topic.id, difficulty, PER_BATCH));
        }
        combos.push({ name: `${topic.id} ${difficulty}`, topicId: topic.id, difficulty, exercises });
      }
    }
  }
});

afterAll(() => {
  resetRandomSeed();
});

/** Raccoglie i primi esempi di un problema, per un messaggio di errore leggibile */
function collect(check) {
  const problems = [];
  for (const combo of combos) {
    for (const exercise of combo.exercises) {
      const problem = check(exercise, combo);
      if (problem) {
        problems.push(`${combo.name}: ${problem}`);
        break; // un esempio per combinazione basta
      }
    }
  }
  return problems;
}

const isMultipleChoice = (exercise) => Array.isArray(exercise.options) && exercise.options.length > 0;

describe('coerenza di tutti i generatori (seme fisso)', () => {
  it('genera esercizi per tutte le combinazioni', () => {
    expect(combos.length).toBeGreaterThan(500);
  });

  describe('scelte multiple', () => {
    it('le opzioni sono tutte diverse tra loro', () => {
      const problems = collect((exercise) => {
        if (!isMultipleChoice(exercise)) return null;
        const labels = exercise.options.map((option) => normalize(option.label));
        return new Set(labels).size === labels.length
          ? null
          : `"${exercise.question}" → [${labels.join(', ')}]`;
      });
      expect(problems).toEqual([]);
    });

    it('c\'è una e una sola opzione giusta', () => {
      const problems = collect((exercise) => {
        if (!isMultipleChoice(exercise)) return null;
        const correctCount = exercise.options.filter((option) => option.correct).length;
        return correctCount === 1 ? null : `"${exercise.question}" → ${correctCount} opzioni giuste`;
      });
      expect(problems).toEqual([]);
    });

    // L'etichetta può aggiungere un aiuto ("acuto (< 90°)"): basta che sia accettata
    // l'etichetta oppure l'id dell'opzione giusta, e nessuno dei due per le sbagliate.
    it('scrivere l\'opzione giusta è accettato, scrivere un\'opzione sbagliata no', () => {
      const problems = collect((exercise) => {
        if (!isMultipleChoice(exercise)) return null;
        for (const option of exercise.options) {
          const accepted = isAnswerCorrect(String(option.label), exercise)
            || isAnswerCorrect(String(option.id), exercise);
          if (accepted !== Boolean(option.correct)) {
            return `"${exercise.question}" → opzione "${option.label}" (giusta: ${Boolean(option.correct)}), atteso "${exercise.answer.value}"`;
          }
        }
        return null;
      });
      expect(problems).toEqual([]);
    });

    it('la risposta giusta non è sempre nella stessa posizione', () => {
      const problems = [];
      for (const combo of combos) {
        const positions = combo.exercises
          .filter(isMultipleChoice)
          .map((exercise) => exercise.options.findIndex((option) => option.correct));
        if (positions.length < MIN_MC_FOR_POSITION) continue;
        if (new Set(positions).size === 1) {
          problems.push(`${combo.name}: sempre in posizione ${positions[0] + 1}`);
        }
      }
      expect(problems).toEqual([]);
    });
  });

  it('a domanda uguale corrisponde sempre la stessa risposta attesa', () => {
    const problems = [];
    for (const combo of combos) {
      const seen = new Map();
      for (const exercise of combo.exercises) {
        const optionKey = isMultipleChoice(exercise)
          ? exercise.options.map((option) => normalize(option.label)).sort().join(',')
          : '';
        const key = `${normalize(exercise.question)}|${optionKey}`;
        const answer = normalize(exercise.answer?.value);
        if (!seen.has(key)) {
          seen.set(key, answer);
        } else if (seen.get(key) !== answer) {
          problems.push(`${combo.name}: "${exercise.question}" → "${seen.get(key)}" / "${answer}"`);
          break;
        }
      }
    }
    expect(problems).toEqual([]);
  });

  it('Grado 9, scomposizione con fattore comune: tra parentesi non restano fattori comuni', () => {
    const combo = combos.find((c) => c.topicId === 'grado9_numeri_scomposizione' && c.difficulty === 'low');
    expect(combo).toBeDefined();
    const problems = [];
    for (const exercise of combo.exercises) {
      const match = String(exercise.answer.value).match(/^(\d+)x\((\d+)x \+ (\d+)\)$/);
      if (!match) {
        problems.push(`forma inattesa: "${exercise.answer.value}"`);
      } else if (gcd(Number(match[2]), Number(match[3])) !== 1) {
        problems.push(`"${exercise.question}" → "${exercise.answer.value}"`);
      }
      if (problems.length >= 3) break;
    }
    expect(problems).toEqual([]);
  });

  it('Grado 10, equazioni biquadratiche: soluzioni in ordine crescente e senza ripetizioni', () => {
    const exercises = combos
      .filter((c) => c.topicId === 'grado10_relazioni_equazioni_biquadratiche')
      .flatMap((c) => c.exercises);
    expect(exercises.length).toBeGreaterThan(0);
    const problems = [];
    for (const exercise of exercises) {
      const roots = [...String(exercise.answer.value).matchAll(/±(\d+)/g)].map((m) => Number(m[1]));
      const sorted = [...new Set(roots)].sort((a, b) => a - b);
      if (roots.length === 0 || roots.join(',') !== sorted.join(',')) {
        problems.push(`"${exercise.question}" → "${exercise.answer.value}"`);
        if (problems.length >= 3) break;
      }
    }
    expect(problems).toEqual([]);
  });
});
