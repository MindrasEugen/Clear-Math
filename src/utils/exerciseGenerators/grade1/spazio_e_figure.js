/**
 * Generatori di Esercizi per Grado 1 - Nucleo Spazio e Figure
 * Basato sul programma ministeriale italiano
 *
 * Argomenti coperti:
 * - Orientamento nello spazio (sopra/sotto, destra/sinistra, dentro/fuori)
 * - Posizioni e percorsi su reticolati
 * - Forme geometriche semplici (cerchio, quadrato, rettangolo, triangolo)
 */

import { randomInt, randomChoice, shuffleArray } from '../../random.js';
import { DIFFICULTY } from '../../../data/constants.js';

// ============================================================================
// GENERATORE: ORIENTAMENTO NELLO SPAZIO
// ============================================================================

/**
 * Genera esercizi di orientamento spaziale per Grado 1
 *
 * @param {string} topicId - ID dell'argomento
 * @param {string} difficulty - Livello di difficolta ('low', 'mid', 'high')
 * @param {number} count - Numero di esercizi da generare
 * @returns {Array} Array di esercizi generati
 */
export function generateOrientamentoExercises(topicId, difficulty = DIFFICULTY.LOW, count = 10) {
  const exercises = [];

  const relations = [
    { pair: ['sopra', 'sotto'], symbol: '↕' },
    { pair: ['destra', 'sinistra'], symbol: '↔' },
    { pair: ['dentro', 'fuori'], symbol: '⊚' },
    { pair: ['davanti', 'dietro'], symbol: '↦' }
  ];

  const objects = [
    { name: 'palla', article: 'la' },
    { name: 'libro', article: 'il' },
    { name: 'matita', article: 'la' },
    { name: 'scatola', article: 'la' },
    { name: 'bambino', article: 'il' },
    { name: 'cane', article: 'il' },
    { name: 'sedia', article: 'la' },
    { name: 'tavolo', article: 'il' }
  ];

  // La preposizione dipende sia dalla posizione sia dall'articolo dell'oggetto.
  const describePosition = (position, object, blank = false) => {
    const word = blank ? '___' : position;
    const feminine = object.article === 'la';
    if (position === 'destra' || position === 'sinistra') {
      return `a ${word} ${feminine ? 'della' : 'del'} ${object.name}`;
    }
    if (position === 'fuori') {
      return `${word} ${feminine ? 'dalla' : 'dal'} ${object.name}`;
    }
    if (position === 'davanti') {
      return `${word} ${feminine ? 'alla' : 'al'} ${object.name}`;
    }
    return `${word} ${object.article} ${object.name}`;
  };
  const subject = object => `${object.article} ${object.name}`;
  const subjectAtStart = object => `${object.article[0].toUpperCase()}${object.article.slice(1)} ${object.name}`;
  const rispetto = object => `${object.article === 'la' ? 'alla' : 'al'} ${object.name}`;
  const table = objects.find(object => object.name === 'tavolo');
  const box = objects.find(object => object.name === 'scatola');
  const smallObjects = objects.filter(object => ['palla', 'libro', 'matita'].includes(object.name));
  const nonContainerRelations = relations.filter(relation => !relation.pair.includes('dentro'));

  for (let i = 0; i < count; i++) {
    let question, answer, hints, options;

    if (difficulty === DIFFICULTY.LOW) {
      // Livello LOW: Identificazione singola
      const variant = randomChoice(['diretto', 'multipla', 'vero_falso']);
      const rel = randomChoice(variant === 'diretto' ? nonContainerRelations : relations);
      const isContainer = rel.pair.includes('dentro');
      const obj1 = randomChoice(isContainer ? smallObjects : objects);
      const obj2 = isContainer ? box : randomChoice(objects.filter(o => o !== obj1));
      const position = randomChoice(rel.pair);

      switch (variant) {
        case 'diretto': {
          const opposite = rel.pair.find(p => p !== position);
          question = `${subjectAtStart(obj2)} è ${describePosition(opposite, obj1)}. Allora ${subject(obj1)} è ${describePosition(position, obj2, true)}.`;
          answer = position;
          hints = [`Pensa alle posizioni relative: ${rel.pair.join(' o ')}`];
          break;
        }
        case 'multipla': {
          question = `${subjectAtStart(obj1)} è ${describePosition(position, obj2)}. Quale parola descrive questa posizione?`;
          answer = position;
          options = rel.pair.map(p => ({ id: p, label: p, correct: p === position }));
          hints = [`Scegli tra: ${rel.pair.join(' o ')}`];
          break;
        }
        case 'vero_falso': {
          const isTrue = randomInt(0, 1) === 0;
          const opposite = rel.pair.find(p => p !== position);
          const claimed = isTrue ? position : opposite;
          question = `${subjectAtStart(obj1)} è ${describePosition(position, obj2)}. È vero che ${subject(obj1)} è ${describePosition(claimed, obj2)}?`;
          answer = isTrue ? 'vero' : 'falso';
          options = [
            { id: 'vero', label: 'vero', correct: isTrue },
            { id: 'falso', label: 'falso', correct: !isTrue }
          ];
          hints = [`Confronta la posizione descritta con quella della domanda`];
          break;
        }
      }

    } else if (difficulty === DIFFICULTY.MID) {
      // Livello MID: Descrizione di scene e relazione inversa
      const variant = randomChoice(['diretto', 'inverso']);
      const rel = randomChoice(variant === 'inverso' ? nonContainerRelations : relations);
      const isContainer = rel.pair.includes('dentro');
      const reference = isContainer ? box : table;
      const obj = randomChoice(isContainer ? smallObjects : objects.filter(o => o !== table));
      const position = randomChoice(rel.pair);

      switch (variant) {
        case 'diretto': {
          question = `Se ${subject(obj)} è ${describePosition(position, reference)}, dove si trova rispetto ${rispetto(reference)}?`;
          answer = position;
          hints = [`La posizione relativa è ${rel.pair.join(' o ')}`];
          break;
        }
        case 'inverso': {
          const opposite = rel.pair.find(p => p !== position);
          question = `Se ${subject(obj)} è ${describePosition(position, table)}, il tavolo è ${describePosition(opposite, obj, true)}.`;
          answer = opposite;
          hints = [`Se A è ${position} B, allora B è ${opposite} A`];
          break;
        }
      }

    } else {
      // Livello HIGH: Catena di due relazioni della stessa coppia (transitiva)
      const variant = randomChoice(['catena_transitiva', 'catena_vero_falso']);
      const rel = randomChoice(nonContainerRelations);
      const obj1 = randomChoice(objects);
      const obj2 = randomChoice(objects.filter(o => o !== obj1));
      const obj3 = randomChoice(objects.filter(o => o !== obj1 && o !== obj2));
      const direction = randomChoice(rel.pair);
      const opposite = rel.pair.find(p => p !== direction);

      switch (variant) {
        case 'catena_transitiva': {
          question = `${subjectAtStart(obj1)} è ${describePosition(direction, obj2)}. ${subjectAtStart(obj2)} è ${describePosition(direction, obj3)}. Dove si trova ${subject(obj1)} rispetto ${rispetto(obj3)}?`;
          answer = direction;
          hints = [`Se la stessa relazione si ripete due volte nella stessa direzione, vale anche tra il primo e il terzo oggetto`];
          break;
        }
        case 'catena_vero_falso': {
          const isTrue = randomInt(0, 1) === 0;
          const claimed = isTrue ? direction : opposite;
          question = `${subjectAtStart(obj1)} è ${describePosition(direction, obj2)}. ${subjectAtStart(obj2)} è ${describePosition(direction, obj3)}. È vero che ${subject(obj1)} è ${describePosition(claimed, obj3)}?`;
          answer = isTrue ? 'vero' : 'falso';
          options = [
            { id: 'vero', label: 'vero', correct: isTrue },
            { id: 'falso', label: 'falso', correct: !isTrue }
          ];
          hints = [`Segui la catena delle relazioni fino in fondo`];
          break;
        }
      }
    }

    const exercise = {
      id: `exercise_${topicId}_${i}_${Date.now()}`,
      topicId: topicId,
      type: options ? 'multipla' : 'aperta',
      question: question,
      answer: { type: options ? 'multiple_choice' : 'string', value: answer },
      difficulty: difficulty,
      points: difficulty === DIFFICULTY.LOW ? 1 : difficulty === DIFFICULTY.MID ? 2 : 3,
      estimatedTime: 2,
      hints: hints || [],
      solution: `La risposta corretta è: ${answer}`,
      metadata: {
        author: 'ClearMath Generator',
        createdAt: new Date().toISOString(),
        version: '1.0',
        generator: 'generateOrientamentoExercises',
        seed: randomInt(1000, 9999)
      }
    };

    if (options) {
      exercise.options = options;
    }

    exercises.push(exercise);
  }

  return exercises;
}

