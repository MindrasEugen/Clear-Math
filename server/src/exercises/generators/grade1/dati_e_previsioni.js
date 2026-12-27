/**
 * Generatori di Esercizi per Grado 1 - Nucleo Dati e Previsioni
 * Basato sul programma ministeriale italiano
 *
 * Argomenti coperti:
 * - Raccolta dati tramite indagini
 * - Rappresentazione dati (pittogrammi, ideogrammi)
 * - Concetti base di probabilita (certo, possibile, impossibile)
 */

import { randomInt, randomChoice } from '../../random.js';
import { DIFFICULTY } from '../../../data/constants.js';
import { createExerciseFactory } from '../../makeExercise.js';

// Costruzione comune degli esercizi (Tappa 19): qui solo le differenze di questo file
const makeExercise = createExerciseFactory({ estimatedTime: 3 });

// ============================================================================
// GENERATORE: RACCOLTA DATI
// ============================================================================

/**
 * Genera esercizi di raccolta dati per Grado 1
 *
 * @param {string} topicId - ID dell'argomento
 * @param {string} difficulty - Livello di difficolta ('low', 'mid', 'high')
 * @param {number} count - Numero di esercizi da generare
 * @returns {Array} Array di esercizi generati
 */
export function generateRaccoltaDatiExercises(topicId, difficulty = DIFFICULTY.LOW, count = 10) {
  const exercises = [];

  const surveyTopics = [
    'colore preferito',
    'frutta preferita',
    'animale preferito',
    'numero di fratelli',
    'sport preferito'
  ];

  const colors = ['rosso', 'blu', 'verde', 'giallo', 'arancione'];
  const fruits = ['mela', ' banana', 'pera', 'arancia', 'fragola'];
  const animals = ['cane', 'gatto', 'coniglio', 'uccello', 'pesce'];
  const sports = ['calcio', 'basket', 'nuoto', 'corsa', 'pallavolo'];

  function pickValue(topic) {
    if (topic === 'colore preferito') return randomChoice(colors);
    if (topic === 'frutta preferita') return randomChoice(fruits);
    if (topic === 'animale preferito') return randomChoice(animals);
    if (topic === 'sport preferito') return randomChoice(sports);
    return randomInt(0, 3);
  }

  function pickDifferentValue(topic, exclude) {
    if (topic === 'colore preferito') return randomChoice(colors.filter(c => c !== exclude));
    if (topic === 'frutta preferita') return randomChoice(fruits.filter(f => f !== exclude));
    if (topic === 'animale preferito') return randomChoice(animals.filter(a => a !== exclude));
    if (topic === 'sport preferito') return randomChoice(sports.filter(s => s !== exclude));
    return randomInt(0, 3);
  }

  for (let i = 0; i < count; i++) {
    let question, answer, hints, template;

    if (difficulty === DIFFICULTY.LOW) {
      // Livello LOW: Raccolta semplice
      const variant = randomChoice(['risposte_diverse', 'moda']);
      const topic = randomChoice(surveyTopics);

      switch (variant) {
        case 'risposte_diverse': {
          const numStudents = randomInt(3, 6);
          const responses = Array.from({ length: numStudents }, () => pickValue(topic));
          question = `Hai chiesto a ${numStudents} bambini qual è il loro ${topic}. Le risposte sono: ${responses.join(', ')}. Quante risposte diverse hai ottenuto?`;
          const unique = [...new Set(responses)];
          answer = unique.length.toString();
          hints = [`Conta quante risposte diverse ci sono`];
          template = {
            key: 'grado1.dati.raccolta_dati.risposte_diverse',
            family: 'lettura_dati',
            params: { responses }
          };
          break;
        }
        case 'moda': {
          // Il valore target compare 3 volte, gli altri 2 una sola volta ciascuno: moda inequivocabile
          const target = pickValue(topic);
          const others = [pickDifferentValue(topic, target), pickDifferentValue(topic, target)];
          const responses = [target, target, target, ...others];
          question = `Hai chiesto a ${responses.length} bambini qual è il loro ${topic}. Le risposte sono: ${responses.join(', ')}. Qual è la risposta più comune?`;
          answer = target.toString();
          hints = [`Conta quante volte compare ogni risposta e trova quella più frequente`];
          template = {
            key: 'grado1.dati.raccolta_dati.moda',
            family: 'lettura_dati',
            params: { responses }
          };
          break;
        }
      }

    } else if (difficulty === DIFFICULTY.MID) {
      // Livello MID: Frequenza di una risposta
      const variant = randomChoice(['quanti_hanno', 'quanti_non_hanno']);
      const topic = randomChoice(surveyTopics);
      const numStudents = randomInt(5, 10);
      const targetValue = pickValue(topic);

      // Genera risposte con una certa frequenza
      const responses = [];
      for (let j = 0; j < numStudents; j++) {
        responses.push(randomInt(0, 1) === 0 ? targetValue : pickDifferentValue(topic, targetValue));
      }

      switch (variant) {
        case 'quanti_hanno': {
          question = `Hai chiesto a ${numStudents} bambini qual è il loro ${topic}. Le risposte sono: ${responses.join(', ')}. Quanti hanno risposto "${targetValue}"?`;
          const freq = responses.filter(r => r === targetValue).length;
          answer = freq.toString();
          hints = [`Conta quante volte compare "${targetValue}"`];
          template = {
            key: 'grado1.dati.raccolta_dati.quanti_hanno',
            family: 'lettura_dati',
            params: { responses, targetValue }
          };
          break;
        }
        case 'quanti_non_hanno': {
          question = `Hai chiesto a ${numStudents} bambini qual è il loro ${topic}. Le risposte sono: ${responses.join(', ')}. Quanti NON hanno risposto "${targetValue}"?`;
          const notFreq = responses.filter(r => r !== targetValue).length;
          answer = notFreq.toString();
          hints = [`Sottrai da ${numStudents} quanti hanno risposto "${targetValue}"`];
          template = {
            key: 'grado1.dati.raccolta_dati.quanti_non_hanno',
            family: 'lettura_dati',
            params: { responses, targetValue }
          };
          break;
        }
      }

    } else {
      // Livello HIGH: Domanda di indagine e media delle risposte
      const variant = randomChoice(['domanda_indagine', 'media_risposte']);
      const topic = randomChoice(surveyTopics);

      switch (variant) {
        case 'domanda_indagine': {
          const numStudents = randomInt(8, 12);
          question = `Vuoi fare un'indagine su "${topic}" in una classe di ${numStudents} bambini. Che domanda puoi fare?`;
          answer = `Qual è il tuo ${topic}?`;
          hints = [`La domanda deve essere chiara e adatta ai bambini`];
          template = {
            key: 'grado1.dati.raccolta_dati.domanda_indagine',
            family: 'ragionamento_statistico',
            params: { topic }
          };
          break;
        }
        case 'media_risposte': {
          const numStudents = randomInt(8, 20);
          const numDiverse = randomInt(2, 5);
          question = `In un'indagine su "${topic}" hai intervistato ${numStudents} bambini e hai ottenuto ${numDiverse} risposte diverse. In media, quanti bambini hanno dato ciascuna risposta (arrotonda all'intero più vicino)?`;
          answer = Math.round(numStudents / numDiverse).toString();
          hints = [`Dividi il numero di bambini per il numero di risposte diverse`];
          template = {
            key: 'grado1.dati.raccolta_dati.media_risposte',
            family: 'calcolo_diretto',
            params: { numStudents, numDiverse }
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
      template,
      generator: 'generateRaccoltaDatiExercises'
    }));
  }

  return exercises;
}

// ============================================================================
// GENERATORE: RAPPRESENTAZIONE DATI
// ============================================================================

/**
 * Genera esercizi di rappresentazione dati per Grado 1
 */
export function generateRappresentazioneExercises(topicId, difficulty = DIFFICULTY.LOW, count = 10) {
  const exercises = [];

  const fruits = ['mela', ' banana', 'pera', 'arancia'];

  for (let i = 0; i < count; i++) {
    let question, answer, hints, template;

    if (difficulty === DIFFICULTY.LOW) {
      // Livello LOW: Leggere pittogramma semplice
      const variant = randomChoice(['diretto', 'quante_mancano']);
      const fruit = randomChoice(fruits);

      switch (variant) {
        case 'diretto': {
          const symbolCount = randomInt(2, 5);
          question = `Nel pittogramma ci sono ${symbolCount} simboli di ${fruit}. Quante ${fruit} sono rappresentate?`;
          answer = symbolCount.toString();
          hints = [`Ogni simbolo rappresenta una ${fruit}`];
          template = {
            key: 'grado1.dati.rappresentazione.diretto',
            family: 'lettura_dati',
            params: { symbolCount }
          };
          break;
        }
        case 'quante_mancano': {
          const symbolCount = randomInt(2, 5);
          const target = randomInt(symbolCount + 1, symbolCount + 5);
          question = `Nel pittogramma ci sono ${symbolCount} simboli di ${fruit}. Quanti ne mancano per arrivare a ${target}?`;
          answer = (target - symbolCount).toString();
          hints = [`Calcola ${target} - ${symbolCount}`];
          template = {
            key: 'grado1.dati.rappresentazione.quante_mancano',
            family: 'lettura_dati',
            params: { symbolCount, target }
          };
          break;
        }
      }

    } else if (difficulty === DIFFICULTY.MID) {
      // Livello MID: Confronto tra pittogrammi
      const variant = randomChoice(['confronto', 'totale']);
      const fruit1 = randomChoice(fruits);
      const fruit2 = randomChoice(fruits.filter(f => f !== fruit1));
      const count1 = randomInt(2, 6);
      const count2 = randomInt(2, 6);

      switch (variant) {
        case 'confronto': {
          question = `Nel pittogramma ci sono ${count1} ${fruit1} e ${count2} ${fruit2}. Ci sono più ${fruit1} o più ${fruit2}?`;
          answer = count1 > count2 ? fruit1 : count2 > count1 ? fruit2 : 'uguali';
          hints = [`Conta i simboli di ogni frutta e confrontali`];
          template = {
            key: 'grado1.dati.rappresentazione.confronto',
            family: 'lettura_dati',
            params: { count1, count2, fruit1, fruit2 }
          };
          break;
        }
        case 'totale': {
          question = `Nel pittogramma ci sono ${count1} ${fruit1} e ${count2} ${fruit2}. Quante ne rappresenta il pittogramma in totale?`;
          answer = (count1 + count2).toString();
          hints = [`Somma i due valori`];
          template = {
            key: 'grado1.dati.rappresentazione.totale',
            family: 'lettura_dati',
            params: { count1, count2 }
          };
          break;
        }
      }

    } else {
      // Livello HIGH: Creazione di pittogramma
      const variant = randomChoice(['descrivi', 'totale_simboli']);
      const cat1 = randomChoice(fruits);
      const cat2 = randomChoice(fruits.filter(f => f !== cat1));
      const data = {
        [cat1]: randomInt(2, 6),
        [cat2]: randomInt(2, 6)
      };
      const dataString = Object.entries(data).map(([k, v]) => `${v} ${k}`).join(', ');

      switch (variant) {
        case 'descrivi': {
          question = `Devi rappresentare questi dati con un pittogramma: ${dataString}. Descrivi come lo faresti.`;
          answer = `Disegnerei ${Object.entries(data).map(([k, v]) => `${v} simboli di ${k}`).join(' e ')}`;
          hints = [`Ogni categoria ha bisogno di un numero di simboli proporzionale ai dati`];
          template = {
            key: 'grado1.dati.rappresentazione.descrivi',
            family: 'lettura_dati',
            params: { dati: Object.entries(data) }
          };
          break;
        }
        case 'totale_simboli': {
          const total = Object.values(data).reduce((a, b) => a + b, 0);
          question = `Un pittogramma mostra questi dati: ${dataString}. Quanti simboli in totale servono per rappresentarli tutti?`;
          answer = total.toString();
          hints = [`Somma tutti i valori dei dati`];
          template = {
            key: 'grado1.dati.rappresentazione.totale_simboli',
            family: 'lettura_dati',
            params: { valori: Object.values(data) }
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
      template,
      generator: 'generateRappresentazioneExercises'
    }));
  }

  return exercises;
}

// ============================================================================
// GENERATORE: PROBABILITA BASE
// ============================================================================

/**
 * Genera esercizi di probabilita base per Grado 1
 */
export function generateProbabilitaExercises(topicId, difficulty = DIFFICULTY.LOW, count = 10) {
  const exercises = [];

  const certainEvents = [
    'Il sole sorge al mattino',
    'Domani sarà un nuovo giorno',
    'Se lancio un dado, uscirà un numero tra 1 e 6',
    'Se pesco una palla rossa da un sacco di sole palle rosse, sarà rossa'
  ];

  const possibleEvents = [
    'Domani pioverà',
    'Lancio una moneta e esce testa',
    'Domani farà bel tempo',
    'Se pesco una palla da un sacco con palle rosse e blu, può essere rossa',
    'Vincerò una partita'
  ];

  const impossibleEvents = [
    'Il sole non sorge domani',
    'Un cane abbaia e dice "ciao"',
    'Una palla quadrata rotola',
    'Se lancio un dado a 6 facce, esce il numero 7'
  ];

  for (let i = 0; i < count; i++) {
    let question, answer, hints, options, template;

    if (difficulty === DIFFICULTY.LOW) {
      // Livello LOW: Classificazione evento
      const variant = randomChoice(['classifica', 'multipla']);

      switch (variant) {
        case 'classifica': {
          const category = randomChoice(['certo', 'possibile', 'impossibile']);
          const event = category === 'certo' ? randomChoice(certainEvents)
            : category === 'possibile' ? randomChoice(possibleEvents)
              : randomChoice(impossibleEvents);
          question = `L'evento "${event}" è certo, possibile o impossibile?`;
          answer = category;
          hints = [`Pensa se l'evento può accadere sempre, a volte o mai`];
          template = {
            key: 'grado1.dati.probabilita.classifica',
            family: 'classificazione',
            params: { event }
          };
          break;
        }
        case 'multipla': {
          const category = randomChoice(['certo', 'possibile', 'impossibile']);
          const event = category === 'certo' ? randomChoice(certainEvents)
            : category === 'possibile' ? randomChoice(possibleEvents)
              : randomChoice(impossibleEvents);
          question = `L'evento "${event}" è:`;
          answer = category;
          options = ['certo', 'possibile', 'impossibile'].map(c => ({ id: c, label: c, correct: c === category }));
          hints = [`Pensa se l'evento può accadere sempre, a volte o mai`];
          template = {
            key: 'grado1.dati.probabilita.multipla',
            family: 'classificazione',
            params: { event, opzioni: options.map(option => option.label).sort() }
          };
          break;
        }
      }

    } else if (difficulty === DIFFICULTY.MID) {
      // Livello MID: Confronto tra eventi (ordine casuale) e verifica vero/falso
      const variant = randomChoice(['confronto', 'vero_falso']);

      switch (variant) {
        case 'confronto': {
          const certainFirst = randomInt(0, 1) === 0;
          const certEvent = randomChoice(certainEvents);
          const possEvent = randomChoice(possibleEvents);
          const event1 = certainFirst ? certEvent : possEvent;
          const event2 = certainFirst ? possEvent : certEvent;
          question = `Quale di questi eventi è più probabile che accada: "${event1}" o "${event2}"?`;
          answer = certainFirst ? 'Il primo' : 'Il secondo';
          hints = [`Un evento certo è sempre più probabile di un evento possibile`];
          template = {
            key: 'grado1.dati.probabilita.confronto',
            family: 'confronto',
            params: { event1, event2 }
          };
          break;
        }
        case 'vero_falso': {
          const certEvent = randomChoice(certainEvents);
          const possEvent = randomChoice(possibleEvents);
          const claimCorrect = randomInt(0, 1) === 0;
          question = claimCorrect
            ? `È vero che "${certEvent}" è più probabile di "${possEvent}"?`
            : `È vero che "${possEvent}" è più probabile di "${certEvent}"?`;
          answer = claimCorrect ? 'vero' : 'falso';
          options = [
            { id: 'vero', label: 'vero', correct: claimCorrect },
            { id: 'falso', label: 'falso', correct: !claimCorrect }
          ];
          hints = [`Un evento certo è sempre più probabile di uno possibile`];
          template = {
            key: 'grado1.dati.probabilita.vero_falso',
            family: 'confronto',
            params: { certEvent, possEvent, claimCorrect, opzioni: options.map(option => option.label).sort() }
          };
          break;
        }
      }

    } else {
      // Livello HIGH: Scenari complessi con tre eventi
      const variant = randomChoice(['confronto_estremo', 'tre_eventi']);

      switch (variant) {
        case 'confronto_estremo': {
          const certainFirst = randomInt(0, 1) === 0;
          const certEvent = randomChoice(certainEvents);
          const imposEvent = randomChoice(impossibleEvents);
          const event1 = certainFirst ? certEvent : imposEvent;
          const event2 = certainFirst ? imposEvent : certEvent;
          const label1 = certainFirst ? 'certo' : 'impossibile';
          const label2 = certainFirst ? 'impossibile' : 'certo';
          question = `Se so che "${event1}" è ${label1} e "${event2}" è ${label2}, quale dei due accadrà sicuramente?`;
          answer = certainFirst ? 'Il primo' : 'Il secondo';
          hints = [`L'evento certo accadrà sicuramente, quello impossibile non accadrà mai`];
          template = {
            key: 'grado1.dati.probabilita.confronto_estremo',
            family: 'confronto',
            params: { label1, label2 }
          };
          break;
        }
        case 'tre_eventi': {
          const certEvent = randomChoice(certainEvents);
          const possEvent = randomChoice(possibleEvents);
          const imposEvent = randomChoice(impossibleEvents);
          const orderings = [
            [certEvent, possEvent, imposEvent],
            [possEvent, imposEvent, certEvent],
            [imposEvent, certEvent, possEvent]
          ];
          const eventsShuffled = randomChoice(orderings);
          const certIndex = eventsShuffled.indexOf(certEvent);
          question = `Tra questi tre eventi, quale è certo? <br /> 1) "${eventsShuffled[0]}" <br /> 2) "${eventsShuffled[1]}" <br /> 3) "${eventsShuffled[2]}"`;
          answer = (certIndex + 1).toString();
          hints = [`Un evento certo accade sempre, senza eccezioni`];
          template = {
            key: 'grado1.dati.probabilita.tre_eventi',
            family: 'classificazione',
            params: { eventsShuffled }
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
      template,
      generator: 'generateProbabilitaExercises'
    });

    exercises.push(exercise);
  }

  return exercises;
}

// ============================================================================
// FUNZIONE DI ESPORTAZIONE PRINCIPALE
// ============================================================================

/**
 * Genera esercizi per il nucleo Dati e Previsioni del Grado 1
 *
 * @param {string} topicId - ID specifico dell'argomento
 * @param {string} difficulty - Livello di difficolta
 * @param {number} count - Numero di esercizi da generare
 * @returns {Array} Array di esercizi generati
 */
export function generateGrade1DatiEPrevisoniExercises(topicId, difficulty = DIFFICULTY.LOW, count = 10) {
  // Mappa argomenti -> generatori
  const topicGenerators = {
    'grado1_dati_raccolta': generateRaccoltaDatiExercises,
    'grado1_dati_rappresentazione': generateRappresentazioneExercises,
    'grado1_dati_probabilita': generateProbabilitaExercises
  };

  const generator = topicGenerators[topicId];

  if (generator) {
    return generator(topicId, difficulty, count);
  }

  // Se argomento non trovato, genera esercizi generici
  console.warn(`Nessun generatore trovato per l'argomento Dati e Previsioni: ${topicId}`);
  return generateRaccoltaDatiExercises(topicId, difficulty, count);
}
