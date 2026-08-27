/**
 * Generatori di Esercizi per Grado 8 - Nucleo Spazio e Figure
 * Basato sul programma ministeriale italiano (Scuola Secondaria di Primo Grado)
 *
 * Argomenti coperti:
 * - Circonferenza e cerchio
 * - Archi, settori e posizioni retta-circonferenza
 * - Solidi di rotazione
 * - Poliedri, volume e peso specifico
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

function round2(n) {
  return Math.round(n * 100) / 100;
}

// ============================================================================
// GENERATORE: CIRCONFERENZA E CERCHIO
// ============================================================================

export function generateCirconferenzaCerchioExercises(topicId, difficulty = DIFFICULTY.LOW, count = 10) {
  const exercises = [];

  for (let i = 0; i < count; i++) {
    let question, answer, hints;

    if (difficulty === DIFFICULTY.LOW) {
      const r = randomInt(2, 20);
      const lunghezza = round2(2 * 3.14 * r);
      question = `Calcola la lunghezza della circonferenza con raggio ${r} cm (usa π ≈ 3.14)`;
      answer = `${lunghezza} cm`;
      hints = ['Lunghezza circonferenza = 2 × π × r'];

    } else if (difficulty === DIFFICULTY.MID) {
      const r = randomInt(2, 15);
      const area = round2(3.14 * r * r);
      question = `Calcola l'area del cerchio con raggio ${r} cm (usa π ≈ 3.14)`;
      answer = `${area} cm²`;
      hints = ['Area del cerchio = π × r²'];

    } else {
      const r = randomInt(2, 15);
      const circonferenza = round2(2 * 3.14 * r);
      question = `La lunghezza di una circonferenza e ${circonferenza} cm (con π ≈ 3.14). Quanto misura il raggio?`;
      answer = `${r} cm`;
      hints = ['raggio = lunghezza circonferenza / (2 × π)'];
    }

    exercises.push(makeExercise(topicId, i, { question, answer, difficulty, hints, type: 'calcolo', generator: 'generateCirconferenzaCerchioExercises' }));
  }

  return exercises;
}

// ============================================================================
// GENERATORE: ARCHI, SETTORI E POSIZIONI RETTA-CIRCONFERENZA
// ============================================================================

export function generateArchiSettoriExercises(topicId, difficulty = DIFFICULTY.LOW, count = 10) {
  const exercises = [];

  for (let i = 0; i < count; i++) {
    let question, answer, hints;

    if (difficulty === DIFFICULTY.LOW) {
      const r = randomInt(5, 15);
      const d = randomInt(1, r * 2);
      let risposta;
      if (d < r) risposta = 'secante';
      else if (d === r) risposta = 'tangente';
      else risposta = 'esterna';
      question = `Una circonferenza ha raggio ${r} cm. Una retta si trova a distanza ${d} cm dal centro. La retta e secante, tangente o esterna alla circonferenza?`;
      answer = risposta;
      hints = ['Se distanza < raggio: secante. Se distanza = raggio: tangente. Se distanza > raggio: esterna'];

    } else if (difficulty === DIFFICULTY.MID) {
      const r = randomInt(2, 20);
      const angolo = randomChoice([30, 45, 60, 90, 120, 180]);
      const arco = round2(2 * 3.14 * r * (angolo / 360));
      question = `Calcola la lunghezza dell'arco corrispondente a un angolo al centro di ${angolo}° in una circonferenza di raggio ${r} cm (usa π ≈ 3.14)`;
      answer = `${arco} cm`;
      hints = ['Lunghezza arco = (2 × π × r) × (angolo al centro / 360°)'];

    } else {
      const r = randomInt(2, 15);
      const angolo = randomChoice([30, 45, 60, 90, 120, 180]);
      const areaSettore = round2(3.14 * r * r * (angolo / 360));
      question = `Calcola l'area del settore circolare corrispondente a un angolo al centro di ${angolo}° in un cerchio di raggio ${r} cm (usa π ≈ 3.14)`;
      answer = `${areaSettore} cm²`;
      hints = ['Area settore = (π × r²) × (angolo al centro / 360°)'];
    }

    exercises.push(makeExercise(topicId, i, { question, answer, difficulty, hints, generator: 'generateArchiSettoriExercises' }));
  }

  return exercises;
}

// ============================================================================
// GENERATORE: SOLIDI DI ROTAZIONE
// ============================================================================

export function generateSolidiRotazioneExercises(topicId, difficulty = DIFFICULTY.LOW, count = 10) {
  const exercises = [];

  for (let i = 0; i < count; i++) {
    let question, answer, hints;

    if (difficulty === DIFFICULTY.LOW) {
      const r = randomInt(2, 10);
      const h = randomInt(2, 15);
      const volume = round2(3.14 * r * r * h);
      question = `Calcola il volume di un cilindro con raggio di base ${r} cm e altezza ${h} cm (usa π ≈ 3.14)`;
      answer = `${volume} cm³`;
      hints = ['Volume cilindro = π × r² × h'];

    } else if (difficulty === DIFFICULTY.MID) {
      const r = randomChoice([3, 6, 9]);
      const h = randomInt(2, 12);
      const volume = round2((3.14 * r * r * h) / 3);
      question = `Calcola il volume di un cono con raggio di base ${r} cm e altezza ${h} cm (usa π ≈ 3.14)`;
      answer = `${volume} cm³`;
      hints = ['Volume cono = (π × r² × h) / 3'];

    } else {
      const r = randomChoice([3, 6, 9, 12]);
      const volume = round2((4 * 3.14 * r * r * r) / 3);
      question = `Calcola il volume di una sfera con raggio ${r} cm (usa π ≈ 3.14)`;
      answer = `${volume} cm³`;
      hints = ['Volume sfera = (4/3) × π × r³'];
    }

    exercises.push(makeExercise(topicId, i, { question, answer, difficulty, hints, type: 'calcolo', generator: 'generateSolidiRotazioneExercises' }));
  }

  return exercises;
}

// ============================================================================
// GENERATORE: POLIEDRI, VOLUME E PESO SPECIFICO
// ============================================================================

export function generatePoliedriVolumeExercises(topicId, difficulty = DIFFICULTY.LOW, count = 10) {
  const exercises = [];

  for (let i = 0; i < count; i++) {
    let question, answer, hints;

    if (difficulty === DIFFICULTY.LOW) {
      const useCubo = randomChoice([true, false]);
      if (useCubo) {
        const l = randomInt(2, 15);
        question = `Calcola il volume di un cubo con spigolo ${l} cm`;
        answer = `${l * l * l} cm³`;
        hints = ['Volume cubo = spigolo³'];
      } else {
        const l = randomInt(2, 10);
        const larg = randomInt(2, 10);
        const h = randomInt(2, 10);
        question = `Calcola il volume di un parallelepipedo con dimensioni ${l} cm, ${larg} cm e ${h} cm`;
        answer = `${l * larg * h} cm³`;
        hints = ['Volume parallelepipedo = lunghezza × larghezza × altezza'];
      }

    } else if (difficulty === DIFFICULTY.MID) {
      const areaBase = randomInt(2, 20) * 3;
      const h = randomInt(2, 15);
      const volume = (areaBase * h) / 3;
      question = `Calcola il volume di una piramide con area di base ${areaBase} cm² e altezza ${h} cm`;
      answer = `${volume} cm³`;
      hints = ['Volume piramide = (Area di base × altezza) / 3'];

    } else {
      const volume = randomInt(2, 20);
      const pesoSpecifico = randomChoice([1, 2, 3, 5, 7, 8, 10, 11]);
      const massa = volume * pesoSpecifico;
      question = `Un oggetto ha volume ${volume} cm³ ed e fatto di un materiale con peso specifico ${pesoSpecifico} g/cm³. Qual e la sua massa?`;
      answer = `${massa} g`;
      hints = ['massa = volume × peso specifico'];
    }

    exercises.push(makeExercise(topicId, i, { question, answer, difficulty, hints, type: 'calcolo', generator: 'generatePoliedriVolumeExercises' }));
  }

  return exercises;
}

// ============================================================================
// FUNZIONE DI ESPORTAZIONE PRINCIPALE
// ============================================================================

export function generateGrade8SpazioEFigureExercises(topicId, difficulty = DIFFICULTY.LOW, count = 10) {
  const topicGenerators = {
    'grado8_spazio_circonferenza_cerchio': generateCirconferenzaCerchioExercises,
    'grado8_spazio_archi_settori': generateArchiSettoriExercises,
    'grado8_spazio_solidi_rotazione': generateSolidiRotazioneExercises,
    'grado8_spazio_poliedri_volume': generatePoliedriVolumeExercises
  };

  const generator = topicGenerators[topicId];

  if (generator) {
    return generator(topicId, difficulty, count);
  }

  console.warn(`Nessun generatore trovato per l'argomento: ${topicId}`);
  return generateCirconferenzaCerchioExercises(topicId, difficulty, count);
}