// ============================================================================
// GENERATORE: POSIZIONI E PERCORSI
// ============================================================================

/**
 * Genera esercizi di posizioni e percorsi per Grado 1
 */
export function generatePosizioniExercises(topicId, difficulty = DIFFICULTY.LOW, count = 10) {
  const exercises = [];

  for (let i = 0; i < count; i++) {
    let question, answer, hints;

    if (difficulty === DIFFICULTY.LOW) {
      // Livello LOW: Posizione singola su griglia
      const variant = randomChoice(['posizione', 'totale_caselle', 'righe_sopra']);
      const rows = randomInt(3, 5);
      const cols = randomInt(3, 5);
      const row = randomInt(1, rows);
      const col = randomInt(1, cols);

      switch (variant) {
        case 'posizione': {
          question = `Su una griglia ${rows}x${cols}, in quale posizione si trova l'oggetto in riga ${row}, colonna ${col}?`;
          answer = `Riga ${row}, Colonna ${col}`;
          hints = [`Conta le righe dall'alto e le colonne da sinistra`];
          break;
        }
        case 'totale_caselle': {
          question = `Una griglia ha ${rows} righe e ${cols} colonne. Quante caselle ci sono in totale?`;
          answer = (rows * cols).toString();
          hints = [`Moltiplica il numero di righe per il numero di colonne`];
          break;
        }
        case 'righe_sopra': {
          question = `Un oggetto si trova in riga ${row} su una griglia di ${rows} righe. Quante righe ci sono sopra di lui?`;
          answer = (row - 1).toString();
          hints = [`Conta le righe prima della riga ${row}`];
          break;
        }
      }

    } else if (difficulty === DIFFICULTY.MID) {
      // Livello MID: Percorso su griglia con posizione finale calcolata
      const variant = randomChoice(['posizione_finale', 'conta_passi']);
      const directions = ['su', 'giu', 'destra', 'sinistra'];
      const steps = randomInt(3, 5);
      const path = Array.from({ length: steps }, () => randomChoice(directions));

      switch (variant) {
        case 'posizione_finale': {
          let dRow = 0, dCol = 0;
          path.forEach(d => {
            if (d === 'su') dRow -= 1;
            else if (d === 'giu') dRow += 1;
            else if (d === 'destra') dCol += 1;
            else if (d === 'sinistra') dCol -= 1;
          });
          question = `Parti dal punto (0,0) e segui questo percorso: ${path.join(' → ')}. In quale posizione (riga, colonna) ti trovi alla fine?`;
          answer = `(${dRow}, ${dCol})`;
          hints = [`Su/giù cambiano la riga, destra/sinistra cambiano la colonna`];
          break;
        }
        case 'conta_passi': {
          const target = randomChoice(directions);
          const occurrences = path.filter(d => d === target).length;
          question = `Nel percorso ${path.join(' → ')}, quante volte compare il movimento "${target}"?`;
          answer = occurrences.toString();
          hints = [`Conta quante volte vedi la parola "${target}" nel percorso`];
          break;
        }
      }

    } else {
      // Livello HIGH: Percorso minimo tra due punti su griglia
      const variant = randomChoice(['percorso_minimo', 'distanza']);
      const size = randomInt(4, 6);
      const startRow = randomInt(1, size);
      const startCol = randomInt(1, size);
      const endRow = randomInt(1, size);
      const endCol = randomInt(1, size);
      const rowDiff = endRow - startRow;
      const colDiff = endCol - startCol;

      switch (variant) {
        case 'percorso_minimo': {
          const verticalSteps = rowDiff !== 0 ? Array(Math.abs(rowDiff)).fill(rowDiff > 0 ? 'giu' : 'su') : [];
          const horizontalSteps = colDiff !== 0 ? Array(Math.abs(colDiff)).fill(colDiff > 0 ? 'destra' : 'sinistra') : [];
          const fullPath = [...verticalSteps, ...horizontalSteps];
          question = `In una griglia ${size}x${size}, trovi l'oggetto in (${startRow},${startCol}) e vuoi raggiungere (${endRow},${endCol}). Quale percorso devi fare (un passo alla volta)?`;
          answer = fullPath.length > 0 ? fullPath.join(', ') : 'nessun movimento';
          hints = [`Calcola prima la differenza di riga, poi quella di colonna`];
          break;
        }
        case 'distanza': {
          const distance = Math.abs(rowDiff) + Math.abs(colDiff);
          question = `In una griglia ${size}x${size}, quanti passi minimi servono per andare da (${startRow},${startCol}) a (${endRow},${endCol}), muovendoti solo su, giù, destra o sinistra?`;
          answer = distance.toString();
          hints = [`Somma la differenza di riga e la differenza di colonna, prese in valore assoluto`];
          break;
        }
      }
    }

    exercises.push({
      id: `exercise_${topicId}_${i}_${Date.now()}`,
      topicId: topicId,
      type: 'aperta',
      question: question,
      answer: { type: 'string', value: answer },
      difficulty: difficulty,
      points: difficulty === DIFFICULTY.LOW ? 2 : difficulty === DIFFICULTY.MID ? 3 : 4,
      estimatedTime: 3,
      hints: hints || [],
      solution: `La risposta corretta è: ${answer}`,
      metadata: {
        author: 'ClearMath Generator',
        createdAt: new Date().toISOString(),
        version: '1.0',
        generator: 'generatePosizioniExercises',
        seed: randomInt(1000, 9999)
      }
    });
  }

  return exercises;
}

