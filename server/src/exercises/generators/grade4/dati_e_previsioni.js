/**
 * Generatori di Esercizi per Grado 4 - Nucleo Dati e Previsioni
 * Basato sul programma ministeriale italiano
 *
 * Argomenti coperti:
 * - Moda, media e mediana
 * - Grafici a linee
 * - Probabilita come rapporto
 */

import { randomInt, randomChoice } from '../../random.js';
import { DIFFICULTY } from '../../../data/constants.js';

function makeExercise(topicId, i, { question, answer, difficulty, hints, generator }) {
  return {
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
      generator: generator,
      seed: randomInt(1000, 9999)
    }
  };
}

function gcd(a, b) {
  return b === 0 ? a : gcd(b, a % b);
}

// ============================================================================
// GENERATORE: MODA, MEDIA E MEDIANA
// ============================================================================

export function generateModaMediaMedianaExercises(topicId, difficulty = DIFFICULTY.LOW, count = 10) {
  const exercises = [];

  for (let i = 0; i < count; i++) {
    let question, answer, hints;

    if (difficulty === DIFFICULTY.LOW) {
      const variant = randomChoice(['trova_moda', 'frequenza_moda']);
      const base = randomInt(1, 10);
      // Genera 3 valori "altri" pairwise distinti tra loro, cosi nessuno puo pareggiare
      // la frequenza della moda (che compare 2 volte grazie a "base, base").
      const others = [];
      while (others.length < 3) {
        const v = randomInt(1, 10);
        if (!others.includes(v)) others.push(v);
      }
      const dati = [base, base, others[0], others[1], others[2]];

      switch (variant) {
        case 'trova_moda': {
          question = `Trova la moda di questi dati: ${dati.join(', ')}`;
          answer = base.toString();
          hints = ['La moda è il valore che si ripete più spesso'];
          break;
        }
        case 'frequenza_moda': {
          const freq = dati.filter(d => d === base).length;
          question = `Nei dati ${dati.join(', ')}, quante volte compare il valore più frequente?`;
          answer = freq.toString();
          hints = ['Trova prima la moda, poi conta quante volte appare'];
          break;
        }
      }

    } else if (difficulty === DIFFICULTY.MID) {
      const variant = randomChoice(['calcola_media', 'trova_mancante']);

      switch (variant) {
        case 'calcola_media': {
          const dati = Array.from({ length: 5 }, () => randomInt(2, 10) * 2);
          const somma = dati.reduce((a, b) => a + b, 0);
          question = `Calcola la media aritmetica di: ${dati.join(', ')}`;
          answer = (somma / dati.length).toString();
          hints = [`Somma tutti i valori (${somma}) e dividi per ${dati.length}`];
          break;
        }
        case 'trova_mancante': {
          const v1 = randomInt(2, 20);
          const v2 = randomInt(2, 20);
          const v3 = randomInt(2, 20);
          const v4 = randomInt(2, 20);
          const somma = v1 + v2 + v3 + v4;
          const media = somma / 4;
          question = `Quattro numeri hanno media ${media}. Tre di essi sono ${v1}, ${v2} e ${v3}. Qual è il quarto numero?`;
          answer = v4.toString();
          hints = ['Il quarto numero è: (media x 4) - primo - secondo - terzo'];
          break;
        }
      }

    } else {
      const variant = randomChoice(['mediana_dispari', 'mediana_pari']);

      switch (variant) {
        case 'mediana_dispari': {
          const dati = Array.from({ length: 5 }, () => randomInt(1, 30));
          const ordinati = [...dati].sort((a, b) => a - b);
          const mediana = ordinati[Math.floor(ordinati.length / 2)];
          question = `Trova la mediana di questi dati: ${dati.join(', ')}`;
          answer = mediana.toString();
          hints = ['Ordina i dati e prendi il valore centrale'];
          break;
        }
        case 'mediana_pari': {
          const dati = Array.from({ length: 4 }, () => randomInt(1, 30));
          const ordinati = [...dati].sort((a, b) => a - b);
          const mediana = (ordinati[1] + ordinati[2]) / 2;
          question = `Trova la mediana di questi dati: ${dati.join(', ')}`;
          answer = mediana.toString();
          hints = ['Con un numero pari di dati, ordina e fai la media dei due valori centrali'];
          break;
        }
      }
    }

    exercises.push(makeExercise(topicId, i, { question, answer, difficulty, hints, generator: 'generateModaMediaMedianaExercises' }));
  }

  return exercises;
}

