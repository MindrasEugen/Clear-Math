/**
 * Generatori di Esercizi per Grado 1 - Nucleo Relazioni e Funzioni
 * Basato sul programma ministeriale italiano
 *
 * Argomenti coperti:
 * - Classificazione di oggetti
 * - Ordinamento per grandezze
 * - Connettivi logici (E, NON)
 */

import { randomInt, randomChoice } from '../../random.js';
import { DIFFICULTY } from '../../../data/constants.js';
import { createExerciseFactory } from '../../makeExercise.js';

// Costruzione comune degli esercizi (Tappa 19): qui solo le differenze di questo file
const makeExercise = createExerciseFactory({ estimatedTime: 3 });

// ============================================================================
// GENERATORE: CLASSIFICAZIONE
// ============================================================================

/**
 * Genera esercizi di classificazione per Grado 1
 *
 * @param {string} topicId - ID dell'argomento
 * @param {string} difficulty - Livello di difficolta ('low', 'mid', 'high')
 * @param {number} count - Numero di esercizi da generare
 * @returns {Array} Array di esercizi generati
 */
export function generateClassificazioneExercises(topicId, difficulty = DIFFICULTY.LOW, count = 10) {
  const exercises = [];

  const colors = ['rosso', 'blu', 'verde', 'giallo', 'arancione'];
  const shapes = ['cerchio', 'quadrato', 'triangolo', 'rettangolo'];
  // Allineate al genere femminile gia' usato nei dati HIGH (es. "palla rossa piccola")
  const sizes = ['piccola', 'medio', 'grande'];
  const feminineColor = color => ({ rosso: 'rossa', giallo: 'gialla' }[color] || color);
  const pluralColor = color => ({ rosso: 'rosse', blu: 'blu', verde: 'verdi', giallo: 'gialle', arancione: 'arancioni' }[color]);
  const pluralShape = shape => ({ cerchio: 'cerchi', quadrato: 'quadrati', triangolo: 'triangoli', rettangolo: 'rettangoli' }[shape]);

  for (let i = 0; i < count; i++) {
    let question, answer, hints, template;

    if (difficulty === DIFFICULTY.LOW) {
      // Livello LOW: Classificazione per colore
      const variant = randomChoice(['quali_sono', 'quanti_non_sono']);
      const color = randomChoice(colors);
      const objects = [
        { name: 'palla', color: randomChoice(colors) },
        { name: 'matita', color: randomChoice(colors) },
        { name: 'libro', color: randomChoice(colors) },
        { name: 'scatola', color: color }
      ];
      const describedObjects = objects.map(o => `${o.name} ${o.name === 'libro' ? o.color : feminineColor(o.color)}`).join(', ');

      switch (variant) {
        case 'quali_sono': {
          question = `Quali oggetti sono di colore ${color}? <br /> ${describedObjects}`;
          answer = objects.filter(o => o.color === color).map(o => o.name).join(', ');
          hints = [`Guarda il colore di ogni oggetto`];
          template = {
            key: 'grado1.relazioni.classificazione.low_quali_sono',
            family: 'classificazione',
            params: { color, objects }
          };
          break;
        }
        case 'quanti_non_sono': {
          question = `Quanti oggetti NON sono di colore ${color}? <br /> ${describedObjects}`;
          answer = objects.filter(o => o.color !== color).length.toString();
          hints = [`Conta gli oggetti che hanno un colore diverso da ${color}`];
          template = {
            key: 'grado1.relazioni.classificazione.quanti_non_sono',
            family: 'classificazione',
            params: { color, objects }
          };
          break;
        }
      }

    } else if (difficulty === DIFFICULTY.MID) {
      // Livello MID: Classificazione per più criteri
      const variant = randomChoice(['quali_hanno', 'quanti_hanno']);
      const criteria = randomChoice(['colore', 'forma']);
      const value = criteria === 'colore' ? randomChoice(colors) : randomChoice(shapes);

      const objects = Array.from({ length: 4 }, () => ({
        color: randomChoice(colors),
        shape: randomChoice(shapes)
      }));
      const describedObjects = objects.map(o => `${o.shape} ${o.color}`).join(', ');
      const matchingObjects = objects.filter(o => o[criteria === 'colore' ? 'color' : 'shape'] === value);
      const criterion = criteria === 'colore' ? pluralColor(value) : pluralShape(value);

      switch (variant) {
        case 'quali_hanno': {
          question = `Quali figure sono ${criterion}? <br /> ${describedObjects}`;
          answer = matchingObjects.map(o => `${o.shape} ${o.color}`).join(', ') || 'nessuna';
          hints = [`Controlla il ${criteria} di ogni figura`];
          template = {
            key: 'grado1.relazioni.classificazione.quali_hanno',
            family: 'classificazione',
            params: { criteria, value, objects }
          };
          break;
        }
        case 'quanti_hanno': {
          question = `Quante figure sono ${criterion}? <br /> ${describedObjects}`;
          answer = matchingObjects.length.toString();
          hints = [`Conta le figure che hanno ${criteria} ${value}`];
          template = {
            key: 'grado1.relazioni.classificazione.quanti_hanno',
            family: 'classificazione',
            params: { criteria, value, objects }
          };
          break;
        }
      }

    } else {
      // Livello HIGH: Classificazione per due criteri
      const variant = randomChoice(['quali_sono', 'quanti_sono']);
      const color = randomChoice(colors);
      const size = randomChoice(sizes);
      const objectColor = { rosso: 'rossi', blu: 'blu', verde: 'verdi', giallo: 'gialli', arancione: 'arancioni' }[color];
      const objectSize = { piccola: 'piccoli', medio: 'medi', grande: 'grandi' }[size];

      const objects = [
        { name: 'palla rossa piccola', color: 'rosso', size: 'piccola' },
        { name: 'palla blu grande', color: 'blu', size: 'grande' },
        { name: 'cubo verde medio', color: 'verde', size: 'medio' },
        { name: 'palla rossa grande', color: 'rosso', size: 'grande' }
      ];

      switch (variant) {
        case 'quali_sono': {
          question = `Quali oggetti sono ${objectColor} e ${objectSize}? <br /> ${objects.map(o => o.name).join(', ')}`;
          answer = objects.filter(o => o.color === color && o.size === size).map(o => o.name).join(', ') || 'nessuno';
          hints = [`L'oggetto deve soddisfare ENTRAMBI i criteri`];
          template = {
            key: 'grado1.relazioni.classificazione.high_quali_sono',
            family: 'classificazione',
            params: { color, size }
          };
          break;
        }
        case 'quanti_sono': {
          question = `Quanti oggetti sono ${objectColor} e ${objectSize}? <br /> ${objects.map(o => o.name).join(', ')}`;
          answer = objects.filter(o => o.color === color && o.size === size).length.toString();
          hints = [`Conta gli oggetti che soddisfano ENTRAMBI i criteri`];
          template = {
            key: 'grado1.relazioni.classificazione.quanti_sono',
            family: 'classificazione',
            params: { color, size }
          };
          break;
        }
      }
    }

    exercises.push(makeExercise(topicId, i, {
      question,
      answer,
      difficulty,
      hints,
      estimatedTime: 2,
      points: [1, 2, 3],
      generator: 'generateClassificazioneExercises',
      template
    }));
  }

  return exercises;
}