// ============================================================================
// GENERATORE: FORME GEOMETRICHE SEMPLICI
// ============================================================================

/**
 * Genera esercizi di riconoscimento forme geometriche per Grado 1
 */
export function generateFormeExercises(topicId, difficulty = DIFFICULTY.LOW, count = 10) {
  const exercises = [];

  const shapes = [
    { id: 'cerchio', name: 'cerchio', sides: 0, description: 'Rotondo, senza angoli', clue: '0 lati ed è rotonda' },
    { id: 'quadrato', name: 'quadrato', sides: 4, description: '4 lati uguali, 4 angoli retti', clue: '4 lati tutti uguali e 4 angoli retti' },
    { id: 'rettangolo', name: 'rettangolo', sides: 4, description: '4 lati, due lunghi e due corti, 4 angoli retti', clue: '4 lati, due lunghi e due corti, e 4 angoli retti' },
    { id: 'triangolo', name: 'triangolo', sides: 3, description: '3 lati, 3 angoli', clue: '3 lati' }
  ];

  const colors = ['rosso', 'blu', 'verde', 'giallo', 'arancione', 'viola'];

  for (let i = 0; i < count; i++) {
    let question, answer, hints, options;

    if (difficulty === DIFFICULTY.LOW) {
      // Livello LOW: Riconoscimento singola forma
      const variant = randomChoice(['descrizione', 'conta_lati']);
      const shape = randomChoice(shapes);

      switch (variant) {
        case 'descrizione': {
          question = `Quale forma è questa? <br /> <b>${shape.description}</b>`;
          answer = shape.name;
          hints = [`Pensa alle forme geometriche di base`];
          break;
        }
        case 'conta_lati': {
          question = `Quanti lati ha un ${shape.name}?`;
          answer = shape.sides.toString();
          hints = [`Pensa alla forma del ${shape.name} e conta i suoi lati`];
          break;
        }
      }

    } else if (difficulty === DIFFICULTY.MID) {
      // Livello MID: Scelta multipla con descrizione
      const shape = randomChoice(shapes);
      const allShapes = [...shapes];

      question = `Quale forma ha ${shape.clue}?`;
      answer = shape.name;

      options = shuffleArray(allShapes.map(s => ({
        id: s.id,
        label: s.name,
        correct: s.id === shape.id
      })));
      hints = [`Osserva i lati e le altre caratteristiche di ogni forma`];

    } else {
      // Livello HIGH: Classificazione e verifica
      const variant = randomChoice(['colore_lati', 'vero_falso']);
      const shape = randomChoice(shapes);

      switch (variant) {
        case 'colore_lati': {
          const color = randomChoice(colors);
          question = `Hai una forma di colore ${color} che ha ${shape.clue}. Che forma è?`;
          answer = shape.name;
          hints = [`Il colore non è rilevante, osserva le caratteristiche della forma`];
          break;
        }
        case 'vero_falso': {
          const isTrue = randomInt(0, 1) === 0;
          const claimedShape = isTrue
            ? shape
            : randomChoice(shapes.filter(s => s.id !== shape.id && s.sides !== shape.sides));
          question = `Una forma ha ${shape.clue}. È vero che si tratta di un ${claimedShape.name}?`;
          answer = isTrue ? 'vero' : 'falso';
          options = [
            { id: 'vero', label: 'vero', correct: isTrue },
            { id: 'falso', label: 'falso', correct: !isTrue }
          ];
          hints = [`Confronta le caratteristiche indicate con quelle della forma proposta`];
          break;
        }
      }
    }

    const exercise = {
      id: `exercise_${topicId}_${i}_${Date.now()}`,
      topicId: topicId,
      type: options ? 'multipla' : 'aperta',
      question: question,
      answer: {
        type: options ? 'multiple_choice' : 'string',
        value: answer
      },
      difficulty: difficulty,
      points: difficulty === DIFFICULTY.LOW ? 1 : difficulty === DIFFICULTY.MID ? 2 : 3,
      estimatedTime: 2,
      hints: hints || [],
      solution: `La risposta corretta è: ${answer}`,
      metadata: {
        author: 'ClearMath Generator',
        createdAt: new Date().toISOString(),
        version: '1.0',
        generator: 'generateFormeExercises',
        seed: randomInt(1000, 9999)
      }
    };

    if (options) {
      exercise.options = options;
    }

    exercises.push(exercise);
  }

  return exercises;
}

// ============================================================================
// FUNZIONE DI ESPORTAZIONE PRINCIPALE
// ============================================================================

/**
 * Genera esercizi per il nucleo Spazio e Figure del Grado 1
 *
 * @param {string} topicId - ID specifico dell'argomento
 * @param {string} difficulty - Livello di difficolta
 * @param {number} count - Numero di esercizi da generare
 * @returns {Array} Array di esercizi generati
 */
export function generateGrade1SpazioEFigureExercises(topicId, difficulty = DIFFICULTY.LOW, count = 10) {
  // Mappa argomenti -> generatori
  const topicGenerators = {
    'grado1_spazio_orientamento': generateOrientamentoExercises,
    'grado1_spazio_posizioni': generatePosizioniExercises,
    'grado1_spazio_forme': generateFormeExercises
  };

  const generator = topicGenerators[topicId];

  if (generator) {
    return generator(topicId, difficulty, count);
  }

  // Se argomento non trovato, genera esercizi generici
  console.warn(`Nessun generatore trovato per l'argomento Spazio e Figure: ${topicId}`);
  return generateOrientamentoExercises(topicId, difficulty, count);
}
