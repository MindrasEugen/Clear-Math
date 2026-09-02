/**
 * Generatori di Esercizi per Grado 3 - Nucleo Dati e Previsioni
 * Basato sul programma ministeriale italiano
 *
 * Argomenti coperti:
 * - Grafici a barre
 * - Moda e media aritmetica
 * - Probabilita intuitiva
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
// GENERATORE: GRAFICI A BARRE
// ============================================================================

export function generateGraficiBarreExercises(topicId, difficulty = DIFFICULTY.LOW, count = 10) {
  const exercises = [];
  const animali = ['cane', 'gatto', 'coniglio', 'pesce'];

  for (let i = 0; i < count; i++) {
    let question, answer, hints;

    if (difficulty === DIFFICULTY.LOW) {
      const variant = randomChoice(['diretto', 'quante_mancano']);
      const animale = randomChoice(animali);

      switch (variant) {
        case 'diretto': {
          const altezza = randomInt(2, 12);
          question = `In un grafico a barre, la barra dell'animale "${animale}" e alta ${altezza} quadretti (1 quadretto = 1 voto). Quanti voti ha ricevuto?`;
          answer = altezza.toString();
          hints = ['L\'altezza della barra rappresenta il valore'];
          break;
        }
        case 'quante_mancano': {
          const altezza = randomInt(2, 8);
          const target = randomInt(altezza + 1, altezza + 6);
          question = `In un grafico a barre, la barra di "${animale}" e alta ${altezza} quadretti. Quanti voti in piu servono perche la barra arrivi a ${target}?`;
          answer = (target - altezza).toString();
          hints = [`Calcola ${target} - ${altezza}`];
          break;
        }
      }

    } else if (difficulty === DIFFICULTY.MID) {
      const variant = randomChoice(['totale', 'confronto']);
      const valori = animali.map(() => randomInt(2, 10));
      const testo = animali.map((a, idx) => `${a}: ${valori[idx]}`).join(', ');

      switch (variant) {
        case 'totale': {
          const totale = valori.reduce((a, b) => a + b, 0);
          question = `Grafico a barre dei voti: ${testo}. Quanti voti in totale sono stati espressi?`;
          answer = totale.toString();
          hints = ['Somma tutti i valori delle barre'];
          break;
        }
        case 'confronto': {
          const idx1 = randomInt(0, animali.length - 1);
          let idx2 = randomInt(0, animali.length - 1);
          while (idx2 === idx1) idx2 = randomInt(0, animali.length - 1);
          question = `Grafico a barre dei voti: ${testo}. Quale animale ha ricevuto piu voti tra "${animali[idx1]}" e "${animali[idx2]}"?`;
          answer = valori[idx1] > valori[idx2] ? animali[idx1] : valori[idx1] < valori[idx2] ? animali[idx2] : 'hanno lo stesso numero di voti';
          hints = [`Confronta ${valori[idx1]} e ${valori[idx2]}`];
          break;
        }
      }

    } else {
      const variant = randomChoice(['range', 'piu_votato']);
      const valori = animali.map(() => randomInt(2, 12));
      const testo = animali.map((a, idx) => `${a}: ${valori[idx]}`).join(', ');

      switch (variant) {
        case 'range': {
          const max = Math.max(...valori);
          const min = Math.min(...valori);
          question = `Grafico a barre: ${testo}. Qual e la differenza tra la barra piu alta e quella piu bassa?`;
          answer = (max - min).toString();
          hints = ['Trova il valore massimo e il valore minimo, poi sottrai'];
          break;
        }
        case 'piu_votato': {
          const max = Math.max(...valori);
          question = `Grafico a barre: ${testo}. Qual e il numero massimo di voti ricevuti da un singolo animale?`;
          answer = max.toString();
          hints = ['Cerca il valore piu alto tra tutte le barre'];
          break;
        }
      }
    }

    exercises.push(makeExercise(topicId, i, { question, answer, difficulty, hints, generator: 'generateGraficiBarreExercises' }));
  }

  return exercises;
}

// ============================================================================
// GENERATORE: MODA E MEDIA ARITMETICA
// ============================================================================

export function generateModaMediaExercises(topicId, difficulty = DIFFICULTY.LOW, count = 10) {
  const exercises = [];

  for (let i = 0; i < count; i++) {
    let question, answer, hints;

    if (difficulty === DIFFICULTY.LOW) {
      const variant = randomChoice(['trova_moda', 'frequenza_moda']);
      const base = randomInt(1, 8);
      const dati = [base, base, randomInt(1, 8), randomInt(1, 8)];
      if (dati[2] !== base && dati[2] === dati[3]) {
        dati[3] = dati[3] >= 8 ? dati[3] - 1 : dati[3] + 1;
      }

      switch (variant) {
        case 'trova_moda': {
          question = `Trova la moda di questi dati: ${dati.join(', ')}`;
          answer = base.toString();
          hints = ['La moda e il valore che compare piu spesso'];
          break;
        }
        case 'frequenza_moda': {
          const freq = dati.filter(d => d === base).length;
          question = `Nei dati ${dati.join(', ')}, quante volte compare il valore piu frequente?`;
          answer = freq.toString();
          hints = ['Trova prima la moda, poi conta quante volte appare'];
          break;
        }
      }

    } else if (difficulty === DIFFICULTY.MID) {
      const variant = randomChoice(['calcola_media', 'trova_valore_mancante']);

      switch (variant) {
        case 'calcola_media': {
          const dati = Array.from({ length: 4 }, () => randomInt(2, 10) * 2);
          const somma = dati.reduce((a, b) => a + b, 0);
          question = `Calcola la media aritmetica di: ${dati.join(', ')}`;
          answer = (somma / dati.length).toString();
          hints = [`Somma tutti i valori (${somma}) e dividi per il numero di dati (${dati.length})`];
          break;
        }
        case 'trova_valore_mancante': {
          const v1 = randomInt(2, 15);
          const v2 = randomInt(2, 15);
          const v3 = randomInt(2, 15);
          const somma = v1 + v2 + v3;
          const media = somma / 3;
          question = `Tre numeri hanno media ${media}. Due di essi sono ${v1} e ${v2}. Qual e il terzo numero?`;
          answer = v3.toString();
          hints = [`Il terzo numero e: (media x 3) - primo - secondo = (${media} x 3) - ${v1} - ${v2}`];
          break;
        }
      }

    } else {
      const variant = randomChoice(['media_diretta', 'totale_da_media']);

      switch (variant) {
        case 'media_diretta': {
          const n = 3;
          const media = randomInt(5, 20);
          const dati = [media - randomInt(1, 4), media, media + randomInt(1, 4)];
          const somma = dati.reduce((a, b) => a + b, 0);
          const mediaReale = somma / dati.length;
          question = `Tre bambini hanno raccolto ${dati.join(', ')} figurine. Qual e il numero medio di figurine raccolte?`;
          answer = mediaReale.toString();
          hints = [`Somma: ${somma}, dividi per ${n}`];
          break;
        }
        case 'totale_da_media': {
          const n2 = randomInt(3, 6);
          const media2 = randomInt(5, 15);
          const totale2 = media2 * n2;
          question = `${n2} bambini hanno raccolto in media ${media2} figurine a testa. Quante figurine hanno raccolto in totale?`;
          answer = totale2.toString();
          hints = [`Moltiplica la media per il numero di bambini: ${media2} x ${n2}`];
          break;
        }
      }
    }

    exercises.push(makeExercise(topicId, i, { question, answer, difficulty, hints, generator: 'generateModaMediaExercises' }));
  }

  return exercises;
}

// ============================================================================
// GENERATORE: PROBABILITA INTUITIVA
// ============================================================================

export function generateProbabilitaIntuitivaExercises(topicId, difficulty = DIFFICULTY.LOW, count = 10) {
  const exercises = [];

  for (let i = 0; i < count; i++) {
    let question, answer, hints;

    if (difficulty === DIFFICULTY.LOW) {
      const variant = randomChoice(['confronto_diretto', 'confronto_complemento']);

      switch (variant) {
        case 'confronto_diretto': {
          const rosse = randomInt(1, 8);
          const blu = randomInt(1, 8);
          question = `In un sacchetto ci sono ${rosse} palline rosse e ${blu} palline blu. E' piu probabile, meno probabile o ugualmente probabile estrarre una pallina rossa rispetto a una blu?`;
          answer = rosse > blu ? 'piu probabile' : rosse < blu ? 'meno probabile' : 'ugualmente probabile';
          hints = ['Confronta il numero di palline rosse con quello delle palline blu'];
          break;
        }
        case 'confronto_complemento': {
          const rosse = randomInt(1, 8);
          const altre = randomInt(1, 8);
          question = `In un sacchetto ci sono ${rosse} palline rosse e ${altre} palline di altri colori. E' piu probabile estrarre una pallina rossa o una NON rossa?`;
          answer = rosse > altre ? 'rossa' : rosse < altre ? 'non rossa' : 'ugualmente probabile';
          hints = [`Confronta ${rosse} (rosse) con ${altre} (non rosse)`];
          break;
        }
      }

    } else if (difficulty === DIFFICULTY.MID) {
      const variant = randomChoice(['casi_favorevoli', 'casi_sfavorevoli']);
      const facce = 6;

      switch (variant) {
        case 'casi_favorevoli': {
          const favorevoli = randomInt(1, 5);
          question = `Lanciando un dado a ${facce} facce, quanti sono i casi favorevoli per ottenere un numero minore o uguale a ${favorevoli}?`;
          answer = favorevoli.toString();
          hints = [`I numeri da 1 a ${favorevoli} sono i casi favorevoli`];
          break;
        }
        case 'casi_sfavorevoli': {
          const favorevoli = randomInt(1, 5);
          const sfavorevoli = facce - favorevoli;
          question = `Lanciando un dado a ${facce} facce, quanti sono i casi NON favorevoli per ottenere un numero minore o uguale a ${favorevoli}?`;
          answer = sfavorevoli.toString();
          hints = [`Sottrai i casi favorevoli dal totale delle facce: ${facce} - ${favorevoli}`];
          break;
        }
      }

    } else {
      const variant = randomChoice(['probabilita_diretta', 'probabilita_complementare']);

      switch (variant) {
        case 'probabilita_diretta': {
          const totale = randomInt(6, 15);
          const favorevoli = randomInt(1, totale - 1);
          question = `In un'urna ci sono ${totale} palline numerate da 1 a ${totale}. Qual e la probabilita di estrarre un numero minore o uguale a ${favorevoli}, espressa come frazione?`;
          answer = `${favorevoli}/${totale}`;
          hints = ['La probabilita e casi favorevoli su casi possibili'];
          break;
        }
        case 'probabilita_complementare': {
          const totale = randomInt(6, 15);
          const favorevoli = randomInt(1, totale - 1);
          const sfavorevoli = totale - favorevoli;
          question = `In un'urna ci sono ${totale} palline numerate da 1 a ${totale}. Qual e la probabilita di estrarre un numero MAGGIORE di ${favorevoli}, espressa come frazione?`;
          answer = `${sfavorevoli}/${totale}`;
          hints = [`I numeri maggiori di ${favorevoli} sono ${totale} - ${favorevoli} = ${sfavorevoli}`];
          break;
        }
      }
    }

    exercises.push(makeExercise(topicId, i, { question, answer, difficulty, hints, generator: 'generateProbabilitaIntuitivaExercises' }));
  }

  return exercises;
}

// ============================================================================
// FUNZIONE DI ESPORTAZIONE PRINCIPALE
// ============================================================================

export function generateGrade3DatiEPrevisoniExercises(topicId, difficulty = DIFFICULTY.LOW, count = 10) {
  const topicGenerators = {
    'grado3_dati_grafici_barre': generateGraficiBarreExercises,
    'grado3_dati_moda_media': generateModaMediaExercises,
    'grado3_dati_probabilita_intuitiva': generateProbabilitaIntuitivaExercises
  };

  const generator = topicGenerators[topicId];

  if (generator) {
    return generator(topicId, difficulty, count);
  }

  console.warn(`Nessun generatore trovato per l'argomento: ${topicId}`);
  return generateGraficiBarreExercises(topicId, difficulty, count);
}
