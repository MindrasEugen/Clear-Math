/**
 * Generatori di Esercizi per Grado 7 - Nucleo Dati e Previsioni
 * Basato sul programma ministeriale italiano (Scuola Secondaria di Primo Grado)
 *
 * Argomenti coperti:
 * - Eventi e spazio campionario
 * - Probabilita classica
 * - Eventi compatibili, unione e intersezione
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

function gcd(a, b) {
  let x = a;
  let y = b;
  while (y !== 0) {
    [x, y] = [y, x % y];
  }
  return x;
}

// ============================================================================
// GENERATORE: EVENTI E SPAZIO CAMPIONARIO
// ============================================================================

export function generateEventiSpazioCampionarioExercises(topicId, difficulty = DIFFICULTY.LOW, count = 10) {
  const exercises = [];

  for (let i = 0; i < count; i++) {
    let question, answer, hints;

    if (difficulty === DIFFICULTY.LOW) {
      const experiments = [
        { desc: 'il lancio di un dado a 6 facce', size: 6 },
        { desc: 'il lancio di una moneta', size: 2 },
        { desc: 'l\'estrazione di una carta da un mazzo di 40 carte', size: 40 },
        { desc: 'il lancio contemporaneo di due monete', size: 4 }
      ];
      const exp = randomChoice(experiments);
      question = `Quanti sono gli esiti possibili (spazio campionario) per ${exp.desc}?`;
      answer = `${exp.size}`;
      hints = ['Conta tutti i possibili risultati dell\'esperimento'];

    } else if (difficulty === DIFFICULTY.MID) {
      const eventiDado = [
        { desc: 'numero pari', favorevoli: 3 },
        { desc: 'numero dispari', favorevoli: 3 },
        { desc: 'numero maggiore di 4', favorevoli: 2 },
        { desc: 'numero minore di 3', favorevoli: 2 },
        { desc: 'multiplo di 3', favorevoli: 2 }
      ];
      const ev = randomChoice(eventiDado);
      question = `Nel lancio di un dado a 6 facce, quanti sono i casi favorevoli all'evento "${ev.desc}"?`;
      answer = `${ev.favorevoli}`;
      hints = ['Elenca tutti i numeri da 1 a 6 che soddisfano la condizione'];

    } else {
      const den = randomChoice([4, 5, 6, 8, 10]);
      const num = randomInt(1, den - 1);
      question = `Se la probabilita di un evento E e ${num}/${den}, quanto vale la probabilita dell'evento contrario (non E)?`;
      answer = `${den - num}/${den}`;
      hints = ['P(non E) = 1 - P(E) = (denominatore - numeratore)/denominatore'];
    }

    exercises.push(makeExercise(topicId, i, { question, answer, difficulty, hints, generator: 'generateEventiSpazioCampionarioExercises' }));
  }

  return exercises;
}

// ============================================================================
// GENERATORE: PROBABILITA CLASSICA
// ============================================================================

export function generateProbabilitaClassicaExercises(topicId, difficulty = DIFFICULTY.LOW, count = 10) {
  const exercises = [];

  for (let i = 0; i < count; i++) {
    let question, answer, hints;

    if (difficulty === DIFFICULTY.LOW) {
      const favorevoli = randomInt(1, 5);
      question = `In un sacchetto ci sono 6 palline numerate da 1 a 6. Qual e la probabilita di estrarre un numero minore o uguale a ${favorevoli}? (forma frazione)`;
      answer = `${favorevoli}/6`;
      hints = ['P(E) = casi favorevoli / casi possibili'];

    } else if (difficulty === DIFFICULTY.MID) {
      const rossi = randomInt(2, 8);
      const blu = randomInt(2, 8);
      const verdi = randomInt(2, 8);
      const totale = rossi + blu + verdi;
      question = `In un'urna ci sono ${rossi} palline rosse, ${blu} blu e ${verdi} verdi. Qual e la probabilita di estrarre una pallina rossa? (forma frazione, non semplificata)`;
      answer = `${rossi}/${totale}`;
      hints = ['P(rossa) = numero palline rosse / totale palline'];

    } else {
      const den = 6;
      const favorevoli = randomChoice([2, 3, 4]);
      const divisore = gcd(favorevoli, den);
      const simplifiedNum = favorevoli / divisore;
      const simplifiedDen = den / divisore;
      question = `Nel lancio di un dado a 6 facce, ci sono ${favorevoli} casi favorevoli su 6. Scrivi la probabilita in forma di frazione ridotta ai minimi termini`;
      answer = `${simplifiedNum}/${simplifiedDen}`;
      hints = ['Dividi numeratore e denominatore per il loro M.C.D.'];
    }

    exercises.push(makeExercise(topicId, i, { question, answer, difficulty, hints, generator: 'generateProbabilitaClassicaExercises' }));
  }

  return exercises;
}

// ============================================================================
// GENERATORE: EVENTI COMPATIBILI, UNIONE E INTERSEZIONE
// ============================================================================

export function generateEventiCompostiExercises(topicId, difficulty = DIFFICULTY.LOW, count = 10) {
  const exercises = [];

  for (let i = 0; i < count; i++) {
    let question, answer, hints;

    if (difficulty === DIFFICULTY.LOW) {
      const scenari = [
        { desc: 'Nel lancio di un dado: A = "esce un numero pari", B = "esce un numero dispari"', risposta: 'incompatibili' },
        { desc: 'Nel lancio di un dado: A = "esce un numero pari", B = "esce un multiplo di 3"', risposta: 'compatibili' },
        { desc: 'Estrazione di una carta da un mazzo: A = "esce una figura", B = "esce un asso"', risposta: 'incompatibili' },
        { desc: 'Nel lancio di un dado: A = "esce un numero minore di 4", B = "esce un numero maggiore di 2"', risposta: 'compatibili' }
      ];
      const scelta = randomChoice(scenari);
      question = `${scelta.desc}. Gli eventi A e B sono compatibili o incompatibili?`;
      answer = scelta.risposta;
      hints = ['Due eventi sono compatibili se possono verificarsi contemporaneamente (hanno esiti in comune)'];

    } else if (difficulty === DIFFICULTY.MID) {
      const scenari = [
        { desc: 'A = "numero pari" (2,4,6), B = "multiplo di 3" (3,6)', union: 4 },
        { desc: 'A = "numero minore di 4" (1,2,3), B = "numero pari" (2,4,6)', union: 5 },
        { desc: 'A = "numero dispari" (1,3,5), B = "multiplo di 3" (3,6)', union: 4 }
      ];
      const scelta = randomChoice(scenari);
      question = `Nel lancio di un dado, ${scelta.desc}. Quanti sono gli esiti favorevoli all'evento A∪B (A o B)?`;
      answer = `${scelta.union}`;
      hints = ['A∪B contiene tutti gli esiti che appartengono ad A, a B, o a entrambi (senza contare due volte gli esiti comuni)'];

    } else {
      const scenari = [
        { desc: 'il lancio di due monete: A = "la prima moneta da testa", B = "la seconda moneta da testa"', pa: '1/2', pb: '1/2', risultato: '1/4' },
        { desc: 'il lancio di due dadi: A = "il primo dado da un numero pari", B = "il secondo dado da un numero maggiore di 4"', pa: '1/2', pb: '1/3', risultato: '1/6' }
      ];
      const scelta = randomChoice(scenari);
      question = `Per ${scelta.desc} (eventi indipendenti), P(A) = ${scelta.pa} e P(B) = ${scelta.pb}. Quanto vale P(A∩B)?`;
      answer = scelta.risultato;
      hints = ['Per eventi indipendenti, P(A∩B) = P(A) × P(B)'];
    }

    exercises.push(makeExercise(topicId, i, { question, answer, difficulty, hints, generator: 'generateEventiCompostiExercises' }));
  }

  return exercises;
}

// ============================================================================
// FUNZIONE DI ESPORTAZIONE PRINCIPALE
// ============================================================================

export function generateGrade7DatiEPrevisoniExercises(topicId, difficulty = DIFFICULTY.LOW, count = 10) {
  const topicGenerators = {
    'grado7_dati_eventi_spazio_campionario': generateEventiSpazioCampionarioExercises,
    'grado7_dati_probabilita_classica': generateProbabilitaClassicaExercises,
    'grado7_dati_eventi_composti': generateEventiCompostiExercises
  };

  const generator = topicGenerators[topicId];

  if (generator) {
    return generator(topicId, difficulty, count);
  }

  console.warn(`Nessun generatore trovato per l'argomento: ${topicId}`);
  return generateEventiSpazioCampionarioExercises(topicId, difficulty, count);
}
