/**
 * Generatori di Esercizi per Grado 8 - Nucleo Dati e Previsioni
 * Basato sul programma ministeriale italiano (Scuola Secondaria di Primo Grado)
 *
 * Argomenti coperti:
 * - Variabili discrete e continue
 * - Probabilita composta e condizionata
 * - Interpretazione critica dei dati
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
// GENERATORE: VARIABILI DISCRETE E CONTINUE
// ============================================================================

export function generateVariabiliExercises(topicId, difficulty = DIFFICULTY.LOW, count = 10) {
  const exercises = [];

  const pool = [
    { desc: 'numero di fratelli di uno studente', tipo: 'discreta' },
    { desc: 'altezza degli studenti di una classe', tipo: 'continua' },
    { desc: 'numero di auto vendute in un mese', tipo: 'discreta' },
    { desc: 'peso corporeo di una persona', tipo: 'continua' },
    { desc: 'numero di gol segnati in una partita', tipo: 'discreta' },
    { desc: 'temperatura di una citta', tipo: 'continua' },
    { desc: 'numero di libri letti in un anno', tipo: 'discreta' },
    { desc: 'tempo impiegato per correre 100 metri', tipo: 'continua' }
  ];

  for (let i = 0; i < count; i++) {
    let question, answer, hints;

    if (difficulty === DIFFICULTY.LOW) {
      const scelta = randomChoice(pool);
      question = `La variabile statistica "${scelta.desc}" e discreta o continua?`;
      answer = scelta.tipo;
      hints = ['Una variabile discreta assume valori isolati (contabili), una continua puo assumere qualsiasi valore in un intervallo'];

    } else if (difficulty === DIFFICULTY.MID) {
      const scelte = [...pool].sort(() => Math.random() - 0.5).slice(0, 4);
      const nDiscrete = scelte.filter(s => s.tipo === 'discreta').length;
      question = `Tra queste variabili statistiche: ${scelte.map(s => s.desc).join(', ')} — quante sono discrete?`;
      answer = `${nDiscrete}`;
      hints = ['Le variabili discrete assumono valori isolati e contabili (spesso interi)'];

    } else {
      const combos = [
        { range: 20, amp: 5 }, { range: 20, amp: 10 }, { range: 30, amp: 5 }, { range: 30, amp: 10 },
        { range: 40, amp: 5 }, { range: 40, amp: 10 }, { range: 60, amp: 10 }, { range: 60, amp: 15 }
      ];
      const combo = randomChoice(combos);
      question = `Un insieme di dati continui varia da 0 a ${combo.range}. Se si vogliono raggruppare in classi di ampiezza ${combo.amp}, quante classi si ottengono?`;
      answer = `${combo.range / combo.amp}`;
      hints = ['Numero di classi = ampiezza totale del range / ampiezza di ciascuna classe'];
    }

    exercises.push(makeExercise(topicId, i, { question, answer, difficulty, hints, generator: 'generateVariabiliExercises' }));
  }

  return exercises;
}

// ============================================================================
// GENERATORE: PROBABILITA COMPOSTA E CONDIZIONATA
// ============================================================================

export function generateProbabilitaCompostaExercises(topicId, difficulty = DIFFICULTY.LOW, count = 10) {
  const exercises = [];

  for (let i = 0; i < count; i++) {
    let question, answer, hints;

    if (difficulty === DIFFICULTY.LOW) {
      const den1 = randomChoice([2, 3, 4, 5]);
      const num1 = randomInt(1, den1 - 1);
      const den2 = randomChoice([2, 3, 4, 5]);
      const num2 = randomInt(1, den2 - 1);
      question = `Due eventi indipendenti A e B hanno probabilita P(A) = ${num1}/${den1} e P(B) = ${num2}/${den2}. Qual e la probabilita che si verifichino entrambi, P(A e B)? (forma frazione, non semplificata)`;
      answer = `${num1 * num2}/${den1 * den2}`;
      hints = ['Per eventi indipendenti, P(A e B) = P(A) × P(B)'];

    } else if (difficulty === DIFFICULTY.MID) {
      const rosse = randomInt(3, 8);
      const blu = randomInt(3, 8);
      const totale = rosse + blu;
      question = `In un'urna ci sono ${rosse} palline rosse e ${blu} blu. Estrai una pallina rossa e NON la reinserisci. Qual e la probabilita che la seconda estrazione sia anch'essa rossa? (probabilita condizionata, forma frazione)`;
      answer = `${rosse - 1}/${totale - 1}`;
      hints = ['Dopo la prima estrazione senza reinserimento, il totale delle palline diminuisce di 1, e anche le palline rosse rimaste diminuiscono di 1'];

    } else {
      const denA = randomChoice([2, 3, 4, 5]);
      const numA = randomInt(1, denA - 1);
      const denBA = randomChoice([2, 3, 4, 5]);
      const numBA = randomInt(1, denBA - 1);
      question = `Sapendo che P(A) = ${numA}/${denA} e P(B|A) = ${numBA}/${denBA} (probabilita di B condizionata al verificarsi di A), calcola P(A∩B). (forma frazione, non semplificata)`;
      answer = `${numA * numBA}/${denA * denBA}`;
      hints = ['P(A∩B) = P(A) × P(B|A)'];
    }

    exercises.push(makeExercise(topicId, i, { question, answer, difficulty, hints, generator: 'generateProbabilitaCompostaExercises' }));
  }

  return exercises;
}

// ============================================================================
// GENERATORE: INTERPRETAZIONE CRITICA DEI DATI
// ============================================================================

export function generateInterpretazioneCriticaExercises(topicId, difficulty = DIFFICULTY.LOW, count = 10) {
  const exercises = [];

  for (let i = 0; i < count; i++) {
    let question, answer, hints;

    if (difficulty === DIFFICULTY.LOW) {
      const media = randomInt(20, 80);
      const valore = randomInt(10, 90);
      let risposta;
      if (valore > media) risposta = 'sopra la media';
      else if (valore < media) risposta = 'sotto la media';
      else risposta = 'uguale alla media';
      question = `La media di una serie di dati e ${media}. Un valore osservato e ${valore}. Il valore e sopra, sotto o uguale alla media?`;
      answer = risposta;
      hints = ['Confronta il valore con la media'];

    } else if (difficulty === DIFFICULTY.MID) {
      const valoreIniziale = randomChoice([100, 200, 400]);
      const percentualeVariazione = randomChoice([10, 20, 25, 50]);
      const aumento = randomChoice([true, false]);
      const valoreFinale = aumento
        ? valoreIniziale * (1 + percentualeVariazione / 100)
        : valoreIniziale * (1 - percentualeVariazione / 100);
      question = `Un dato passa da ${valoreIniziale} a ${valoreFinale}. Qual e la variazione percentuale?`;
      answer = `${aumento ? '+' : '-'}${percentualeVariazione}%`;
      hints = ['Variazione % = (valore finale - valore iniziale) / valore iniziale × 100'];

    } else {
      const popolazione = randomChoice([1000, 2000, 5000, 10000]);
      const campione = randomInt(20, Math.floor(popolazione * 0.15));
      const percentuale = Math.round((campione / popolazione) * 10000) / 100;
      question = `Per un'indagine statistica su una popolazione di ${popolazione} persone, viene intervistato un campione di ${campione} persone. Che percentuale della popolazione rappresenta il campione? (arrotonda a 2 decimali)`;
      answer = `${percentuale}%`;
      hints = ['Percentuale campione = (dimensione campione / dimensione popolazione) × 100'];
    }

    exercises.push(makeExercise(topicId, i, { question, answer, difficulty, hints, generator: 'generateInterpretazioneCriticaExercises' }));
  }

  return exercises;
}

// ============================================================================
// FUNZIONE DI ESPORTAZIONE PRINCIPALE
// ============================================================================

export function generateGrade8DatiEPrevisoniExercises(topicId, difficulty = DIFFICULTY.LOW, count = 10) {
  const topicGenerators = {
    'grado8_dati_variabili': generateVariabiliExercises,
    'grado8_dati_probabilita_composta': generateProbabilitaCompostaExercises,
    'grado8_dati_interpretazione_critica': generateInterpretazioneCriticaExercises
  };

  const generator = topicGenerators[topicId];

  if (generator) {
    return generator(topicId, difficulty, count);
  }

  console.warn(`Nessun generatore trovato per l'argomento: ${topicId}`);
  return generateVariabiliExercises(topicId, difficulty, count);
}
