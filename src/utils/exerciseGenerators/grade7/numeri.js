/**
 * Generatori di Esercizi per Grado 7 - Nucleo Numeri
 * Basato sul programma ministeriale italiano (Scuola Secondaria di Primo Grado)
 *
 * Argomenti coperti:
 * - Frazioni generatrici di decimali finiti e periodici
 * - Radice quadrata e radicali
 * - Rapporti e proporzioni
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

// ============================================================================
// GENERATORE: FRAZIONI GENERATRICI
// ============================================================================

export function generateDecimaliFrazioniExercises(topicId, difficulty = DIFFICULTY.LOW, count = 10) {
  const exercises = [];

  for (let i = 0; i < count; i++) {
    let question, answer, hints;

    if (difficulty === DIFFICULTY.LOW) {
      const k = randomChoice([1, 2]);
      const den = Math.pow(10, k);
      const num = randomInt(1, den - 1);
      const decimalStr = '0.' + num.toString().padStart(k, '0');
      question = `Scrivi la frazione generatrice del numero decimale finito ${decimalStr} (forma numeratore/denominatore)`;
      answer = `${num}/${den}`;
      hints = ['Il denominatore e una potenza di 10 con tante cifre quante sono le cifre decimali'];

    } else if (difficulty === DIFFICULTY.MID) {
      const period = randomChoice([1, 2]);
      const den = period === 1 ? 9 : 99;
      const num = randomInt(1, den - 1);
      const digits = num.toString().padStart(period, '0');
      question = `Un numero decimale ha periodo puro "${digits}" (si scrive 0,${digits}${digits}${digits}...). Applicando la regola del periodo puro (periodo al numeratore, tanti 9 quante cifre ha il periodo al denominatore), qual e la frazione generatrice?`;
      answer = `${num}/${den}`;
      hints = [`Il denominatore ha ${period} nove: ${den}`];

    } else {
      const anti = randomInt(1, 9);
      const per = randomInt(1, 9);
      const wholeNumber = anti * 10 + per;
      const den = 90;
      const numerator = wholeNumber - anti;
      question = `Il numero decimale 0,${anti}(${per}) ha antiperiodo ${anti} e periodo ${per} (si scrive 0,${anti}${per}${per}${per}...). Qual e la sua frazione generatrice (numeratore/denominatore, non semplificata)?`;
      answer = `${numerator}/${den}`;
      hints = ['Numeratore: numero intero fino al periodo meno il numero intero fino all\'antiperiodo. Denominatore: tanti 9 quante cifre ha il periodo, seguiti da tanti 0 quante cifre ha l\'antiperiodo'];
    }

    exercises.push(makeExercise(topicId, i, { question, answer, difficulty, hints, generator: 'generateDecimaliFrazioniExercises' }));
  }

  return exercises;
}

// ============================================================================
// GENERATORE: RADICE QUADRATA E RADICALI
// ============================================================================

export function generateRadiciExercises(topicId, difficulty = DIFFICULTY.LOW, count = 10) {
  const exercises = [];

  for (let i = 0; i < count; i++) {
    let question, answer, hints;

    if (difficulty === DIFFICULTY.LOW) {
      const base = randomInt(2, 20);
      const square = base * base;
      question = `Calcola: √${square} = ___`;
      answer = `${base}`;
      hints = ['Cerca il numero che moltiplicato per se stesso da il radicando'];

    } else if (difficulty === DIFFICULTY.MID) {
      let n = randomInt(2, 99);
      while (Number.isInteger(Math.sqrt(n))) n = randomInt(2, 99);
      const lower = Math.floor(Math.sqrt(n));
      const upper = lower + 1;
      question = `Tra quali due numeri interi consecutivi e compresa √${n}?`;
      answer = `${lower} e ${upper}`;
      hints = [`Cerca i due quadrati perfetti piu vicini a ${n}`];

    } else {
      const a = randomInt(2, 8);
      const b = randomChoice([2, 3, 5, 6, 7, 10, 11]);
      const radicand = a * a * b;
      question = `Semplifica il radicale portando fuori i fattori possibili: √${radicand} = ___ √___ (forma: coefficiente √ radicando)`;
      answer = `${a}√${b}`;
      hints = [`Scomponi ${radicand} cercando il piu grande fattore quadrato perfetto`];
    }

    exercises.push(makeExercise(topicId, i, { question, answer, difficulty, hints, type: 'calcolo', generator: 'generateRadiciExercises' }));
  }

  return exercises;
}

// ============================================================================
// GENERATORE: RAPPORTI E PROPORZIONI
// ============================================================================

export function generateProporzioniExercises(topicId, difficulty = DIFFICULTY.LOW, count = 10) {
  const exercises = [];

  for (let i = 0; i < count; i++) {
    let question, answer, hints;

    if (difficulty === DIFFICULTY.LOW) {
      const a = randomInt(2, 10);
      const b = randomInt(2, 10);
      const k = randomInt(2, 6);
      const c = a * k;
      const d = b * k;
      question = `Risolvi la proporzione: ${a} : ${b} = ${c} : x`;
      answer = `${d}`;
      hints = ['In una proporzione, prodotto dei medi = prodotto degli estremi: a×x = b×c, quindi x = (b×c)/a'];

    } else if (difficulty === DIFFICULTY.MID) {
      const a = randomInt(2, 10);
      const b = randomInt(2, 10);
      const k = randomInt(2, 5);
      const c = a * k;
      const d = b * k;
      question = `Data la proporzione ${a}:${b} = ${c}:${d}, applica la proprieta del comporre. Qual e il nuovo primo termine (a+b)?`;
      answer = `${a + b}`;
      hints = ['La proprieta del comporre trasforma a:b=c:d in (a+b):b = (c+d):d'];

    } else {
      const a = randomInt(2, 10);
      const m = randomInt(2, 6);
      const b = a * m;
      const x = a * m * m;
      question = `Calcola il terzo proporzionale dopo ${a} e ${b} (cioe trova x tale che ${a}:${b} = ${b}:x)`;
      answer = `${x}`;
      hints = ['Nel terzo proporzionale il prodotto dei medi e uguale al prodotto degli estremi: b×b = a×x, quindi x = b²/a'];
    }

    exercises.push(makeExercise(topicId, i, { question, answer, difficulty, hints, type: 'calcolo', generator: 'generateProporzioniExercises' }));
  }

  return exercises;
}

// ============================================================================
// FUNZIONE DI ESPORTAZIONE PRINCIPALE
// ============================================================================

export function generateGrade7NumeriExercises(topicId, difficulty = DIFFICULTY.LOW, count = 10) {
  const topicGenerators = {
    'grado7_numeri_decimali_frazioni': generateDecimaliFrazioniExercises,
    'grado7_numeri_radici': generateRadiciExercises,
    'grado7_numeri_proporzioni': generateProporzioniExercises
  };

  const generator = topicGenerators[topicId];

  if (generator) {
    return generator(topicId, difficulty, count);
  }

  console.warn(`Nessun generatore trovato per l'argomento: ${topicId}`);
  return generateDecimaliFrazioniExercises(topicId, difficulty, count);
}
