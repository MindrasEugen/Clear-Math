/**
 * Generatori di Esercizi per Grado 9 - Nucleo Numeri e Algebra
 * Basato sul programma ministeriale italiano (Scuola Secondaria di Secondo Grado)
 *
 * Argomenti coperti:
 * - Insiemi e logica
 * - Insiemi numerici N, Z, Q
 * - Prodotti notevoli
 * - Scomposizione di polinomi
 * - Frazioni algebriche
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

function gcd(a, b) {
  let x = Math.abs(a);
  let y = Math.abs(b);
  while (y !== 0) {
    [x, y] = [y, x % y];
  }
  return x;
}

function uniqueRandomSet(size, min, max) {
  const values = new Set();
  while (values.size < size) {
    values.add(randomInt(min, max));
  }
  return [...values].sort((a, b) => a - b);
}

function formatSet(values) {
  return `{${values.join(', ')}}`;
}

// ============================================================================
// GENERATORE: INSIEMI E LOGICA
// ============================================================================

export function generateInsiemiExercises(topicId, difficulty = DIFFICULTY.LOW, count = 10) {
  const exercises = [];

  for (let i = 0; i < count; i++) {
    let question, answer, hints;

    if (difficulty === DIFFICULTY.LOW) {
      const setA = uniqueRandomSet(randomInt(3, 5), 1, 15);
      const setB = uniqueRandomSet(randomInt(3, 5), 1, 15);
      const unione = [...new Set([...setA, ...setB])].sort((a, b) => a - b);
      question = `Dati A = ${formatSet(setA)} e B = ${formatSet(setB)}, calcola A ∪ B (elenca gli elementi in ordine crescente, senza ripetizioni)`;
      answer = formatSet(unione);
      hints = ['A ∪ B contiene tutti gli elementi che appartengono ad A, a B, o a entrambi'];

    } else if (difficulty === DIFFICULTY.MID) {
      const setA = uniqueRandomSet(randomInt(4, 6), 1, 15);
      const setB = uniqueRandomSet(randomInt(3, 5), 1, 15);
      const differenza = setA.filter((v) => !setB.includes(v));
      question = `Dati A = ${formatSet(setA)} e B = ${formatSet(setB)}, calcola A - B (gli elementi di A che non appartengono a B)`;
      answer = formatSet(differenza);
      hints = ['A - B contiene gli elementi di A che non sono anche elementi di B'];

    } else {
      const p = randomChoice([true, false]);
      const q = randomChoice([true, false]);
      const connettivo = randomChoice(['and', 'or', 'not_p', 'implica']);
      let label, risultato;
      if (connettivo === 'and') {
        label = 'p ∧ q (p e q)';
        risultato = p && q;
      } else if (connettivo === 'or') {
        label = 'p ∨ q (p o q)';
        risultato = p || q;
      } else if (connettivo === 'not_p') {
        label = '¬p (non p)';
        risultato = !p;
      } else {
        label = 'p → q (se p allora q)';
        risultato = !p || q;
      }
      question = `Sapendo che p e ${p ? 'vera' : 'falsa'} e q e ${q ? 'vera' : 'falsa'}, quanto vale ${label}?`;
      answer = risultato ? 'vera' : 'falsa';
      hints = ['Applica la tavola di verita del connettivo indicato'];
    }

    exercises.push(makeExercise(topicId, i, { question, answer, difficulty, hints, generator: 'generateInsiemiExercises' }));
  }

  return exercises;
}

// ============================================================================
// GENERATORE: INSIEMI NUMERICI N, Z, Q
// ============================================================================

export function generateInsiemiNumericiExercises(topicId, difficulty = DIFFICULTY.LOW, count = 10) {
  const exercises = [];

  for (let i = 0; i < count; i++) {
    let question, answer, hints;

    if (difficulty === DIFFICULTY.LOW) {
      const tipo = randomChoice(['naturale', 'intero_negativo', 'frazione']);
      let displayNum, risposta;
      if (tipo === 'naturale') {
        displayNum = randomInt(0, 50).toString();
        risposta = 'N';
      } else if (tipo === 'intero_negativo') {
        displayNum = (-randomInt(1, 50)).toString();
        risposta = 'Z';
      } else {
        const den = randomInt(2, 9);
        let num = randomInt(1, den * 3);
        while (num % den === 0) num = randomInt(1, den * 3);
        displayNum = `${num}/${den}`;
        risposta = 'Q';
      }
      question = `Qual e il piu piccolo insieme numerico (N, Z o Q) a cui appartiene ${displayNum}?`;
      answer = risposta;
      hints = ['N: naturali (0,1,2,...). Z: interi (anche negativi). Q: razionali (anche frazioni non intere)'];

    } else if (difficulty === DIFFICULTY.MID) {
      const den1 = randomInt(2, 9);
      const den2 = randomInt(2, 9);
      const num1 = randomInt(-9, 9);
      const num2 = randomInt(-9, 9);
      const val1 = num1 / den1;
      const val2 = num2 / den2;
      let risposta;
      if (val1 > val2) risposta = '>';
      else if (val1 < val2) risposta = '<';
      else risposta = '=';
      question = `Confronta: ${num1}/${den1} ___ ${num2}/${den2} (usa >, < oppure =)`;
      answer = risposta;
      hints = ['Riduci le frazioni allo stesso denominatore (o confronta il prodotto in croce) per confrontarle'];

    } else {
      const den = randomChoice([4, 6, 8, 10]);
      const num1 = randomInt(1, den - 2);
      const num2 = randomInt(num1 + 1, den - 1);
      question = `Trova un numero razionale compreso tra ${num1}/${den} e ${num2}/${den} (suggerimento: calcola la media dei due numeri)`;
      answer = `${num1 + num2}/${2 * den}`;
      hints = ['Tra due razionali qualsiasi esiste sempre un altro razionale (proprieta di densita di Q): la loro media e un esempio'];
    }

    exercises.push(makeExercise(topicId, i, { question, answer, difficulty, hints, generator: 'generateInsiemiNumericiExercises' }));
  }

  return exercises;
}

// ============================================================================
// GENERATORE: PRODOTTI NOTEVOLI
// ============================================================================

export function generateProdottiNotevoliExercises(topicId, difficulty = DIFFICULTY.LOW, count = 10) {
  const exercises = [];

  for (let i = 0; i < count; i++) {
    let question, answer, hints;

    if (difficulty === DIFFICULTY.LOW) {
      const a = randomInt(2, 9);
      const b = randomInt(2, 9);
      const sign = randomChoice(['+', '-']);
      if (sign === '+') {
        question = `Sviluppa il quadrato di binomio: (${a}x + ${b})² = ___ (forma: ax² + bx + c)`;
        answer = `${a * a}x² + ${2 * a * b}x + ${b * b}`;
      } else {
        question = `Sviluppa il quadrato di binomio: (${a}x - ${b})² = ___ (forma: ax² - bx + c)`;
        answer = `${a * a}x² - ${2 * a * b}x + ${b * b}`;
      }
      hints = ['(a ± b)² = a² ± 2ab + b²'];

    } else if (difficulty === DIFFICULTY.MID) {
      const a = randomInt(2, 9);
      const b = randomInt(2, 9);
      question = `Sviluppa: (${a}x + ${b})(${a}x - ${b}) = ___ (forma: ax² - b)`;
      answer = `${a * a}x² - ${b * b}`;
      hints = ['(a + b)(a - b) = a² - b² (differenza di quadrati)'];

    } else {
      const a = randomInt(1, 5);
      const b = randomInt(1, 5);
      const sign = randomChoice(['+', '-']);
      if (sign === '+') {
        question = `Sviluppa il cubo di binomio: (${a}x + ${b})³ = ___ (forma: ax³ + bx² + cx + d)`;
        answer = `${a ** 3}x³ + ${3 * a * a * b}x² + ${3 * a * b * b}x + ${b ** 3}`;
      } else {
        question = `Sviluppa il cubo di binomio: (${a}x - ${b})³ = ___ (forma: ax³ - bx² + cx - d)`;
        answer = `${a ** 3}x³ - ${3 * a * a * b}x² + ${3 * a * b * b}x - ${b ** 3}`;
      }
      hints = ['(a ± b)³ = a³ ± 3a²b + 3ab² ± b³'];
    }

    exercises.push(makeExercise(topicId, i, { question, answer, difficulty, hints, type: 'calcolo', generator: 'generateProdottiNotevoliExercises' }));
  }

  return exercises;
}

// ============================================================================
// GENERATORE: SCOMPOSIZIONE DI POLINOMI
// ============================================================================

export function generateScomposizioneExercises(topicId, difficulty = DIFFICULTY.LOW, count = 10) {
  const exercises = [];

  for (let i = 0; i < count; i++) {
    let question, answer, hints;

    if (difficulty === DIFFICULTY.LOW) {
      const fattoreComune = randomInt(2, 9);
      const t1 = randomInt(2, 9);
      const coprimi = [];
      for (let candidato = 2; candidato <= 9; candidato++) {
        let a = t1;
        let b = candidato;
        while (b !== 0) {
          const resto = a % b;
          a = b;
          b = resto;
        }
        if (a === 1) coprimi.push(candidato);
      }
      const t2 = randomChoice(coprimi);
      question = `Scomponi raccogliendo il fattore comune: ${fattoreComune * t1}x² + ${fattoreComune * t2}x = ___`;
      answer = `${fattoreComune}x(${t1}x + ${t2})`;
      hints = ['Cerca il fattore comune a tutti i termini (numerico e letterale) e raccoglilo'];

    } else if (difficulty === DIFFICULTY.MID) {
      const a = randomInt(1, 9);
      const b = randomInt(a, 9);
      question = `Scomponi il trinomio notevole: x² + ${a + b}x + ${a * b} = ___ (forma: (x + p)(x + q))`;
      answer = `(x + ${a})(x + ${b})`;
      hints = ['Cerca due numeri la cui somma e il coefficiente di x e il cui prodotto e il termine noto'];

    } else {
      const r = randomInt(2, 9);
      question = `Scomponi la differenza di cubi: x³ - ${r ** 3} = ___ (forma: (x - r)(x² + rx + r²))`;
      answer = `(x - ${r})(x² + ${r}x + ${r * r})`;
      hints = ['x³ - r³ = (x - r)(x² + rx + r²)'];
    }

    exercises.push(makeExercise(topicId, i, { question, answer, difficulty, hints, type: 'calcolo', generator: 'generateScomposizioneExercises' }));
  }

  return exercises;
}

// ============================================================================
// GENERATORE: FRAZIONI ALGEBRICHE
// ============================================================================

function denominatorTerm(a) {
  if (a === 0) return 'x';
  return a < 0 ? `x + ${Math.abs(a)}` : `x - ${a}`;
}

export function generateFrazioniAlgebricheExercises(topicId, difficulty = DIFFICULTY.LOW, count = 10) {
  const exercises = [];

  for (let i = 0; i < count; i++) {
    let question, answer, hints;

    if (difficulty === DIFFICULTY.LOW) {
      const a = randomNonZero(-9, 9);
      question = `Determina la condizione di esistenza (C.E.) della frazione algebrica: 1 / (${denominatorTerm(a)})`;
      answer = `x ≠ ${a}`;
      hints = ['Il denominatore di una frazione algebrica deve essere diverso da zero'];

    } else if (difficulty === DIFFICULTY.MID) {
      const a = randomNonZero(-9, 9);
      let b = randomNonZero(-9, 9);
      while (b === a) b = randomNonZero(-9, 9);
      question = `Determina la C.E. della frazione algebrica: 1 / ((${denominatorTerm(a)})(${denominatorTerm(b)}))`;
      answer = `x ≠ ${a} e x ≠ ${b}`;
      hints = ['Ciascun fattore del denominatore deve essere diverso da zero'];

    } else {
      const k = randomInt(2, 6);
      const numCoeffReduced = randomInt(1, 9);
      let denCoeffReduced = randomInt(1, 9);
      while (gcd(numCoeffReduced, denCoeffReduced) !== 1) denCoeffReduced = randomInt(1, 9);
      const numExp = randomInt(2, 4);
      const denExp = randomInt(1, numExp - 1);
      const numCoeff = k * numCoeffReduced;
      const denCoeff = k * denCoeffReduced;
      question = `Semplifica la frazione algebrica: (${numCoeff}x^${numExp}) / (${denCoeff}x^${denExp}) = ___ (forma ridotta ai minimi termini: coefficiente x^esponente, con denominatore se diverso da 1)`;
      answer = denCoeffReduced === 1
        ? `${numCoeffReduced}x^${numExp - denExp}`
        : `${numCoeffReduced}x^${numExp - denExp}/${denCoeffReduced}`;
      hints = [`Dividi numeratore e denominatore per il loro fattore comune ${k} e semplifica la parte letterale`];
    }

    exercises.push(makeExercise(topicId, i, { question, answer, difficulty, hints, type: 'calcolo', generator: 'generateFrazioniAlgebricheExercises' }));
  }

  return exercises;
}

// ============================================================================
// FUNZIONE DI ESPORTAZIONE PRINCIPALE
// ============================================================================

export function generateGrade9NumeriExercises(topicId, difficulty = DIFFICULTY.LOW, count = 10) {
  const topicGenerators = {
    'grado9_numeri_insiemi': generateInsiemiExercises,
    'grado9_numeri_insiemi_numerici': generateInsiemiNumericiExercises,
    'grado9_numeri_prodotti_notevoli': generateProdottiNotevoliExercises,
    'grado9_numeri_scomposizione': generateScomposizioneExercises,
    'grado9_numeri_frazioni_algebriche': generateFrazioniAlgebricheExercises
  };

  const generator = topicGenerators[topicId];

  if (generator) {
    return generator(topicId, difficulty, count);
  }

  console.warn(`Nessun generatore trovato per l'argomento: ${topicId}`);
  return generateInsiemiExercises(topicId, difficulty, count);
}
