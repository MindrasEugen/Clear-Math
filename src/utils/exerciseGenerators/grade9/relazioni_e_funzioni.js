/**
 * Generatori di Esercizi per Grado 9 - Nucleo Relazioni e Funzioni (Equazioni e Disequazioni)
 * Basato sul programma ministeriale italiano (Scuola Secondaria di Secondo Grado)
 *
 * Argomenti coperti:
 * - Equazioni fratte
 * - Equazioni determinate, indeterminate, impossibili
 * - Disequazioni di primo grado
 * - Sistemi di disequazioni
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

// Formatta un termine additivo evitando notazioni scorrette come "+ -4"
function signedTerm(value) {
  return value < 0 ? `- ${Math.abs(value)}` : `+ ${value}`;
}

function denominatorTerm(a) {
  if (a === 0) return 'x';
  return a < 0 ? `x + ${Math.abs(a)}` : `x - ${a}`;
}

// ============================================================================
// GENERATORE: EQUAZIONI FRATTE
// ============================================================================

export function generateEquazioniFratteExercises(topicId, difficulty = DIFFICULTY.LOW, count = 10) {
  const exercises = [];

  for (let i = 0; i < count; i++) {
    let question, answer, hints;

    if (difficulty === DIFFICULTY.LOW) {
      const a = randomInt(-9, 9);
      const m = randomNonZero(-9, 9);
      let x = randomInt(-9, 9);
      while (x === a) x = randomInt(-9, 9);
      const k = m * (x - a);
      question = `Risolvi l'equazione fratta: ${k} / (${denominatorTerm(a)}) = ${m} (C.E.: x ≠ ${a})`;
      answer = `${x}`;
      hints = ['Moltiplica entrambi i membri per il denominatore, poi risolvi l\'equazione lineare risultante'];

    } else if (difficulty === DIFFICULTY.MID) {
      const a = randomInt(-9, 9);
      let x = randomInt(-9, 9);
      while (x === a) x = randomInt(-9, 9);
      let m = randomInt(-9, 9);
      while (m === 0 || m === 1) m = randomInt(-9, 9);
      const c = m * (x - a) - x;
      question = `Risolvi l'equazione fratta: (x ${signedTerm(c)}) / (${denominatorTerm(a)}) = ${m} (C.E.: x ≠ ${a})`;
      answer = `${x}`;
      hints = ['Moltiplica entrambi i membri per il denominatore ed espandi, poi isola x. Verifica che la soluzione rispetti la C.E.'];

    } else {
      const a = randomInt(-9, 9);
      const c = -a;
      let m = randomInt(-9, 9);
      while (m === 1) m = randomInt(-9, 9);
      question = `L'equazione fratta (x ${signedTerm(c)}) / (${denominatorTerm(a)}) = ${m}, con C.E. x ≠ ${a}, e determinata, indeterminata o impossibile?`;
      answer = 'impossibile';
      hints = [`Il numeratore coincide con il denominatore: l'equazione si riduce a 1 = ${m}, falsa per ogni x ≠ ${a}`];
    }

    exercises.push(makeExercise(topicId, i, { question, answer, difficulty, hints, type: 'calcolo', generator: 'generateEquazioniFratteExercises' }));
  }

  return exercises;
}

// ============================================================================
// GENERATORE: EQUAZIONI DETERMINATE, INDETERMINATE, IMPOSSIBILI
// ============================================================================

export function generateEquazioniClassificazioneExercises(topicId, difficulty = DIFFICULTY.LOW, count = 10) {
  const exercises = [];

  for (let i = 0; i < count; i++) {
    let question, answer, hints;

    if (difficulty === DIFFICULTY.LOW) {
      const x = randomInt(-10, 10);
      const p = randomInt(2, 6);
      const inner = randomInt(1, 9);
      let q = randomInt(2, 6);
      while (q === p) q = randomInt(2, 6);
      const d = (p - q) * x + p * inner;
      question = `Risolvi l'equazione: ${p}(x + ${inner}) = ${q}x ${signedTerm(d)}`;
      answer = `${x}`;
      hints = ['Espandi la parentesi, porta i termini con x al primo membro, poi risolvi'];

    } else if (difficulty === DIFFICULTY.MID) {
      const caseType = randomChoice(['determinata', 'indeterminata', 'impossibile']);
      const a = randomInt(2, 9);
      if (caseType === 'determinata') {
        let c = randomInt(2, 9);
        while (c === a) c = randomInt(2, 9);
        const x = randomInt(-10, 10);
        const b = randomInt(-15, 15);
        const d = (a - c) * x + b;
        question = `L'equazione ${a}x ${signedTerm(b)} = ${c}x ${signedTerm(d)} e determinata, indeterminata o impossibile?`;
        answer = 'determinata';
      } else if (caseType === 'indeterminata') {
        const b = randomInt(-15, 15);
        question = `L'equazione ${a}x ${signedTerm(b)} = ${a}x ${signedTerm(b)} e determinata, indeterminata o impossibile?`;
        answer = 'indeterminata';
      } else {
        const b = randomInt(-15, 15);
        let d = randomInt(-15, 15);
        while (d === b) d = randomInt(-15, 15);
        question = `L'equazione ${a}x ${signedTerm(b)} = ${a}x ${signedTerm(d)} e determinata, indeterminata o impossibile?`;
        answer = 'impossibile';
      }
      hints = ['Porta tutti i termini con x al primo membro: se il coefficiente di x si annulla, verifica se resta un\'uguaglianza vera (indeterminata) o falsa (impossibile)'];

    } else {
      const caseType = randomChoice(['determinata', 'indeterminata', 'impossibile']);
      const a1 = randomInt(1, 5);
      const a2 = randomInt(1, 5);
      const a = a1 + a2;
      if (caseType === 'determinata') {
        let c = randomInt(2, 9);
        while (c === a) c = randomInt(2, 9);
        const x = randomInt(-10, 10);
        const b = randomInt(-15, 15);
        const d = (a - c) * x + b;
        question = `L'equazione ${a1}x + ${a2}x ${signedTerm(b)} = ${c}x ${signedTerm(d)} e determinata, indeterminata o impossibile?`;
        answer = 'determinata';
      } else if (caseType === 'indeterminata') {
        const b = randomInt(-15, 15);
        question = `L'equazione ${a1}x + ${a2}x ${signedTerm(b)} = ${a}x ${signedTerm(b)} e determinata, indeterminata o impossibile?`;
        answer = 'indeterminata';
      } else {
        const b = randomInt(-15, 15);
        let d = randomInt(-15, 15);
        while (d === b) d = randomInt(-15, 15);
        question = `L'equazione ${a1}x + ${a2}x ${signedTerm(b)} = ${a}x ${signedTerm(d)} e determinata, indeterminata o impossibile?`;
        answer = 'impossibile';
      }
      hints = ['Somma prima i termini simili con x, poi confronta i coefficienti come in un\'equazione semplice'];
    }

    exercises.push(makeExercise(topicId, i, { question, answer, difficulty, hints, type: 'calcolo', generator: 'generateEquazioniClassificazioneExercises' }));
  }

  return exercises;
}

// ============================================================================
// GENERATORE: DISEQUAZIONI DI PRIMO GRADO
// ============================================================================

export function generateDisequazioniExercises(topicId, difficulty = DIFFICULTY.LOW, count = 10) {
  const exercises = [];
  const invertOp = { '>': '<', '<': '>', '≥': '≤', '≤': '≥' };

  for (let i = 0; i < count; i++) {
    let question, answer, hints;

    if (difficulty === DIFFICULTY.LOW) {
      const a = randomInt(2, 9);
      const x = randomInt(-10, 10);
      const b = a * x;
      const op = randomChoice(['>', '<', '≥', '≤']);
      question = `Risolvi la disequazione: ${a}x ${op} ${b}`;
      answer = `x ${op} ${x}`;
      hints = ['Dividi entrambi i membri per il coefficiente di x (positivo): il verso della disequazione non cambia'];

    } else if (difficulty === DIFFICULTY.MID) {
      const a = -randomInt(2, 9);
      const x = randomInt(-10, 10);
      const b = a * x;
      const op = randomChoice(['>', '<', '≥', '≤']);
      question = `Risolvi la disequazione: ${a}x ${op} ${b}`;
      answer = `x ${invertOp[op]} ${x}`;
      hints = ['Quando dividi (o moltiplichi) per un coefficiente negativo, il verso della disequazione si inverte'];

    } else {
      const a = randomInt(2, 9);
      let c = randomInt(1, 9);
      while (c === a) c = randomInt(1, 9);
      const x = randomInt(-10, 10);
      const b = randomInt(-15, 15);
      const d = (a - c) * x + b;
      const op = randomChoice(['>', '<']);
      const resultOp = (a - c) > 0 ? op : invertOp[op];
      question = `Risolvi la disequazione: ${a}x ${signedTerm(b)} ${op} ${c}x ${signedTerm(d)}`;
      answer = `x ${resultOp} ${x}`;
      hints = ['Porta tutti i termini con x al primo membro e i numeri al secondo, poi dividi per il coefficiente di x (inverti il verso se e negativo)'];
    }

    exercises.push(makeExercise(topicId, i, { question, answer, difficulty, hints, type: 'calcolo', generator: 'generateDisequazioniExercises' }));
  }

  return exercises;
}

// ============================================================================
// GENERATORE: SISTEMI DI DISEQUAZIONI
// ============================================================================

export function generateSistemiDisequazioniExercises(topicId, difficulty = DIFFICULTY.LOW, count = 10) {
  const exercises = [];

  for (let i = 0; i < count; i++) {
    let question, answer, hints;

    if (difficulty === DIFFICULTY.LOW) {
      const a = randomInt(-10, 5);
      const b = randomInt(a + 1, a + 15);
      question = `Risolvi il sistema: { x > ${a} ; x < ${b} }  Qual e l'insieme soluzione? (forma: a < x < b)`;
      answer = `${a} < x < ${b}`;
      hints = ['L\'insieme soluzione del sistema e l\'intersezione delle soluzioni delle singole disequazioni'];

    } else if (difficulty === DIFFICULTY.MID) {
      const b = randomInt(-10, 10);
      const a = randomInt(b, b + 15);
      question = `Risolvi il sistema: { x > ${a} ; x < ${b} }  Il sistema ammette soluzioni?`;
      answer = 'no';
      hints = ['Se il limite inferiore e maggiore o uguale al limite superiore, l\'intersezione e vuota: nessuna soluzione'];

    } else {
      const a1 = randomInt(2, 9);
      const x1 = randomInt(-10, 10);
      const b1 = a1 * x1;
      const a2 = randomInt(2, 9);
      const x2 = randomInt(x1 + 1, x1 + 15);
      const b2 = a2 * x2;
      question = `Risolvi il sistema: { ${a1}x > ${b1} ; ${a2}x < ${b2} }  Qual e l'insieme soluzione? (forma: a < x < b)`;
      answer = `${x1} < x < ${x2}`;
      hints = [`Risolvi separatamente le due disequazioni (x > ${x1} e x < ${x2}), poi intersecale`];
    }

    exercises.push(makeExercise(topicId, i, { question, answer, difficulty, hints, type: 'calcolo', generator: 'generateSistemiDisequazioniExercises' }));
  }

  return exercises;
}

// ============================================================================
// FUNZIONE DI ESPORTAZIONE PRINCIPALE
// ============================================================================

export function generateGrade9RelazioniEFunzioniExercises(topicId, difficulty = DIFFICULTY.LOW, count = 10) {
  const topicGenerators = {
    'grado9_relazioni_equazioni_fratte': generateEquazioniFratteExercises,
    'grado9_relazioni_equazioni_classificazione': generateEquazioniClassificazioneExercises,
    'grado9_relazioni_disequazioni': generateDisequazioniExercises,
    'grado9_relazioni_sistemi_disequazioni': generateSistemiDisequazioniExercises
  };

  const generator = topicGenerators[topicId];

  if (generator) {
    return generator(topicId, difficulty, count);
  }

  console.warn(`Nessun generatore trovato per l'argomento: ${topicId}`);
  return generateEquazioniFratteExercises(topicId, difficulty, count);
}