// ============================================================================
// GENERATORE: GRAFICI A LINEE
// ============================================================================

export function generateGraficiLineeExercises(topicId, difficulty = DIFFICULTY.LOW, count = 10) {
  const exercises = [];

  for (let i = 0; i < count; i++) {
    let question, answer, hints;

    if (difficulty === DIFFICULTY.LOW) {
      const variant = randomChoice(['giorno_caldo', 'giorno_freddo']);
      const giorni = ['lunedi', 'martedi', 'mercoledi'];
      const temperature = giorni.map(() => randomInt(15, 30));
      const testo = giorni.map((g, idx) => `${g}: ${temperature[idx]}°C`).join(', ');

      switch (variant) {
        case 'giorno_caldo': {
          const giornoCaldo = giorni[temperature.indexOf(Math.max(...temperature))];
          question = `Grafico a linee delle temperature: ${testo}. In quale giorno la temperatura è stata più alta?`;
          answer = giornoCaldo;
          hints = ['Cerca il punto più alto sulla linea del grafico'];
          break;
        }
        case 'giorno_freddo': {
          const giornoFreddo = giorni[temperature.indexOf(Math.min(...temperature))];
          question = `Grafico a linee delle temperature: ${testo}. In quale giorno la temperatura è stata più bassa?`;
          answer = giornoFreddo;
          hints = ['Cerca il punto più basso sulla linea del grafico'];
          break;
        }
      }

    } else if (difficulty === DIFFICULTY.MID) {
      const variant = randomChoice(['variazione_totale', 'variazione_massima_giornaliera']);
      const giorni = ['lunedi', 'martedi', 'mercoledi', 'giovedi'];
      const temperature = giorni.map(() => randomInt(15, 30));
      const testo = giorni.map((g, idx) => `${g}: ${temperature[idx]}°C`).join(', ');

      switch (variant) {
        case 'variazione_totale': {
          const variazione = temperature[temperature.length - 1] - temperature[0];
          question = `Grafico a linee: ${testo}. Di quanti gradi è variata la temperatura da ${giorni[0]} a ${giorni[giorni.length - 1]}?`;
          answer = (variazione >= 0 ? '+' : '') + variazione + '°C';
          hints = [`Sottrai la temperatura di ${giorni[0]} da quella di ${giorni[giorni.length - 1]}`];
          break;
        }
        case 'variazione_massima_giornaliera': {
          let maxSalto = 0;
          for (let j = 1; j < temperature.length; j++) {
            const salto = Math.abs(temperature[j] - temperature[j - 1]);
            if (salto > maxSalto) maxSalto = salto;
          }
          question = `Grafico a linee: ${testo}. Qual è la variazione più grande tra due giorni consecutivi?`;
          answer = maxSalto.toString() + '°C';
          hints = ['Calcola la differenza tra ogni coppia di giorni consecutivi e trova la più grande'];
          break;
        }
      }

    } else {
      const variant = randomChoice(['media', 'totale']);
      const mesi = ['gennaio', 'febbraio', 'marzo', 'aprile', 'maggio'];
      const vendite = mesi.map(() => randomInt(50, 200));
      const testo = mesi.map((m, idx) => `${m}: ${vendite[idx]}`).join(', ');

      switch (variant) {
        case 'media': {
          const media = Math.round(vendite.reduce((a, b) => a + b, 0) / vendite.length);
          question = `Grafico a linee delle vendite mensili: ${testo}. Qual è la vendita media mensile?`;
          answer = media.toString();
          hints = ['Somma tutti i valori e dividi per il numero di mesi'];
          break;
        }
        case 'totale': {
          const totale = vendite.reduce((a, b) => a + b, 0);
          question = `Grafico a linee delle vendite mensili: ${testo}. Quante vendite in totale nei 5 mesi?`;
          answer = totale.toString();
          hints = ['Somma tutti i valori del grafico'];
          break;
        }
      }
    }

    exercises.push(makeExercise(topicId, i, { question, answer, difficulty, hints, generator: 'generateGraficiLineeExercises' }));
  }

  return exercises;
}

// ============================================================================
// GENERATORE: PROBABILITA COME RAPPORTO
// ============================================================================