// ============================================================================
// GENERATORE: ORDINAMENTO
// ============================================================================

/**
 * Genera esercizi di ordinamento per Grado 1
 */
export function generateOrdinamentoExercises(topicId, difficulty = DIFFICULTY.LOW, count = 10) {
  const exercises = [];

  for (let i = 0; i < count; i++) {
    let question, answer, hints, template;

    if (difficulty === DIFFICULTY.LOW) {
      // Livello LOW: Ordinamento di 3 numeri
      const variant = randomChoice(['ordina_crescente', 'trova_piccolo']);
      const numbers = Array.from({ length: 3 }, () => randomInt(1, 10));

      switch (variant) {
        case 'ordina_crescente': {
          question = `Ordina questi numeri dal più piccolo al più grande: ${numbers.join(', ')}`;
          const sorted = [...numbers].sort((a, b) => a - b);
          answer = sorted.join(', ');
          hints = [`Trova il numero più piccolo, poi quello medio, poi il più grande`];
          template = {
            key: 'grado1.relazioni.ordinamento.ordina_crescente',
            family: 'confronto',
            params: { numbers }
          };
          break;
        }
        case 'trova_piccolo': {
          question = `Qual è il numero più piccolo tra questi: ${numbers.join(', ')}?`;
          answer = Math.min(...numbers).toString();
          hints = [`Confronta i numeri a coppie per trovare il più piccolo`];
          template = {
            key: 'grado1.relazioni.ordinamento.trova_piccolo',
            family: 'confronto',
            params: { numbers }
          };
          break;
        }
      }

    } else if (difficulty === DIFFICULTY.MID) {
      // Livello MID: Ordinamento di oggetti per lunghezza (lunghezze indicate in cm)
      const variant = randomChoice(['ordina_lunghezza', 'trova_estremo']);
      const objects = ['matita', 'righello', 'penna', 'libro', 'quaderno'];
      const lengths = objects.map(() => randomInt(5, 20));
      const paired = objects.map((obj, idx) => ({ name: obj, length: lengths[idx] }));
      const desc = paired.map(o => `${o.name} (${o.length} cm)`).join(', ');

      switch (variant) {
        case 'ordina_lunghezza': {
          const sorted = [...paired].sort((a, b) => a.length - b.length);
          question = `Ordina questi oggetti dal più corto al più lungo: ${desc}`;
          answer = sorted.map(o => o.name).join(', ');
          hints = [`Confronta le lunghezze in centimetri`];
          template = {
            key: 'grado1.relazioni.ordinamento.ordina_lunghezza',
            family: 'confronto',
            params: { lengths }
          };
          break;
        }
        case 'trova_estremo': {
          const longest = [...paired].sort((a, b) => b.length - a.length)[0];
          question = `Tra questi oggetti, quale è il più lungo? ${desc}`;
          answer = longest.name;
          hints = [`Confronta i valori in centimetri`];
          template = {
            key: 'grado1.relazioni.ordinamento.trova_estremo',
            family: 'confronto',
            params: { lengths }
          };
          break;
        }
      }

    } else {
      // Livello HIGH: Ordinamento decrescente con numeri più grandi
      const variant = randomChoice(['ordina_decrescente', 'trova_grande']);
      const numbers = Array.from({ length: 4 }, () => randomInt(10, 50));

      switch (variant) {
        case 'ordina_decrescente': {
          question = `Ordina questi numeri dal più grande al più piccolo: ${numbers.join(', ')}`;
          const sorted = [...numbers].sort((a, b) => b - a);
          answer = sorted.join(', ');
          hints = [`Trova il numero più grande prima`];
          template = {
            key: 'grado1.relazioni.ordinamento.ordina_decrescente',
            family: 'confronto',
            params: { numbers }
          };
          break;
        }
        case 'trova_grande': {
          question = `Qual è il numero più grande tra questi: ${numbers.join(', ')}?`;
          answer = Math.max(...numbers).toString();
          hints = [`Confronta i numeri uno alla volta`];
          template = {
            key: 'grado1.relazioni.ordinamento.trova_grande',
            family: 'confronto',
            params: { numbers }
          };
          break;
        }
      }
    }

    exercises.push(makeExercise(topicId, i, {
      question,
      answer,
      difficulty,
      hints,
      generator: 'generateOrdinamentoExercises',
      template
    }));
  }

  return exercises;
}

