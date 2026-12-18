/**
 * Generatori di Esercizi per Grado 9 - Nucleo Spazio e Figure (Geometria Euclidea)
 * Basato sul programma ministeriale italiano (Scuola Secondaria di Secondo Grado)
 *
 * Argomenti coperti:
 * - Congruenza dei triangoli
 * - Rette parallele e trasversale
 * - Quadrilateri
 * - Fondamenti di geometria razionale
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
// GENERATORE: CONGRUENZA DEI TRIANGOLI
// ============================================================================

export function generateCongruenzaTriangoliExercises(topicId, difficulty = DIFFICULTY.LOW, count = 10) {
  const exercises = [];

  for (let i = 0; i < count; i++) {
    let question, answer, hints;

    if (difficulty === DIFFICULTY.LOW) {
      const criteri = [
        { desc: 'due lati e l\'angolo tra essi compreso', criterio: 'primo criterio' },
        { desc: 'due angoli e il lato tra essi compreso', criterio: 'secondo criterio' },
        { desc: 'tre lati', criterio: 'terzo criterio' }
      ];
      const scelta = randomChoice(criteri);
      question = `Se due triangoli hanno rispettivamente uguali ${scelta.desc}, quale criterio di congruenza si applica?`;
      answer = scelta.criterio;
      hints = ['Primo criterio: due lati e l\'angolo compreso. Secondo: due angoli e il lato compreso. Terzo: tre lati'];

    } else if (difficulty === DIFFICULTY.MID) {
      const lato = randomInt(3, 20);
      question = `Il triangolo ABC e congruente al triangolo DEF. Se AB = ${lato} cm, quanto misura il lato corrispondente DE?`;
      answer = `${lato} cm`;
      hints = ['In triangoli congruenti, i lati corrispondenti sono uguali'];

    } else {
      const angoloAlVertice = randomInt(10, 70) * 2;
      const angoloAllaBase = (180 - angoloAlVertice) / 2;
      question = `Un triangolo isoscele ha l'angolo al vertice di ${angoloAlVertice}°. Quanto misura ciascun angolo alla base? (gli angoli alla base di un triangolo isoscele sono congruenti)`;
      answer = `${angoloAllaBase}°`;
      hints = ['La somma degli angoli interni e 180°: sottrai l\'angolo al vertice e dividi per 2'];
    }

    exercises.push(makeExercise(topicId, i, { question, answer, difficulty, hints, generator: 'generateCongruenzaTriangoliExercises' }));
  }

  return exercises;
}

// ============================================================================
// GENERATORE: RETTE PARALLELE E TRASVERSALE
// ============================================================================

export function generateRetteParalleleExercises(topicId, difficulty = DIFFICULTY.LOW, count = 10) {
  const exercises = [];

  for (let i = 0; i < count; i++) {
    let question, answer, hints;

    if (difficulty === DIFFICULTY.LOW) {
      const angolo = randomInt(20, 160);
      question = `Due rette parallele sono tagliate da una trasversale. Un angolo misura ${angolo}°. Quanto misura il suo angolo corrispondente?`;
      answer = `${angolo}°`;
      hints = ['Gli angoli corrispondenti tra rette parallele tagliate da una trasversale sono congruenti'];

    } else if (difficulty === DIFFICULTY.MID) {
      const useAlterni = randomChoice([true, false]);
      const angolo = randomInt(20, 160);
      if (useAlterni) {
        question = `Due rette parallele sono tagliate da una trasversale. Un angolo misura ${angolo}°. Quanto misura il suo angolo alterno interno?`;
        answer = `${angolo}°`;
        hints = ['Gli angoli alterni interni tra rette parallele sono congruenti'];
      } else {
        question = `Due rette parallele sono tagliate da una trasversale. Un angolo misura ${angolo}°. Quanto misura il suo angolo coniugato interno (dallo stesso lato della trasversale)?`;
        answer = `${180 - angolo}°`;
        hints = ['Gli angoli coniugati interni tra rette parallele sono supplementari (la somma e 180°)'];
      }

    } else {
      const a1 = randomInt(20, 80);
      const a2 = randomInt(20, 80);
      question = `In un triangolo, due angoli interni non adiacenti misurano ${a1}° e ${a2}°. Quanto misura l'angolo esterno al terzo vertice? (teorema dell'angolo esterno)`;
      answer = `${a1 + a2}°`;
      hints = ['Un angolo esterno di un triangolo e uguale alla somma dei due angoli interni non adiacenti'];
    }

    exercises.push(makeExercise(topicId, i, { question, answer, difficulty, hints, type: 'calcolo', generator: 'generateRetteParalleleExercises' }));
  }

  return exercises;
}

// ============================================================================
// GENERATORE: QUADRILATERI
// ============================================================================

export function generateQuadrilateriExercises(topicId, difficulty = DIFFICULTY.LOW, count = 10) {
  const exercises = [];

  for (let i = 0; i < count; i++) {
    let question, answer, hints;

    if (difficulty === DIFFICULTY.LOW) {
      const angolo = randomInt(30, 150);
      const askOpposto = randomChoice([true, false]);
      if (askOpposto) {
        question = `In un parallelogramma un angolo misura ${angolo}°. Quanto misura l'angolo opposto?`;
        answer = `${angolo}°`;
        hints = ['In un parallelogramma gli angoli opposti sono congruenti'];
      } else {
        question = `In un parallelogramma un angolo misura ${angolo}°. Quanto misura l'angolo adiacente (consecutivo)?`;
        answer = `${180 - angolo}°`;
        hints = ['In un parallelogramma gli angoli consecutivi sono supplementari (somma 180°)'];
      }

    } else if (difficulty === DIFFICULTY.MID) {
      const useRettangolo = randomChoice([true, false]);
      if (useRettangolo) {
        const diag = randomInt(10, 40);
        question = `In un rettangolo, una diagonale misura ${diag} cm. Quanto misura l'altra diagonale? (le diagonali del rettangolo sono congruenti)`;
        answer = `${diag} cm`;
        hints = ['Le due diagonali di un rettangolo sono sempre congruenti'];
      } else {
        const semiDiag = randomInt(5, 20);
        question = `In un rombo, le diagonali si dimezzano vicendevolmente nel punto di intersezione. Se meta di una diagonale misura ${semiDiag} cm, quanto misura la diagonale intera?`;
        answer = `${semiDiag * 2} cm`;
        hints = ['Le diagonali di un rombo si dimezzano scambievolmente: la diagonale intera e il doppio della meta'];
      }

    } else {
      const quadrilateri = [
        { desc: 'ha quattro lati congruenti e quattro angoli retti', nome: 'quadrato' },
        { desc: 'ha i lati opposti paralleli e congruenti, ma angoli non retti', nome: 'parallelogramma' },
        { desc: 'ha quattro angoli retti ma i lati non tutti congruenti', nome: 'rettangolo' },
        { desc: 'ha quattro lati congruenti ma angoli non retti', nome: 'rombo' },
        { desc: 'ha solo una coppia di lati paralleli', nome: 'trapezio' }
      ];
      const scelta = randomChoice(quadrilateri);
      question = `Quale quadrilatero ${scelta.desc}?`;
      answer = scelta.nome;
      hints = ['Ripassa le proprieta di quadrato, rettangolo, rombo, parallelogramma e trapezio'];
    }

    exercises.push(makeExercise(topicId, i, { question, answer, difficulty, hints, generator: 'generateQuadrilateriExercises' }));
  }

  return exercises;
}

// ============================================================================
// GENERATORE: FONDAMENTI DI GEOMETRIA RAZIONALE
// ============================================================================

export function generateFondamentiGeometriaExercises(topicId, difficulty = DIFFICULTY.LOW, count = 10) {
  const exercises = [];

  for (let i = 0; i < count; i++) {
    let question, answer, hints;

    if (difficulty === DIFFICULTY.LOW) {
      const domande = [
        { q: 'Come si chiama una proposizione che si accetta senza dimostrazione?', a: 'assioma' },
        { q: 'Come si chiama una proposizione che viene dimostrata a partire da assiomi e definizioni?', a: 'teorema' },
        { q: 'Come si chiama la parte di un teorema che elenca le condizioni note?', a: 'ipotesi' },
        { q: 'Come si chiama la parte di un teorema che va dimostrata?', a: 'tesi' }
      ];
      const scelta = randomChoice(domande);
      question = scelta.q;
      answer = scelta.a;
      hints = ['Ripassa il significato di assioma, teorema, ipotesi e tesi'];

    } else if (difficulty === DIFFICULTY.MID) {
      const domande = [
        { q: 'Secondo il V postulato di Euclide, per un punto esterno a una retta quante rette parallele alla retta data si possono tracciare?', a: 'una' },
        { q: 'Come si chiamano due rette complanari che non si incontrano mai?', a: 'parallele' }
      ];
      const scelta = randomChoice(domande);
      question = scelta.q;
      answer = scelta.a;
      hints = ['Il V postulato di Euclide riguarda l\'unicita della retta parallela'];

    } else {
      const n = randomInt(4, 10);
      question = `Quante diagonali ha un poligono convesso con ${n} lati? (formula: n(n-3)/2)`;
      answer = `${(n * (n - 3)) / 2}`;
      hints = ['Applica la formula n(n-3)/2, dove n e il numero di lati'];
    }

    exercises.push(makeExercise(topicId, i, { question, answer, difficulty, hints, generator: 'generateFondamentiGeometriaExercises' }));
  }

  return exercises;
}

// ============================================================================
// FUNZIONE DI ESPORTAZIONE PRINCIPALE
// ============================================================================

export function generateGrade9SpazioEFigureExercises(topicId, difficulty = DIFFICULTY.LOW, count = 10) {
  const topicGenerators = {
    'grado9_spazio_congruenza_triangoli': generateCongruenzaTriangoliExercises,
    'grado9_spazio_rette_parallele': generateRetteParalleleExercises,
    'grado9_spazio_quadrilateri': generateQuadrilateriExercises,
    'grado9_spazio_fondamenti_geometria': generateFondamentiGeometriaExercises
  };

  const generator = topicGenerators[topicId];

  if (generator) {
    return generator(topicId, difficulty, count);
  }

  console.warn(`Nessun generatore trovato per l'argomento: ${topicId}`);
  return generateCongruenzaTriangoliExercises(topicId, difficulty, count);
}