export function generateProbabilitaRapportoExercises(topicId, difficulty = DIFFICULTY.LOW, count = 10) {
  const exercises = [];

  for (let i = 0; i < count; i++) {
    let question, answer, hints;

    if (difficulty === DIFFICULTY.LOW) {
      const variant = randomChoice(['diretta', 'complementare']);
      const totale = randomInt(6, 12);
      const favorevoli = randomInt(1, totale - 1);

      switch (variant) {
        case 'diretta': {
          question = `In un'urna ci sono ${totale} palline, di cui ${favorevoli} rosse. Qual è la probabilità di estrarre una pallina rossa, come frazione?`;
          answer = `${favorevoli}/${totale}`;
          hints = ['Probabilità = casi favorevoli / casi possibili'];
          break;
        }
        case 'complementare': {
          const nonRosse = totale - favorevoli;
          question = `In un'urna ci sono ${totale} palline, di cui ${favorevoli} rosse (le altre di un altro colore). Qual è la probabilità di NON estrarre una pallina rossa, come frazione?`;
          answer = `${nonRosse}/${totale}`;
          hints = [`Le palline non rosse sono ${totale} - ${favorevoli} = ${nonRosse}`];
          break;
        }
      }

    } else if (difficulty === DIFFICULTY.MID) {
      const variant = randomChoice(['calcola_percentuale', 'trova_favorevoli']);

      switch (variant) {
        case 'calcola_percentuale': {
          const totale = randomInt(8, 20);
          const favorevoli = randomInt(1, totale - 1);
          const perc = Math.round((favorevoli / totale) * 100);
          question = `Con ${favorevoli} casi favorevoli su ${totale} possibili, esprimi la probabilità come percentuale approssimata`;
          answer = `circa ${perc}%`;
          hints = [`Calcola ${favorevoli}/${totale} x 100`];
          break;
        }
        case 'trova_favorevoli': {
          const totale = randomChoice([10, 20, 50, 100]);
          const perc = randomChoice([10, 20, 25, 50]);
          const favorevoli = (totale * perc) / 100;
          question = `In un'urna con ${totale} palline, la probabilità di estrarne una rossa è del ${perc}%. Quante palline rosse ci sono?`;
          answer = favorevoli.toString();
          hints = [`Calcola il ${perc}% di ${totale}`];
          break;
        }
      }

    } else {
      const variant = randomChoice(['dado_pari', 'dado_multiplo']);

      switch (variant) {
        case 'dado_pari': {
          const facce = 6;
          question = `Lanciando un dado a ${facce} facce, qual è la probabilità di ottenere un numero pari, espressa come frazione ridotta ai minimi termini?`;
          answer = '1/2';
          hints = [`I numeri pari sono 3 su ${facce} totali: 3/${facce} si semplifica`];
          break;
        }
        case 'dado_multiplo': {
          const facce = randomChoice([6, 12]);
          const multiploDi = randomChoice([2, 3]);
          let conteggio = 0;
          for (let n = 1; n <= facce; n++) if (n % multiploDi === 0) conteggio++;
          const divisore = gcd(conteggio, facce);
          question = `Lanciando un dado a ${facce} facce, qual è la probabilità di ottenere un multiplo di ${multiploDi}, espressa come frazione ridotta ai minimi termini?`;
          answer = `${conteggio / divisore}/${facce / divisore}`;
          hints = [`Conta i multipli di ${multiploDi} tra 1 e ${facce}, poi semplifica la frazione`];
          break;
        }
      }
    }

    exercises.push(makeExercise(topicId, i, { question, answer, difficulty, hints, generator: 'generateProbabilitaRapportoExercises' }));
  }

  return exercises;
}

// ============================================================================
// FUNZIONE DI ESPORTAZIONE PRINCIPALE
// ============================================================================

export function generateGrade4DatiEPrevisoniExercises(topicId, difficulty = DIFFICULTY.LOW, count = 10) {
  const topicGenerators = {
    'grado4_dati_moda_media_mediana': generateModaMediaMedianaExercises,
    'grado4_dati_grafici_linee': generateGraficiLineeExercises,
    'grado4_dati_probabilita_rapporto': generateProbabilitaRapportoExercises
  };

  const generator = topicGenerators[topicId];

  if (generator) {
    return generator(topicId, difficulty, count);
  }

  console.warn(`Nessun generatore trovato per l'argomento: ${topicId}`);
  return generateModaMediaMedianaExercises(topicId, difficulty, count);
}
