/**
 * Generatori di Esercizi per Grado 7 - Nucleo Spazio e Figure
 * Basato sul programma ministeriale italiano (Scuola Secondaria di Primo Grado)
 *
 * Argomenti coperti:
 * - Equiestensione e aree
 * - Teorema di Pitagora
 * - Similitudine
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

// Terne pitagoriche (cateto1, cateto2, ipotenusa) usate per generare risultati esatti
const PYTHAGOREAN_TRIPLES = [
  [3, 4, 5], [6, 8, 10], [5, 12, 13], [9, 12, 15], [8, 15, 17], [7, 24, 25], [20, 21, 29], [12, 16, 20]
];

// ============================================================================
// GENERATORE: EQUIESTENSIONE E AREE
// ============================================================================

export function generateEquiestensioneExercises(topicId, difficulty = DIFFICULTY.LOW, count = 10) {
  const exercises = [];

  for (let i = 0; i < count; i++) {
    let question, answer, hints;

    if (difficulty === DIFFICULTY.LOW) {
      const h = randomInt(2, 20);
      const b = randomInt(1, 10) * 2;
      const area = (b * h) / 2;
      question = `Calcola l'area di un triangolo con base ${b} cm e altezza ${h} cm`;
      answer = `${area} cm²`;
      hints = ['Area del triangolo = (base × altezza) / 2'];

    } else if (difficulty === DIFFICULTY.MID) {
      const bRett = randomInt(3, 15);
      const hRett = randomInt(3, 15);
      const baseTri = 2 * bRett;
      question = `Un rettangolo ha base ${bRett} cm e altezza ${hRett} cm. Un triangolo equivalente (stessa area) ha base ${baseTri} cm. Quanto misura la sua altezza?`;
      answer = `${hRett} cm`;
      hints = ['Le due figure hanno la stessa area. Poiche la base del triangolo e doppia rispetto a quella del rettangolo, la sua altezza deve essere uguale a quella del rettangolo (Area triangolo = base × altezza / 2)'];

    } else {
      const useTrapezio = randomChoice([true, false]);
      if (useTrapezio) {
        const bMaggiore = randomInt(10, 20);
        const bMinore = randomInt(4, bMaggiore - 2);
        const h = randomInt(2, 10) * 2;
        const area = ((bMaggiore + bMinore) * h) / 2;
        question = `Calcola l'area di un trapezio con base maggiore ${bMaggiore} cm, base minore ${bMinore} cm e altezza ${h} cm`;
        answer = `${area} cm²`;
        hints = ['Area del trapezio = (base maggiore + base minore) × altezza / 2'];
      } else {
        const d1 = randomInt(2, 10) * 2;
        const d2 = randomInt(2, 10) * 2;
        const area = (d1 * d2) / 2;
        question = `Calcola l'area di un rombo con diagonali di ${d1} cm e ${d2} cm`;
        answer = `${area} cm²`;
        hints = ['Area del rombo = (diagonale maggiore × diagonale minore) / 2'];
      }
    }

    exercises.push(makeExercise(topicId, i, { question, answer, difficulty, hints, type: 'calcolo', generator: 'generateEquiestensioneExercises' }));
  }

  return exercises;
}

// ============================================================================
// GENERATORE: TEOREMA DI PITAGORA
// ============================================================================

export function generatePitagoraExercises(topicId, difficulty = DIFFICULTY.LOW, count = 10) {
  const exercises = [];

  for (let i = 0; i < count; i++) {
    let question, answer, hints;

    if (difficulty === DIFFICULTY.LOW) {
      const [a, b, c] = randomChoice(PYTHAGOREAN_TRIPLES);
      question = `In un triangolo rettangolo i cateti misurano ${a} cm e ${b} cm. Quanto misura l'ipotenusa?`;
      answer = `${c} cm`;
      hints = ['Ipotenusa² = cateto1² + cateto2² (Teorema di Pitagora)'];

    } else if (difficulty === DIFFICULTY.MID) {
      const [a, b, c] = randomChoice(PYTHAGOREAN_TRIPLES);
      const askFor = randomChoice(['a', 'b']);
      if (askFor === 'a') {
        question = `In un triangolo rettangolo l'ipotenusa misura ${c} cm e un cateto misura ${b} cm. Quanto misura l'altro cateto?`;
        answer = `${a} cm`;
      } else {
        question = `In un triangolo rettangolo l'ipotenusa misura ${c} cm e un cateto misura ${a} cm. Quanto misura l'altro cateto?`;
        answer = `${b} cm`;
      }
      hints = ['cateto² = ipotenusa² - altro cateto² (Teorema di Pitagora)'];

    } else {
      const [a, b, c] = randomChoice(PYTHAGOREAN_TRIPLES);
      question = `Un rettangolo ha i lati di ${a} cm e ${b} cm. Quanto misura la diagonale?`;
      answer = `${c} cm`;
      hints = ['La diagonale del rettangolo e l\'ipotenusa del triangolo rettangolo formato dai due lati (Teorema di Pitagora)'];
    }

    exercises.push(makeExercise(topicId, i, { question, answer, difficulty, hints, type: 'calcolo', generator: 'generatePitagoraExercises' }));
  }

  return exercises;
}

// ============================================================================
// GENERATORE: SIMILITUDINE
// ============================================================================

export function generateSimilitudineExercises(topicId, difficulty = DIFFICULTY.LOW, count = 10) {
  const exercises = [];

  for (let i = 0; i < count; i++) {
    let question, answer, hints;

    if (difficulty === DIFFICULTY.LOW) {
      const k = randomChoice([2, 3, 4]);
      const ladoPiccolo = randomInt(2, 10);
      const ladoGrande = ladoPiccolo * k;
      question = `Due poligoni sono simili con rapporto di similitudine ${k}. Un lato del poligono piccolo misura ${ladoPiccolo} cm. Quanto misura il lato corrispondente nel poligono grande?`;
      answer = `${ladoGrande} cm`;
      hints = [`Moltiplica il lato per il rapporto di similitudine ${k}`];

    } else if (difficulty === DIFFICULTY.MID) {
      const a = randomInt(2, 10);
      const b = randomInt(2, 10);
      const k = randomInt(2, 5);
      const c = a * k;
      const d = b * k;
      question = `Tre rette parallele tagliano due trasversali. Sulla prima trasversale due segmenti corrispondenti misurano ${a} cm e ${b} cm, sulla seconda il primo segmento corrispondente misura ${c} cm. Per il teorema di Talete, quanto misura il secondo segmento corrispondente?`;
      answer = `${d} cm`;
      hints = ['Per il teorema di Talete i segmenti corrispondenti sono in proporzione: a:b = c:d'];

    } else {
      const p = randomInt(2, 10);
      const rBase = randomChoice([2, 3, 4]);
      const r = rBase * rBase;
      const ipotenusa = p * r;
      const cateto = p * rBase;
      question = `In un triangolo rettangolo, l'ipotenusa misura ${ipotenusa} cm e la proiezione di un cateto sull'ipotenusa misura ${p} cm. Applicando il primo teorema di Euclide, quanto misura quel cateto?`;
      answer = `${cateto} cm`;
      hints = ['Primo teorema di Euclide: cateto² = proiezione × ipotenusa'];
    }

    exercises.push(makeExercise(topicId, i, { question, answer, difficulty, hints, type: 'calcolo', generator: 'generateSimilitudineExercises' }));
  }

  return exercises;
}

// ============================================================================
// FUNZIONE DI ESPORTAZIONE PRINCIPALE
// ============================================================================

export function generateGrade7SpazioEFigureExercises(topicId, difficulty = DIFFICULTY.LOW, count = 10) {
  const topicGenerators = {
    'grado7_spazio_equiestensione': generateEquiestensioneExercises,
    'grado7_spazio_pitagora': generatePitagoraExercises,
    'grado7_spazio_similitudine': generateSimilitudineExercises
  };

  const generator = topicGenerators[topicId];

  if (generator) {
    return generator(topicId, difficulty, count);
  }

  console.warn(`Nessun generatore trovato per l'argomento: ${topicId}`);
  return generateEquiestensioneExercises(topicId, difficulty, count);
}
