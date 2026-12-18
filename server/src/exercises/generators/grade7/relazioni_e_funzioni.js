/**
 * Generatori di Esercizi per Grado 7 - Nucleo Relazioni e Funzioni
 * Basato sul programma ministeriale italiano (Scuola Secondaria di Primo Grado)
 *
 * Argomenti coperti:
 * - Proporzionalita diretta (y = kx)
 * - Proporzionalita inversa (y = k/x)
 * - Problema del tre e ripartizioni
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
// GENERATORE: PROPORZIONALITA DIRETTA
// ============================================================================

export function generateProporzionalitaDirettaExercises(topicId, difficulty = DIFFICULTY.LOW, count = 10) {
  const exercises = [];

  for (let i = 0; i < count; i++) {
    let question, answer, hints;

    if (difficulty === DIFFICULTY.LOW) {
      const k = randomInt(2, 10);
      const x = randomInt(2, 15);
      question = `Data la funzione di proporzionalita diretta y = ${k}x, calcola y quando x = ${x}`;
      answer = `${k * x}`;
      hints = [`Sostituisci x = ${x} nella formula y = ${k}x`];

    } else if (difficulty === DIFFICULTY.MID) {
      const k = randomInt(2, 12);
      const x = randomInt(2, 10);
      const y = k * x;
      question = `Un pacco di ${x} quaderni costa ${y} euro. Se il prezzo e direttamente proporzionale alla quantita, quanto costa un singolo quaderno (costante di proporzionalita k)?`;
      answer = `${k}`;
      hints = ['k = y / x'];

    } else {
      const k = randomInt(2, 9);
      const x = randomInt(2, 10);
      const y = k * x;
      question = `Sapendo che y e direttamente proporzionale a x con costante k = ${k}, e che y = ${y}, quanto vale x?`;
      answer = `${x}`;
      hints = ['x = y / k'];
    }

    exercises.push(makeExercise(topicId, i, { question, answer, difficulty, hints, type: 'calcolo', generator: 'generateProporzionalitaDirettaExercises' }));
  }

  return exercises;
}

// ============================================================================
// GENERATORE: PROPORZIONALITA INVERSA
// ============================================================================

export function generateProporzionalitaInversaExercises(topicId, difficulty = DIFFICULTY.LOW, count = 10) {
  const exercises = [];

  for (let i = 0; i < count; i++) {
    let question, answer, hints;

    if (difficulty === DIFFICULTY.LOW) {
      const x = randomChoice([2, 3, 4, 5, 6]);
      const yTarget = randomInt(2, 10);
      const k = x * yTarget;
      question = `Data la funzione di proporzionalita inversa y = ${k}/x, calcola y quando x = ${x}`;
      answer = `${yTarget}`;
      hints = [`Sostituisci x = ${x}: y = ${k} / ${x}`];

    } else if (difficulty === DIFFICULTY.MID) {
      const x = randomInt(2, 10);
      const y = randomInt(2, 10);
      const k = x * y;
      question = `Se x = ${x} e y = ${y} sono in proporzionalita inversa, quanto vale la costante k = x × y?`;
      answer = `${k}`;
      hints = ['Nella proporzionalita inversa, x × y = k (costante)'];

    } else {
      const distanza = randomChoice([60, 90, 120, 180, 240]);
      const divisori = [2, 3, 4, 5, 6].filter(d => distanza % d === 0);
      const v1 = randomChoice(divisori);
      const t1 = distanza / v1;
      const altriDivisori = divisori.filter(d => d !== v1);
      const v2 = altriDivisori.length ? randomChoice(altriDivisori) : v1;
      const t2 = distanza / v2;
      question = `Per percorrere ${distanza} km, un'auto alla velocita di ${v1} km/h impiega ${t1} ore. Quanto tempo impiega un'auto alla velocita di ${v2} km/h? (spazio, velocita e tempo: v × t = spazio, costante)`;
      answer = `${t2} ore`;
      hints = ['Velocita e tempo sono inversamente proporzionali a parita di spazio percorso: v1×t1 = v2×t2'];
    }

    exercises.push(makeExercise(topicId, i, { question, answer, difficulty, hints, type: 'calcolo', generator: 'generateProporzionalitaInversaExercises' }));
  }

  return exercises;
}

// ============================================================================
// GENERATORE: PROBLEMA DEL TRE E RIPARTIZIONI
// ============================================================================

export function generateProblemiTreExercises(topicId, difficulty = DIFFICULTY.LOW, count = 10) {
  const exercises = [];

  for (let i = 0; i < count; i++) {
    let question, answer, hints;

    if (difficulty === DIFFICULTY.LOW) {
      const a = randomInt(2, 10);
      const b = randomInt(10, 100);
      const k = randomInt(2, 6);
      const c = a * k;
      const x = b * k;
      question = `${a} quaderni costano ${b} euro. Quanto costano ${c} quaderni, mantenendo lo stesso prezzo unitario?`;
      answer = `${x} euro`;
      hints = ['Imposta la proporzione: quaderni : costo = quaderni : costo'];

    } else if (difficulty === DIFFICULTY.MID) {
      const operai1 = randomInt(2, 10);
      const giorni1 = randomInt(2, 20);
      const lavoroTotale = operai1 * giorni1;
      const divisoriOp = [2, 3, 4, 5, 6, 8, 10, 12].filter(d => lavoroTotale % d === 0 && d !== operai1);
      const operai2 = divisoriOp.length ? randomChoice(divisoriOp) : 1;
      const giorni2 = lavoroTotale / operai2;
      question = `${operai1} operai completano un lavoro in ${giorni1} giorni. In quanti giorni lo completano ${operai2} operai, lavorando tutti alla stessa velocita? (il lavoro totale e inversamente proporzionale al numero di operai)`;
      answer = `${giorni2} giorni`;
      hints = ['Piu operai lavorano, meno giorni servono: operai1 × giorni1 = operai2 × giorni2'];

    } else {
      const parti = [randomInt(1, 5), randomInt(1, 5), randomInt(1, 5)];
      const sommaParti = parti.reduce((s, p) => s + p, 0);
      const multiplier = randomInt(2, 10);
      const totale = sommaParti * multiplier;
      question = `Dividi ${totale} euro in parti direttamente proporzionali ai numeri ${parti.join(', ')}. Quanto spetta alla prima parte?`;
      answer = `${parti[0] * multiplier} euro`;
      hints = [`Ogni parte = numero × (totale / somma dei numeri) = numero × ${multiplier}`];
    }

    exercises.push(makeExercise(topicId, i, { question, answer, difficulty, hints, generator: 'generateProblemiTreExercises' }));
  }

  return exercises;
}

// ============================================================================
// FUNZIONE DI ESPORTAZIONE PRINCIPALE
// ============================================================================

export function generateGrade7RelazioniEFunzioniExercises(topicId, difficulty = DIFFICULTY.LOW, count = 10) {
  const topicGenerators = {
    'grado7_relazioni_proporzionalita_diretta': generateProporzionalitaDirettaExercises,
    'grado7_relazioni_proporzionalita_inversa': generateProporzionalitaInversaExercises,
    'grado7_relazioni_problemi_tre': generateProblemiTreExercises
  };

  const generator = topicGenerators[topicId];

  if (generator) {
    return generator(topicId, difficulty, count);
  }

  console.warn(`Nessun generatore trovato per l'argomento: ${topicId}`);
  return generateProporzionalitaDirettaExercises(topicId, difficulty, count);
}
