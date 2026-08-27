/**
 * Generatori di Esercizi per Grado 6 - Nucleo Spazio e Figure
 * Basato sul programma ministeriale italiano (Scuola Secondaria di Primo Grado)
 *
 * Argomenti coperti:
 * - Enti geometrici fondamentali
 * - Operazioni con i segmenti
 * - Misura degli angoli
 * - Proprieta generali dei poligoni
 * - Triangoli: criteri e proprieta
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
// GENERATORE: ENTI GEOMETRICI FONDAMENTALI
// ============================================================================

export function generateEntiGeometriciExercises(topicId, difficulty = DIFFICULTY.LOW, count = 10) {
  const exercises = [];
  const definizioni = [
    { q: 'Quale ente geometrico ha lunghezza infinita in entrambe le direzioni?', a: 'retta' },
    { q: 'Quale ente geometrico ha lunghezza infinita in una sola direzione, a partire da un\'origine?', a: 'semiretta' },
    { q: 'Quale ente geometrico e delimitato da due estremi ed ha lunghezza finita?', a: 'segmento' },
    { q: 'Quale ente geometrico non ha ne lunghezza ne larghezza, e indica solo una posizione?', a: 'punto' },
    { q: 'Come si chiama la superficie che si estende in tutte le direzioni senza limiti, con due dimensioni?', a: 'piano' }
  ];

  for (let i = 0; i < count; i++) {
    let question, answer, hints;

    if (difficulty === DIFFICULTY.LOW) {
      const scelta = randomChoice(definizioni);
      question = scelta.q;
      answer = scelta.a;
      hints = ['Ripassa le definizioni di punto, retta, semiretta, segmento e piano'];

    } else if (difficulty === DIFFICULTY.MID) {
      const n = randomInt(3, 8);
      question = `Su una retta sono segnati ${n} punti distinti. Quanti segmenti diversi si possono individuare?`;
      answer = ((n * (n - 1)) / 2).toString();
      hints = ['Il numero di segmenti tra n punti allineati e n×(n-1)/2'];

    } else {
      const n = randomInt(3, 6);
      question = `Su una retta sono segnati ${n} punti distinti. Quante semirette diverse (con origine in uno dei punti) si possono individuare?`;
      answer = (n * (n - 1)).toString();
      hints = ['Ogni punto puo essere origine di una semiretta verso ciascuno degli altri punti: n × (n-1)'];
    }

    exercises.push(makeExercise(topicId, i, { question, answer, difficulty, hints, generator: 'generateEntiGeometriciExercises' }));
  }

  return exercises;
}

// ============================================================================
// GENERATORE: OPERAZIONI CON I SEGMENTI
// ============================================================================

export function generateSegmentiExercises(topicId, difficulty = DIFFICULTY.LOW, count = 10) {
  const exercises = [];

  for (let i = 0; i < count; i++) {
    let question, answer, hints;

    if (difficulty === DIFFICULTY.LOW) {
      const ab = randomInt(3, 20);
      const cd = randomInt(3, 20);
      question = `Un segmento AB misura ${ab} cm e un segmento CD misura ${cd} cm. Quanto misura AB + CD?`;
      answer = `${ab + cd} cm`;
      hints = ['Somma le due lunghezze'];

    } else if (difficulty === DIFFICULTY.MID) {
      const ab = randomInt(10, 40);
      const cd = randomInt(1, ab - 1);
      question = `Un segmento AB misura ${ab} cm e un segmento CD misura ${cd} cm (CD e minore di AB). Quanto misura AB - CD?`;
      answer = `${ab - cd} cm`;
      hints = ['Sottrai la lunghezza minore da quella maggiore'];

    } else {
      const useMultiplo = randomChoice([true, false]);
      if (useMultiplo) {
        const base = randomInt(2, 15);
        const k = randomInt(2, 5);
        question = `Un segmento AB misura ${base} cm. Quanto misura un segmento ${k} volte piu lungo di AB?`;
        answer = `${base * k} cm`;
        hints = [`Moltiplica ${base} per ${k}`];
      } else {
        const k = randomChoice([2, 3, 4, 5]);
        const result = randomInt(2, 15);
        const total = result * k;
        question = `Un segmento AB misura ${total} cm. Quanto misura 1/${k} di AB?`;
        answer = `${result} cm`;
        hints = [`Dividi ${total} per ${k}`];
      }
    }

    exercises.push(makeExercise(topicId, i, { question, answer, difficulty, hints, type: 'calcolo', generator: 'generateSegmentiExercises' }));
  }

  return exercises;
}

// ============================================================================
// GENERATORE: MISURA DEGLI ANGOLI
// ============================================================================

export function generateAngoliExercises(topicId, difficulty = DIFFICULTY.LOW, count = 10) {
  const exercises = [];

  for (let i = 0; i < count; i++) {
    let question, answer, hints;

    if (difficulty === DIFFICULTY.LOW) {
      const a1 = randomInt(10, 80);
      const a2 = randomInt(10, 80);
      question = `Calcola la somma di due angoli di ${a1}° e ${a2}°`;
      answer = `${a1 + a2}°`;
      hints = ['Somma le due ampiezze in gradi'];

    } else if (difficulty === DIFFICULTY.MID) {
      const useComp = randomChoice([true, false]);
      if (useComp) {
        const a = randomInt(10, 80);
        question = `Qual e l'ampiezza dell'angolo complementare di ${a}°? (la somma con l'angolo dato deve essere 90°)`;
        answer = `${90 - a}°`;
        hints = ['Angolo complementare: la somma dei due angoli e 90°'];
      } else {
        const a = randomInt(10, 170);
        question = `Qual e l'ampiezza dell'angolo supplementare di ${a}°? (la somma con l'angolo dato deve essere 180°)`;
        answer = `${180 - a}°`;
        hints = ['Angolo supplementare: la somma dei due angoli e 180°'];
      }

    } else {
      const g1 = randomInt(10, 60);
      const m1 = randomInt(0, 59);
      const g2 = randomInt(10, 60);
      const m2 = randomInt(0, 59);
      let totMin = m1 + m2;
      let totGrad = g1 + g2;
      if (totMin >= 60) {
        totMin -= 60;
        totGrad += 1;
      }
      question = `Calcola: ${g1}°${m1}' + ${g2}°${m2}' = ___ (formato: gradi°minuti')`;
      answer = `${totGrad}°${totMin}'`;
      hints = ['Somma prima i minuti; se superano 60, riporta 1 grado e sottrai 60 dai minuti'];
    }

    exercises.push(makeExercise(topicId, i, { question, answer, difficulty, hints, type: 'calcolo', generator: 'generateAngoliExercises' }));
  }

  return exercises;
}

// ============================================================================
// GENERATORE: PROPRIETA GENERALI DEI POLIGONI
// ============================================================================

export function generatePoligoniExercises(topicId, difficulty = DIFFICULTY.LOW, count = 10) {
  const exercises = [];

  for (let i = 0; i < count; i++) {
    let question, answer, hints;

    if (difficulty === DIFFICULTY.LOW) {
      const n = randomChoice([3, 4, 5]);
      question = `Quanto misura la somma degli angoli interni di un poligono con ${n} lati?`;
      answer = `${(n - 2) * 180}°`;
      hints = ['La somma degli angoli interni di un poligono si calcola con (n-2) × 180°'];

    } else if (difficulty === DIFFICULTY.MID) {
      const a = randomInt(60, 90);
      const b = randomInt(60, 90);
      const c = randomInt(60, 90);
      const d = 360 - a - b - c;
      question = `Un quadrilatero ha tre angoli interni di ${a}°, ${b}° e ${c}°. Quanto misura il quarto angolo? (la somma degli angoli interni di un quadrilatero e 360°)`;
      answer = `${d}°`;
      hints = ['Sottrai da 360° la somma dei tre angoli noti'];

    } else {
      const n = randomChoice([3, 4, 5, 6, 8, 10]);
      const useEsterno = randomChoice([true, false]);
      if (useEsterno) {
        question = `Quanto misura l'angolo esterno di un poligono regolare con ${n} lati?`;
        answer = `${360 / n}°`;
        hints = ['L\'angolo esterno di un poligono regolare e 360° ÷ n'];
      } else {
        question = `Quanto misura l'angolo interno di un poligono regolare con ${n} lati?`;
        answer = `${((n - 2) * 180) / n}°`;
        hints = ['L\'angolo interno di un poligono regolare e (n-2)×180° ÷ n'];
      }
    }

    exercises.push(makeExercise(topicId, i, { question, answer, difficulty, hints, generator: 'generatePoligoniExercises' }));
  }

  return exercises;
}

// ============================================================================
// GENERATORE: TRIANGOLI - CRITERI E PROPRIETA
// ============================================================================

export function generateTriangoliExercises(topicId, difficulty = DIFFICULTY.LOW, count = 10) {
  const exercises = [];

  for (let i = 0; i < count; i++) {
    let question, answer, hints;

    if (difficulty === DIFFICULTY.LOW) {
      const type = randomChoice(['equilatero', 'isoscele', 'scaleno']);
      let a, b, c;
      if (type === 'equilatero') {
        a = randomInt(3, 15);
        b = a;
        c = a;
      } else if (type === 'isoscele') {
        a = randomInt(5, 12);
        b = a;
        c = randomInt(1, 2 * a - 1);
        while (c === a) c = randomInt(1, 2 * a - 1);
      } else {
        a = randomInt(4, 9);
        b = a + randomInt(1, 5);
        c = a + b - randomInt(1, 3);
      }
      question = `Un triangolo ha i lati di ${a} cm, ${b} cm e ${c} cm. Come si classifica in base ai lati?`;
      answer = type;
      hints = ['Equilatero: tre lati uguali. Isoscele: due lati uguali. Scaleno: tre lati diversi'];

    } else if (difficulty === DIFFICULTY.MID) {
      const a1 = randomInt(20, 70);
      const a2 = randomInt(20, 70);
      const terzo = 180 - a1 - a2;
      question = `In un triangolo, due angoli misurano ${a1}° e ${a2}°. Quanto misura il terzo angolo?`;
      answer = `${terzo}°`;
      hints = ['La somma degli angoli interni di un triangolo e sempre 180°'];

    } else {
      const possible = randomChoice([true, false]);
      let a, b, c;
      if (possible) {
        a = randomInt(4, 9);
        b = a + randomInt(1, 5);
        c = a + b - randomInt(1, 3);
      } else {
        a = randomInt(2, 8);
        b = randomInt(2, 8);
        c = a + b + randomInt(1, 5);
      }
      question = `Con segmenti di ${a} cm, ${b} cm e ${c} cm si puo costruire un triangolo? (verifica la disuguaglianza triangolare: la somma di due lati deve essere maggiore del terzo)`;
      answer = possible ? 'si' : 'no';
      hints = ['Verifica se la somma dei due lati piu corti e maggiore del lato piu lungo'];
    }

    exercises.push(makeExercise(topicId, i, { question, answer, difficulty, hints, generator: 'generateTriangoliExercises' }));
  }

  return exercises;
}

// ============================================================================
// FUNZIONE DI ESPORTAZIONE PRINCIPALE
// ============================================================================

export function generateGrade6SpazioEFigureExercises(topicId, difficulty = DIFFICULTY.LOW, count = 10) {
  const topicGenerators = {
    'grado6_spazio_enti_geometrici': generateEntiGeometriciExercises,
    'grado6_spazio_segmenti': generateSegmentiExercises,
    'grado6_spazio_angoli': generateAngoliExercises,
    'grado6_spazio_poligoni': generatePoligoniExercises,
    'grado6_spazio_triangoli': generateTriangoliExercises
  };

  const generator = topicGenerators[topicId];

  if (generator) {
    return generator(topicId, difficulty, count);
  }

  console.warn(`Nessun generatore trovato per l'argomento: ${topicId}`);
  return generateEntiGeometriciExercises(topicId, difficulty, count);
}
