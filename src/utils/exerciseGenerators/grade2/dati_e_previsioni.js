/**
 * Generatori di Esercizi per Grado 2 - Nucleo Dati e Previsioni
 * Basato sul programma ministeriale italiano
 *
 * Argomenti coperti:
 * - Tabelle di frequenza
 * - Istogrammi e aerogrammi semplici
 * - Probabilita semplice (probabile/poco probabile)
 */

import { randomInt, randomChoice } from '../../random.js';
import { DIFFICULTY } from '../../../data/constants.js';

// ============================================================================
// GENERATORE: TABELLE DI FREQUENZA
// ============================================================================

/**
 * Genera esercizi sulle tabelle di frequenza per Grado 2
 *
 * @param {string} topicId - ID dell'argomento
 * @param {string} difficulty - Livello di difficolta ('low', 'mid', 'high')
 * @param {number} count - Numero di esercizi da generare
 * @returns {Array} Array di esercizi generati
 */
export function generateTabelleFrequenzaExercises(topicId, difficulty = DIFFICULTY.LOW, count = 10) {
  const exercises = [];

  const categorie = ['gatto', 'cane', 'coniglio', 'pesce', 'uccellino'];
  const coloriPreferiti = ['rosso', 'blu', 'verde', 'giallo'];

  for (let i = 0; i < count; i++) {
    let question, answer, hints;

    if (difficulty === DIFFICULTY.LOW) {
      const variant = randomChoice(['frequenza_diretta', 'non_frequenza']);
      const cat = randomChoice(categorie);

      switch (variant) {
        case 'frequenza_diretta': {
          const freq = randomInt(3, 15);
          question = `In un'indagine di classe, ${freq} bambini hanno indicato "${cat}" come animale preferito. Qual e la frequenza di questa risposta?`;
          answer = freq.toString();
          hints = ['La frequenza e il numero di volte che una risposta e stata data'];
          break;
        }
        case 'non_frequenza': {
          const freq = randomInt(3, 10);
          const totaleBambini = randomInt(freq + 2, freq + 15);
          question = `In una classe di ${totaleBambini} bambini, ${freq} hanno indicato "${cat}" come animale preferito. Quanti bambini NON hanno scelto "${cat}"?`;
          answer = (totaleBambini - freq).toString();
          hints = [`Sottrai: ${totaleBambini} - ${freq}`];
          break;
        }
      }

    } else if (difficulty === DIFFICULTY.MID) {
      const variant = randomChoice(['totale', 'differenza']);
      const scelte = coloriPreferiti.slice(0, 3);
      const frequenze = scelte.map(() => randomInt(2, 12));
      const tabellaTesto = scelte.map((c, idx) => `${c}: ${frequenze[idx]}`).join(', ');

      switch (variant) {
        case 'totale': {
          const totale = frequenze.reduce((a, b) => a + b, 0);
          question = `Tabella di frequenza dei colori preferiti: ${tabellaTesto}. Quanti bambini in totale sono stati intervistati?`;
          answer = totale.toString();
          hints = ['Somma tutte le frequenze della tabella'];
          break;
        }
        case 'differenza': {
          const maxF = Math.max(...frequenze);
          const minF = Math.min(...frequenze);
          question = `Tabella di frequenza dei colori preferiti: ${tabellaTesto}. Qual e la differenza tra la frequenza piu alta e quella piu bassa?`;
          answer = (maxF - minF).toString();
          hints = ['Sottrai il valore piu basso dal valore piu alto'];
          break;
        }
      }

    } else {
      const variant = randomChoice(['colore_piu_frequente', 'range_frequenze']);
      const scelte = coloriPreferiti;
      const frequenze = scelte.map(() => randomInt(2, 15));
      const tabellaTesto = scelte.map((c, idx) => `${c}: ${frequenze[idx]}`).join(', ');

      switch (variant) {
        case 'colore_piu_frequente': {
          const maxFreq = Math.max(...frequenze);
          const coloreMax = scelte[frequenze.indexOf(maxFreq)];
          question = `Tabella di frequenza: ${tabellaTesto}. Quale colore e stato scelto piu frequentemente?`;
          answer = coloreMax;
          hints = ['Cerca il valore piu alto nella tabella e il colore corrispondente'];
          break;
        }
        case 'range_frequenze': {
          const maxFreq = Math.max(...frequenze);
          const minFreq = Math.min(...frequenze);
          question = `Tabella di frequenza: ${tabellaTesto}. Quanti bambini in piu ha ottenuto il colore piu scelto rispetto al colore meno scelto?`;
          answer = (maxFreq - minFreq).toString();
          hints = ['Sottrai la frequenza piu bassa da quella piu alta'];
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
      solution: `La risposta corretta e: ${answer}`,
      metadata: {
        author: 'ClearMath Generator',
        createdAt: new Date().toISOString(),
        version: '1.0',
        generator: 'generateTabelleFrequenzaExercises',
        seed: randomInt(1000, 9999)
      }
    });
  }

  return exercises;
}

// ============================================================================
// GENERATORE: ISTOGRAMMI E AEROGRAMMI SEMPLICI
// ============================================================================

/**
 * Genera esercizi su istogrammi e aerogrammi per Grado 2
 *
 * @param {string} topicId - ID dell'argomento
 * @param {string} difficulty - Livello di difficolta ('low', 'mid', 'high')
 * @param {number} count - Numero di esercizi da generare
 * @returns {Array} Array di esercizi generati
 */
export function generateIstogrammiExercises(topicId, difficulty = DIFFICULTY.LOW, count = 10) {
  const exercises = [];

  const frutti = ['mele', 'banane', 'arance', 'pere'];

  for (let i = 0; i < count; i++) {
    let question, answer, hints;

    if (difficulty === DIFFICULTY.LOW) {
      const variant = randomChoice(['diretto', 'quante_mancano']);
      const frutto = randomChoice(frutti);

      switch (variant) {
        case 'diretto': {
          const altezzaBarra = randomInt(2, 10);
          question = `In un istogramma, la barra che rappresenta "${frutto}" e alta ${altezzaBarra} quadretti, dove ogni quadretto vale 1 unita. Quante ${frutto} rappresenta la barra?`;
          answer = altezzaBarra.toString();
          hints = ['L\'altezza della barra corrisponde al valore rappresentato'];
          break;
        }
        case 'quante_mancano': {
          const altezzaBarra = randomInt(2, 8);
          const target = randomInt(altezzaBarra + 1, altezzaBarra + 6);
          question = `In un istogramma, la barra di "${frutto}" e alta ${altezzaBarra} quadretti. Quanti quadretti in piu servono perche la barra arrivi a ${target}?`;
          answer = (target - altezzaBarra).toString();
          hints = [`Calcola ${target} - ${altezzaBarra}`];
          break;
        }
      }

    } else if (difficulty === DIFFICULTY.MID) {
      const variant = randomChoice(['differenza', 'somma_due']);
      const valori = frutti.map(() => randomInt(2, 10));
      const tabellaTesto = frutti.map((f, idx) => `${f}: ${valori[idx]}`).join(', ');

      switch (variant) {
        case 'differenza': {
          const differenza = Math.abs(valori[0] - valori[1]);
          question = `Istogramma della frutta preferita: ${tabellaTesto}. Quante barre in piu ha "${frutti[0]}" rispetto a "${frutti[1]}" (in valore assoluto)?`;
          answer = differenza.toString();
          hints = [`Calcola la differenza tra ${valori[0]} e ${valori[1]}`];
          break;
        }
        case 'somma_due': {
          const idx1 = randomInt(0, frutti.length - 1);
          let idx2 = randomInt(0, frutti.length - 1);
          while (idx2 === idx1) idx2 = randomInt(0, frutti.length - 1);
          const somma = valori[idx1] + valori[idx2];
          question = `Istogramma della frutta preferita: ${tabellaTesto}. Quante ${frutti[idx1]} e ${frutti[idx2]} ci sono insieme?`;
          answer = somma.toString();
          hints = [`Somma i valori di ${frutti[idx1]} e ${frutti[idx2]}`];
          break;
        }
      }

    } else {
      const variant = randomChoice(['percentuale', 'totale']);
      const valori = frutti.map(() => randomInt(2, 12));
      const tabellaTesto = frutti.map((f, idx) => `${f}: ${valori[idx]}`).join(', ');
      const totale = valori.reduce((a, b) => a + b, 0);

      switch (variant) {
        case 'percentuale': {
          const percentualeApprox = Math.round((Math.max(...valori) / totale) * 100);
          question = `Istogramma della frutta preferita (totale ${totale} bambini): ${tabellaTesto}. Circa che percentuale del totale rappresenta il frutto piu scelto?`;
          answer = `circa ${percentualeApprox}%`;
          hints = ['Dividi il valore massimo per il totale e moltiplica per 100'];
          break;
        }
        case 'totale': {
          question = `Istogramma della frutta preferita: ${tabellaTesto}. Quanti bambini in totale sono stati intervistati?`;
          answer = totale.toString();
          hints = ['Somma tutti i valori dell\'istogramma'];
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
      solution: `La risposta corretta e: ${answer}`,
      metadata: {
        author: 'ClearMath Generator',
        createdAt: new Date().toISOString(),
        version: '1.0',
        generator: 'generateIstogrammiExercises',
        seed: randomInt(1000, 9999)
      }
    });
  }

  return exercises;
}

// ============================================================================
// GENERATORE: PROBABILITA SEMPLICE
// ============================================================================

/**
 * Genera esercizi di probabilita semplice per Grado 2
 *
 * @param {string} topicId - ID dell'argomento
 * @param {string} difficulty - Livello di difficolta ('low', 'mid', 'high')
 * @param {number} count - Numero di esercizi da generare
 * @returns {Array} Array di esercizi generati
 */
export function generateProbabilitaSempliceExercises(topicId, difficulty = DIFFICULTY.LOW, count = 10) {
  const exercises = [];

  const eventi = [
    { testo: 'domani sorgera il sole', livello: 'certo' },
    { testo: 'lanciando una moneta esce testa', livello: 'possibile' },
    { testo: 'un gatto vola come un uccello', livello: 'impossibile' },
    { testo: 'domani piovera in una giornata nuvolosa', livello: 'possibile' },
    { testo: 'un dado a sei facce mostra un numero da 1 a 6', livello: 'certo' },
    { testo: 'un pesce cammina sulla terra senza aiuto', livello: 'impossibile' }
  ];

  for (let i = 0; i < count; i++) {
    let question, answer, hints, options;

    if (difficulty === DIFFICULTY.LOW) {
      const variant = randomChoice(['classifica', 'multipla']);
      const evento = randomChoice(eventi);

      switch (variant) {
        case 'classifica': {
          question = `L'evento "${evento.testo}" e certo, possibile o impossibile?`;
          answer = evento.livello;
          hints = ['Certo = accade sempre, possibile = puo accadere, impossibile = non puo accadere mai'];
          break;
        }
        case 'multipla': {
          question = `L'evento "${evento.testo}" e:`;
          answer = evento.livello;
          options = ['certo', 'possibile', 'impossibile'].map(l => ({ id: l, label: l, correct: l === evento.livello }));
          hints = ['Certo = accade sempre, possibile = puo accadere, impossibile = non puo accadere mai'];
          break;
        }
      }

    } else if (difficulty === DIFFICULTY.MID) {
      const variant = randomChoice(['confronto', 'frazione_semplice']);
      const palline = { rosse: randomInt(2, 6), blu: randomInt(2, 6) };

      switch (variant) {
        case 'confronto': {
          const piuProbabile = palline.rosse > palline.blu ? 'rossa' : palline.rosse < palline.blu ? 'blu' : 'ugualmente probabili';
          question = `In un sacchetto ci sono ${palline.rosse} palline rosse e ${palline.blu} palline blu. Estraendo una pallina a caso, e piu probabile che sia rossa o blu?`;
          answer = piuProbabile;
          hints = ['E piu probabile il colore con piu palline nel sacchetto'];
          break;
        }
        case 'frazione_semplice': {
          const totale = palline.rosse + palline.blu;
          question = `In un sacchetto ci sono ${palline.rosse} palline rosse e ${palline.blu} palline blu. Qual e la probabilita di estrarre una pallina rossa, scritta come frazione?`;
          answer = `${palline.rosse}/${totale}`;
          hints = ['La probabilita e casi favorevoli su casi totali'];
          break;
        }
      }

    } else {
      const variant = randomChoice(['frazione_diretta', 'frazione_complementare']);
      const favorevoli = randomInt(1, 4);
      const totale = randomInt(favorevoli + 2, favorevoli + 8);

      switch (variant) {
        case 'frazione_diretta': {
          question = `In un sacchetto ci sono ${totale} palline in totale, di cui ${favorevoli} sono verdi. Esprimi la probabilita di estrarre una pallina verde come frazione (casi favorevoli su casi possibili).`;
          answer = `${favorevoli}/${totale}`;
          hints = ['La probabilita e il rapporto tra i casi favorevoli e i casi possibili'];
          break;
        }
        case 'frazione_complementare': {
          const nonFavorevoli = totale - favorevoli;
          question = `In un sacchetto ci sono ${totale} palline in totale, di cui ${favorevoli} sono verdi (le altre sono di un colore diverso). Esprimi come frazione la probabilita di NON estrarre una pallina verde.`;
          answer = `${nonFavorevoli}/${totale}`;
          hints = [`Le palline non verdi sono ${totale} - ${favorevoli} = ${nonFavorevoli}`];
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
      points: difficulty === DIFFICULTY.LOW ? 2 : difficulty === DIFFICULTY.MID ? 3 : 4,
      estimatedTime: 3,
      hints: hints || [],
      solution: `La risposta corretta e: ${answer}`,
      metadata: {
        author: 'ClearMath Generator',
        createdAt: new Date().toISOString(),
        version: '1.0',
        generator: 'generateProbabilitaSempliceExercises',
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
 * Genera esercizi per il nucleo Dati e Previsioni del Grado 2
 *
 * @param {string} topicId - ID specifico dell'argomento
 * @param {string} difficulty - Livello di difficolta
 * @param {number} count - Numero di esercizi da generare
 * @returns {Array} Array di esercizi generati
 */
export function generateGrade2DatiEPrevisoniExercises(topicId, difficulty = DIFFICULTY.LOW, count = 10) {
  const topicGenerators = {
    'grado2_dati_tabelle_frequenza': generateTabelleFrequenzaExercises,
    'grado2_dati_istogrammi': generateIstogrammiExercises,
    'grado2_dati_probabilita_semplice': generateProbabilitaSempliceExercises
  };

  const generator = topicGenerators[topicId];

  if (generator) {
    return generator(topicId, difficulty, count);
  }

  console.warn(`Nessun generatore trovato per l'argomento: ${topicId}`);
  return generateTabelleFrequenzaExercises(topicId, difficulty, count);
}
