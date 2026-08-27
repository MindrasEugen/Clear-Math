/**
 * Generatori di Esercizi per Grado 8 - Nucleo Numeri
 * Basato sul programma ministeriale italiano (Scuola Secondaria di Primo Grado)
 *
 * Argomenti coperti:
 * - Numeri relativi
 * - Potenze con esponente relativo
 * - Monomi
 * - Polinomi e prodotti notevoli
 */

import { randomInt, randomChoice } from '../../random.js';
import { DIFFICULTY } from '../../../data/constants.js';

function makeExercise(topicId, i, { question, answer, difficulty, hints, type = 'aperta', generator }) {
  return {
    id: `exercise_${topicId}_${i}_${Date.now()}`,
    topicId: topicId,
    type: type,
    question: question,
    answer: { type: 'string', value: answer },
    difficulty: difficulty,
    points: difficulty === DIFFICULTY.LOW ? 2 : difficulty === DIFFICULTY.MID ? 3 : 4,
    estimatedTime: 3,
    hints: hints || [],
    solution: `La risposta corretta e: ${answer}`,
    metadata: {
      author: 'ClearMath Generator',
      createdAt: new Date().toISOString(),
      version: '1.0',
      generator: generator,
      seed: randomInt(1000, 9999)
    }
  };
}

function randomNonZero(min, max) {
  let n = randomInt(min, max);
  while (n === 0) n = randomInt(min, max);
  return n;
}

// ============================================================================
// GENERATORE: NUMERI RELATIVI
// ============================================================================

export function generateNumeriRelativiExercises(topicId, difficulty = DIFFICULTY.LOW, count = 10) {
  const exercises = [];

  for (let i = 0; i < count; i++) {
    let question, answer, hints;

    if (difficulty === DIFFICULTY.LOW) {
      const a = randomInt(-20, 20);
      const b = randomInt(-20, 20);
      const op = randomChoice(['+', '-']);
      question = `Calcola: (${a}) ${op} (${b}) = ___`;
      answer = op === '+' ? (a + b).toString() : (a - b).toString();
      hints = ['Applica le regole dei segni per addizione e sottrazione di numeri relativi'];

    } else if (difficulty === DIFFICULTY.MID) {
      const op = randomChoice(['×', '÷']);
      if (op === '×') {
        const a = randomNonZero(-12, 12);
        const b = randomNonZero(-9, 9);
        question = `Calcola: (${a}) × (${b}) = ___`;
        answer = (a * b).toString();
      } else {
        const b = randomNonZero(-9, 9);
        const k = randomNonZero(-9, 9);
        const a = b * k;
        question = `Calcola: (${a}) ÷ (${b}) = ___`;
        answer = k.toString();
      }
      hints = ['Il prodotto/quoziente di due numeri con lo stesso segno e positivo, con segni discordi e negativo'];

    } else {
      const a = randomNonZero(-10, 10);
      const b = randomNonZero(-10, 10);
      const c = randomNonZero(-9, 9);
      question = `Calcola: (${a}) + (${b}) × (${c}) = ___`;
      answer = (a + b * c).toString();
      hints = ['Rispetta le precedenze: prima la moltiplicazione, poi l\'addizione, applicando le regole dei segni'];
    }

    exercises.push(makeExercise(topicId, i, { question, answer, difficulty, hints, type: 'calcolo', generator: 'generateNumeriRelativiExercises' }));
  }

  return exercises;
}

// ============================================================================
// GENERATORE: POTENZE CON ESPONENTE RELATIVO
// ============================================================================

export function generatePotenzeRelativeExercises(topicId, difficulty = DIFFICULTY.LOW, count = 10) {
  const exercises = [];

  for (let i = 0; i < count; i++) {
    let question, answer, hints;

    if (difficulty === DIFFICULTY.LOW) {
      const base = randomNonZero(-6, 6);
      const esp = randomInt(2, 3);
      question = `Calcola: (${base})^${esp} = ___`;
      answer = Math.pow(base, esp).toString();
      hints = ['Se la base e negativa e l\'esponente e pari il risultato e positivo, se l\'esponente e dispari il risultato e negativo'];

    } else if (difficulty === DIFFICULTY.MID) {
      const useZero = randomChoice([true, false]);
      if (useZero) {
        const base = randomNonZero(-10, 10);
        question = `Calcola: (${base})^0 = ___`;
        answer = '1';
        hints = ['Qualsiasi numero diverso da zero elevato a 0 e uguale a 1'];
      } else {
        const base = randomChoice([2, 3, 4, 5, -2, -3, -4, -5]);
        const esp = randomInt(1, 3);
        const denom = Math.pow(base, esp);
        question = `Calcola: (${base})^(-${esp}) = ___ (esprimi come frazione)`;
        answer = denom < 0 ? `-1/${Math.abs(denom)}` : `1/${denom}`;
        hints = ['a^(-n) = 1/a^n'];
      }

    } else {
      const base = randomChoice([2, 3, 4, 5]);
      const m = randomInt(-3, 4);
      const n = randomInt(-3, 4);
      const useProdotto = randomChoice([true, false]);
      if (useProdotto) {
        question = `Applica la proprieta delle potenze: ${base}^${m} × ${base}^${n} = ${base}^___`;
        answer = (m + n).toString();
      } else {
        question = `Applica la proprieta delle potenze: ${base}^${m} ÷ ${base}^${n} = ${base}^___`;
        answer = (m - n).toString();
      }
      hints = ['Nel prodotto di potenze con la stessa base si sommano gli esponenti, nel quoziente si sottraggono, anche se sono negativi'];
    }

    exercises.push(makeExercise(topicId, i, { question, answer, difficulty, hints, type: 'calcolo', generator: 'generatePotenzeRelativeExercises' }));
  }

  return exercises;
}

