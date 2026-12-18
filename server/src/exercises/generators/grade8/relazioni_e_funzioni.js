/**
 * Generatori di Esercizi per Grado 8 - Nucleo Relazioni e Funzioni
 * Basato sul programma ministeriale italiano (Scuola Secondaria di Primo Grado)
 *
 * Argomenti coperti:
 * - Principi di equivalenza ed equazioni di primo grado
 * - Problemi con le equazioni
 * - Geometria analitica (distanza, punto medio, retta y = mx + q)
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

// Terne (Δx, Δy, distanza) usate per generare distanze esatte nel piano cartesiano
const PYTHAGOREAN_TRIPLES = [[3, 4, 5], [6, 8, 10], [5, 12, 13], [8, 15, 17], [9, 12, 15]];

// ============================================================================
// GENERATORE: PRINCIPI DI EQUIVALENZA ED EQUAZIONI
// ============================================================================

export function generateEquazioniPrincipiExercises(topicId, difficulty = DIFFICULTY.LOW, count = 10) {
  const exercises = [];

  for (let i = 0; i < count; i++) {
    let question, answer, hints;

    if (difficulty === DIFFICULTY.LOW) {
      const a = randomInt(2, 20);
      const x = randomInt(-15, 15);
      const b = x + a;
      question = `Risolvi l'equazione: x + ${a} = ${b}`;
      answer = `${x}`;
      hints = ['Applica il primo principio di equivalenza: sottrai la stessa quantita da entrambi i membri'];

    } else if (difficulty === DIFFICULTY.MID) {
      const a = randomNonZero(-9, 9);
      const x = randomInt(-10, 10);
      const b = a * x;
      question = `Risolvi l'equazione: ${a}x = ${b}`;
      answer = `${x}`;
      hints = ['Applica il secondo principio di equivalenza: dividi entrambi i membri per il coefficiente di x'];

    } else {
      const a = randomInt(2, 9);
      const c = randomInt(1, a - 1);
      const x = randomInt(-10, 10);
      const b = randomInt(-15, 15);
      const d = (a - c) * x + b;
      question = `Risolvi l'equazione: ${a}x ${signedTerm(b)} = ${c}x ${signedTerm(d)}`;
      answer = `${x}`;
      hints = ['Porta tutti i termini con x al primo membro e i numeri al secondo, poi dividi per il coefficiente di x'];
    }

    exercises.push(makeExercise(topicId, i, { question, answer, difficulty, hints, type: 'calcolo', generator: 'generateEquazioniPrincipiExercises' }));
  }

  return exercises;
}

// ============================================================================
// GENERATORE: PROBLEMI CON LE EQUAZIONI
// ============================================================================

export function generateEquazioniProblemiExercises(topicId, difficulty = DIFFICULTY.LOW, count = 10) {
  const exercises = [];

  for (let i = 0; i < count; i++) {
    let question, answer, hints;

    if (difficulty === DIFFICULTY.LOW) {
      const etaOra = randomInt(10, 15);
      const anni = randomInt(3, 10);
      const etaFutura = etaOra + anni;
      question = `Tra ${anni} anni Marco avra ${etaFutura} anni. Quanti anni ha oggi? (imposta l'equazione x + ${anni} = ${etaFutura})`;
      answer = `${etaOra}`;
      hints = ['Sottrai il numero di anni dall\'eta futura'];

    } else if (difficulty === DIFFICULTY.MID) {
      const prezzoUnitario = randomInt(2, 15);
      const quantita = randomInt(2, 10);
      const totale = prezzoUnitario * quantita;
      question = `${quantita} matite costano in totale ${totale} euro. Quanto costa una matita? (imposta l'equazione ${quantita}x = ${totale})`;
      answer = `${prezzoUnitario}`;
      hints = ['Dividi il totale per il numero di matite'];

    } else {
      const larghezza = randomInt(3, 15);
      const differenza = randomInt(2, 10);
      const perimetro = 2 * ((larghezza + differenza) + larghezza);
      question = `Un rettangolo ha la lunghezza maggiore della larghezza di ${differenza} cm. Il perimetro e ${perimetro} cm. Quanto misura la larghezza? (imposta l'equazione 2(x + ${differenza}) + 2x = ${perimetro})`;
      answer = `${larghezza}`;
      hints = [`Sviluppa l'equazione: 4x + ${2 * differenza} = ${perimetro}, poi risolvi`];
    }

    exercises.push(makeExercise(topicId, i, { question, answer, difficulty, hints, generator: 'generateEquazioniProblemiExercises' }));
  }

  return exercises;
}

// ============================================================================
// GENERATORE: GEOMETRIA ANALITICA
// ============================================================================

export function generateGeometriaAnaliticaExercises(topicId, difficulty = DIFFICULTY.LOW, count = 10) {
  const exercises = [];

  for (let i = 0; i < count; i++) {
    let question, answer, hints;

    if (difficulty === DIFFICULTY.LOW) {
      const m = randomNonZero(-5, 5);
      const q = randomInt(-10, 10);
      const x = randomInt(-10, 10);
      question = `Data la retta y = ${m}x ${signedTerm(q)}, calcola y quando x = ${x}`;
      answer = `${m * x + q}`;
      hints = ['Sostituisci il valore di x nell\'equazione della retta'];

    } else if (difficulty === DIFFICULTY.MID) {
      const [dx, dy, dist] = randomChoice(PYTHAGOREAN_TRIPLES);
      const x1 = randomInt(-10, 10);
      const y1 = randomInt(-10, 10);
      const x2 = x1 + dx;
      const y2 = y1 + dy;
      question = `Calcola la distanza tra i punti A(${x1}, ${y1}) e B(${x2}, ${y2})`;
      answer = `${dist}`;
      hints = ['Distanza = √((x2-x1)² + (y2-y1)²), applicando il Teorema di Pitagora'];

    } else {
      const m = randomNonZero(-5, 5);
      const x0 = randomInt(-8, 8);
      const y0 = randomInt(-15, 15);
      const q = y0 - m * x0;
      question = `Una retta ha coefficiente angolare m = ${m} e passa per il punto (${x0}, ${y0}). Qual e il termine noto q nell'equazione y = mx + q?`;
      answer = `${q}`;
      hints = ['Sostituisci le coordinate del punto nell\'equazione y = mx + q e risolvi per q: q = y - mx'];
    }

    exercises.push(makeExercise(topicId, i, { question, answer, difficulty, hints, type: 'calcolo', generator: 'generateGeometriaAnaliticaExercises' }));
  }

  return exercises;
}

// ============================================================================
// FUNZIONE DI ESPORTAZIONE PRINCIPALE
// ============================================================================

export function generateGrade8RelazioniEFunzioniExercises(topicId, difficulty = DIFFICULTY.LOW, count = 10) {
  const topicGenerators = {
    'grado8_relazioni_equazioni_principi': generateEquazioniPrincipiExercises,
    'grado8_relazioni_equazioni_problemi': generateEquazioniProblemiExercises,
    'grado8_relazioni_geometria_analitica': generateGeometriaAnaliticaExercises
  };

  const generator = topicGenerators[topicId];

  if (generator) {
    return generator(topicId, difficulty, count);
  }

  console.warn(`Nessun generatore trovato per l'argomento: ${topicId}`);
  return generateEquazioniPrincipiExercises(topicId, difficulty, count);
}