// ============================================================================
// GENERATORE: CONNETTIVI LOGICI
// ============================================================================

/**
 * Genera esercizi di connettivi logici per Grado 1
 */
export function generateConnettiviExercises(topicId, difficulty = DIFFICULTY.LOW, count = 10) {
  const exercises = [];

  const colors = ['rosso', 'blu', 'verde', 'giallo'];
  const shapes = ['cerchio', 'quadrato', 'triangolo'];
  const properties = ['grande', 'piccolo'];

  for (let i = 0; i < count; i++) {
    let question, answer, hints, options, template;

    if (difficulty === DIFFICULTY.LOW) {
      // Livello LOW: Connettivo E
      const variant = randomChoice(['descrivi', 'vero_falso']);
      const color = randomChoice(colors);
      const shape = randomChoice(shapes);

      switch (variant) {
        case 'descrivi': {
          question = `Se un oggetto è ${color} E ${shape}, descrivi l'oggetto:`;
          answer = `L'oggetto è ${color} e ${shape}`;
          hints = [`Il connettivo E significa che entrambe le condizioni devono essere vere`];
          template = {
            key: 'grado1.relazioni.connettivi.descrivi',
            family: 'ragionamento_logico',
            params: { color, shape }
          };
          break;
        }
        case 'vero_falso': {
          const isTrue = randomInt(0, 1) === 0;
          const descColor = isTrue ? color : randomChoice(colors.filter(c => c !== color));
          const descShape = isTrue ? shape : randomChoice(shapes.filter(s => s !== shape));
          question = `Un oggetto è ${descColor} e ${descShape}. È vero che è ${color} E ${shape}?`;
          answer = isTrue ? 'vero' : 'falso';
          options = [
            { id: 'vero', label: 'vero', correct: isTrue },
            { id: 'falso', label: 'falso', correct: !isTrue }
          ];
          hints = [`Verifica se entrambe le caratteristiche (${color}, ${shape}) sono presenti`];
          template = {
            key: 'grado1.relazioni.connettivi.vero_falso',
            family: 'ragionamento_logico',
            params: { color, shape, descColor, descShape, opzioni: ['falso', 'vero'] }
          };
          break;
        }
      }

    } else if (difficulty === DIFFICULTY.MID) {
      // Livello MID: Connettivo NON
      const variant = randomChoice(['puo_essere', 'sicuramente']);
      const color = randomChoice(colors);
      const wrongColor = randomChoice(colors.filter(c => c !== color));

      switch (variant) {
        case 'puo_essere': {
          question = `Se un oggetto NON è ${wrongColor}, può essere ${color}?`;
          answer = 'sì';
          hints = [`NON ${wrongColor} significa che può essere di qualsiasi altro colore`];
          template = {
            key: 'grado1.relazioni.connettivi.puo_essere',
            family: 'ragionamento_logico',
            params: { color, wrongColor }
          };
          break;
        }
        case 'sicuramente': {
          question = `Un oggetto NON è ${wrongColor}. È SICURAMENTE ${color}?`;
          answer = 'no';
          hints = [`NON ${wrongColor} lascia aperte diverse possibilità, non solo ${color}`];
          template = {
            key: 'grado1.relazioni.connettivi.sicuramente',
            family: 'ragionamento_logico',
            params: { color, wrongColor }
          };
          break;
        }
      }

    } else {
      // Livello HIGH: Combinazione E e NON
      const variant = randomChoice(['combinazione', 'trova_errore']);
      const color = randomChoice(colors);
      const shape = randomChoice(shapes);

      switch (variant) {
        case 'combinazione': {
          const property = randomChoice(properties);
          const isCorrect = randomInt(0, 1) === 1;
          const descColor = isCorrect ? color : randomChoice(colors.filter(c => c !== color));
          const descShape = isCorrect ? shape : randomChoice(shapes.filter(s => s !== shape));
          const descProp = isCorrect ? property : randomChoice(properties.filter(p => p !== property));
          question = `Un oggetto è ${descColor}, ${descShape} e ${descProp}. È vero che è ${color} E ${shape}?`;
          answer = isCorrect ? 'sì' : 'no';
          hints = [`Verifica se tutte e tre le descrizioni corrispondono`];
          template = {
            key: 'grado1.relazioni.connettivi.combinazione',
            family: 'ragionamento_logico',
            params: { color, shape, descColor, descShape, descProp }
          };
          break;
        }
        case 'trova_errore': {
          const wrongAttr = randomChoice(['colore', 'forma']);
          const descColor = wrongAttr === 'colore' ? randomChoice(colors.filter(c => c !== color)) : color;
          const descShape = wrongAttr === 'forma' ? randomChoice(shapes.filter(s => s !== shape)) : shape;
          question = `Cerchi un oggetto ${color} E ${shape}. Trovi un oggetto ${descColor} e ${descShape}. Quale caratteristica NON corrisponde?`;
          answer = wrongAttr;
          hints = [`Confronta colore e forma separatamente con quelli cercati`];
          template = {
            key: 'grado1.relazioni.connettivi.trova_errore',
            family: 'ragionamento_logico',
            params: { color, shape, descColor, descShape }
          };
          break;
        }
      }
    }

    const exercise = makeExercise(topicId, i, {
      question,
      answer,
      difficulty,
      hints,
      options,
      generator: 'generateConnettiviExercises',
      template
    });

    exercises.push(exercise);
  }

  return exercises;
}

// ============================================================================
// FUNZIONE DI ESPORTAZIONE PRINCIPALE
// ============================================================================

/**
 * Genera esercizi per il nucleo Relazioni e Funzioni del Grado 1
 *
 * @param {string} topicId - ID specifico dell'argomento
 * @param {string} difficulty - Livello di difficolta
 * @param {number} count - Numero di esercizi da generare
 * @returns {Array} Array di esercizi generati
 */
export function generateGrade1RelazioniEFunzioniExercises(topicId, difficulty = DIFFICULTY.LOW, count = 10) {
  // Mappa argomenti -> generatori
  const topicGenerators = {
    'grado1_relazioni_classificazione': generateClassificazioneExercises,
    'grado1_relazioni_ordinamento': generateOrdinamentoExercises,
    'grado1_relazioni_connettivi': generateConnettiviExercises
  };

  const generator = topicGenerators[topicId];

  if (generator) {
    return generator(topicId, difficulty, count);
  }

  // Se argomento non trovato, genera esercizi generici
  console.warn(`Nessun generatore trovato per l'argomento Relazioni e Funzioni: ${topicId}`);
  return generateClassificazioneExercises(topicId, difficulty, count);
}