// ============================================================================
// GENERATORE: MONOMI
// ============================================================================

export function generateMonomiExercises(topicId, difficulty = DIFFICULTY.LOW, count = 10) {
  const exercises = [];

  for (let i = 0; i < count; i++) {
    let question, answer, hints;

    if (difficulty === DIFFICULTY.LOW) {
      const coeff = randomInt(2, 9);
      const expX = randomInt(1, 4);
      const expY = randomInt(0, 3);
      const monomioStr = `${coeff}x^${expX}` + (expY > 0 ? `y^${expY}` : '');
      question = `Qual e il grado del monomio ${monomioStr}?`;
      answer = `${expX + expY}`;
      hints = ['Il grado di un monomio e la somma degli esponenti delle variabili'];

    } else if (difficulty === DIFFICULTY.MID) {
      const c1 = randomInt(2, 9);
      const c2 = randomInt(2, 9);
      const e1x = randomInt(1, 3);
      const e2x = randomInt(1, 3);
      question = `Calcola il prodotto: (${c1}x^${e1x}) × (${c2}x^${e2x}) = ___ (forma: coefficiente x^esponente)`;
      answer = `${c1 * c2}x^${e1x + e2x}`;
      hints = ['Moltiplica i coefficienti e somma gli esponenti della stessa variabile'];

    } else {
      const useQuoziente = randomChoice([true, false]);
      if (useQuoziente) {
        const c2 = randomInt(2, 6);
        const k = randomInt(2, 6);
        const c1 = c2 * k;
        const e2 = randomInt(1, 3);
        const e1 = e2 + randomInt(1, 3);
        question = `Calcola il quoziente: (${c1}x^${e1}) ÷ (${c2}x^${e2}) = ___ (forma: coefficiente x^esponente)`;
        answer = `${k}x^${e1 - e2}`;
        hints = ['Dividi i coefficienti e sottrai gli esponenti della stessa variabile'];
      } else {
        const c = randomInt(2, 5);
        const e = randomInt(1, 3);
        const p = randomInt(2, 3);
        question = `Calcola la potenza: (${c}x^${e})^${p} = ___ (forma: coefficiente x^esponente)`;
        answer = `${Math.pow(c, p)}x^${e * p}`;
        hints = ['Eleva a potenza sia il coefficiente sia l\'esponente della variabile (moltiplicandolo per l\'esponente esterno)'];
      }
    }

    exercises.push(makeExercise(topicId, i, { question, answer, difficulty, hints, type: 'calcolo', generator: 'generateMonomiExercises' }));
  }

  return exercises;
}

// ============================================================================
// GENERATORE: POLINOMI E PRODOTTI NOTEVOLI
// ============================================================================

export function generatePolinomiExercises(topicId, difficulty = DIFFICULTY.LOW, count = 10) {
  const exercises = [];

  for (let i = 0; i < count; i++) {
    let question, answer, hints;

    if (difficulty === DIFFICULTY.LOW) {
      const a1 = randomInt(2, 9);
      const b1 = randomInt(2, 9);
      const a2 = randomInt(2, 9);
      const b2 = randomInt(2, 9);
      question = `Calcola la somma: (${a1}x + ${b1}) + (${a2}x + ${b2}) = ___ (forma: ax + b)`;
      answer = `${a1 + a2}x + ${b1 + b2}`;
      hints = ['Somma i coefficienti dei termini simili (stessa parte letterale)'];

    } else if (difficulty === DIFFICULTY.MID) {
      const m = randomInt(2, 9);
      const a = randomInt(2, 9);
      const b = randomInt(2, 9);
      question = `Calcola il prodotto: ${m}x × (${a}x + ${b}) = ___ (forma: ax² + bx)`;
      answer = `${m * a}x² + ${m * b}x`;
      hints = ['Applica la proprieta distributiva: moltiplica il monomio per ciascun termine del polinomio'];

    } else {
      const a = randomInt(2, 9);
      const b = randomInt(1, 9);
      const useQuadrato = randomChoice([true, false]);
      if (useQuadrato) {
        question = `Sviluppa il quadrato di binomio: (${a}x + ${b})² = ___ (forma: ax² + bx + c)`;
        answer = `${a * a}x² + ${2 * a * b}x + ${b * b}`;
        hints = ['(a+b)² = a² + 2ab + b²'];
      } else {
        question = `Sviluppa il prodotto: (${a}x + ${b})(${a}x - ${b}) = ___ (forma: ax² - b)`;
        answer = `${a * a}x² - ${b * b}`;
        hints = ['(a+b)(a-b) = a² - b² (differenza di quadrati)'];
      }
    }

    exercises.push(makeExercise(topicId, i, { question, answer, difficulty, hints, type: 'calcolo', generator: 'generatePolinomiExercises' }));
  }

  return exercises;
}

// ============================================================================
// FUNZIONE DI ESPORTAZIONE PRINCIPALE
// ============================================================================

export function generateGrade8NumeriExercises(topicId, difficulty = DIFFICULTY.LOW, count = 10) {
  const topicGenerators = {
    'grado8_numeri_relativi': generateNumeriRelativiExercises,
    'grado8_numeri_potenze_relative': generatePotenzeRelativeExercises,
    'grado8_numeri_monomi': generateMonomiExercises,
    'grado8_numeri_polinomi': generatePolinomiExercises
  };

  const generator = topicGenerators[topicId];

  if (generator) {
    return generator(topicId, difficulty, count);
  }

  console.warn(`Nessun generatore trovato per l'argomento: ${topicId}`);
  return generateNumeriRelativiExercises(topicId, difficulty, count);
}
