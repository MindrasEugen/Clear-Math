/**
 * Generatori di Esercizi per Grado 6 - Nucleo Dati e Previsioni
 * Basato sul programma ministeriale italiano (Scuola Secondaria di Primo Grado)
 *
 * Argomenti coperti:
 * - Frequenza assoluta, relativa e percentuale
 * - Media, mediana e moda
 * - Rappresentazioni grafiche dei dati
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
// GENERATORE: FREQUENZA ASSOLUTA, RELATIVA E PERCENTUALE
// ============================================================================

export function generateStatisticaDescrittivaExercises(topicId, difficulty = DIFFICULTY.LOW, count = 10) {
  const exercises = [];

  for (let i = 0; i < count; i++) {
    let question, answer, hints;

    if (difficulty === DIFFICULTY.LOW) {
      const valori = Array.from({ length: randomInt(8, 12) }, () => randomInt(1, 5));
      const target = randomInt(1, 5);
      const freq = valori.filter(v => v === target).length;
      question = `In questa serie di valori: ${valori.join(', ')} — qual e la frequenza assoluta del valore ${target}?`;
      answer = `${freq}`;
      hints = ['La frequenza assoluta e il numero di volte che il valore compare nella serie'];

    } else if (difficulty === DIFFICULTY.MID) {
      const totale = randomChoice([10, 20, 25, 50]);
      const freq = randomInt(1, totale - 1);
      question = `In una rilevazione su ${totale} dati, un certo valore compare ${freq} volte. Qual e la frequenza relativa? (forma frazione: freq/totale)`;
      answer = `${freq}/${totale}`;
      hints = ['La frequenza relativa e la frequenza assoluta divisa per il totale dei dati'];

    } else {
      const options = [
        { totale: 100, mult: 1 },
        { totale: 50, mult: 2 },
        { totale: 25, mult: 4 },
        { totale: 20, mult: 5 }
      ];
      const opt = randomChoice(options);
      const freq = randomInt(1, opt.totale - 1);
      const percentuale = freq * opt.mult;
      question = `In una rilevazione su ${opt.totale} dati, un certo valore compare ${freq} volte. Qual e la frequenza percentuale?`;
      answer = `${percentuale}%`;
      hints = [`Frequenza percentuale = (frequenza / ${opt.totale}) × 100`];
    }

    exercises.push(makeExercise(topicId, i, { question, answer, difficulty, hints, generator: 'generateStatisticaDescrittivaExercises' }));
  }

  return exercises;
}

// ============================================================================
// GENERATORE: MEDIA, MEDIANA E MODA
// ============================================================================

export function generateIndiciPosizioneExercises(topicId, difficulty = DIFFICULTY.LOW, count = 10) {
  const exercises = [];

  for (let i = 0; i < count; i++) {
    let question, answer, hints;

    if (difficulty === DIFFICULTY.LOW) {
      const n = randomInt(3, 6);
      const values = [];
      let sum = 0;
      for (let k = 0; k < n - 1; k++) {
        const v = randomInt(1, 20);
        values.push(v);
        sum += v;
      }
      let last = randomInt(1, 20);
      while ((sum + last) % n !== 0) last = randomInt(1, 20);
      values.push(last);
      sum += last;
      const media = sum / n;
      question = `Calcola la media aritmetica di questi valori: ${values.join(', ')}`;
      answer = `${media}`;
      hints = ['Somma tutti i valori e dividi per il numero di valori'];

    } else if (difficulty === DIFFICULTY.MID) {
      const modaValue = randomInt(1, 10);
      const values = [modaValue, modaValue, modaValue];
      for (let k = 0; k < 4; k++) {
        let v = randomInt(1, 10);
        while (v === modaValue) v = randomInt(1, 10);
        values.push(v);
      }
      const shuffled = [...values].sort(() => Math.random() - 0.5);
      question = `Calcola la moda di questi valori: ${shuffled.join(', ')}`;
      answer = `${modaValue}`;
      hints = ['La moda e il valore che compare piu frequentemente'];

    } else {
      const isOdd = randomChoice([true, false]);
      const n = isOdd ? randomChoice([5, 7, 9]) : randomChoice([4, 6, 8]);
      const values = Array.from({ length: n }, () => randomInt(1, 50));
      const sorted = [...values].sort((a, b) => a - b);
      let mediana;
      if (isOdd) {
        mediana = sorted[(n - 1) / 2];
      } else {
        mediana = (sorted[n / 2 - 1] + sorted[n / 2]) / 2;
      }
      question = `Calcola la mediana di questi valori: ${values.join(', ')}`;
      answer = `${mediana}`;
      hints = ['Ordina i valori dal piu piccolo al piu grande; se n e dispari la mediana e il valore centrale, se n e pari e la media dei due valori centrali'];
    }

    exercises.push(makeExercise(topicId, i, { question, answer, difficulty, hints, type: 'calcolo', generator: 'generateIndiciPosizioneExercises' }));
  }

  return exercises;
}

// ============================================================================
// GENERATORE: RAPPRESENTAZIONI GRAFICHE DEI DATI
// ============================================================================

export function generateRappresentazioniGraficheExercises(topicId, difficulty = DIFFICULTY.LOW, count = 10) {
  const exercises = [];

  for (let i = 0; i < count; i++) {
    let question, answer, hints;

    if (difficulty === DIFFICULTY.LOW) {
      const categorie = ['A', 'B', 'C', 'D'];
      const valori = [randomInt(5, 15), randomInt(16, 25), randomInt(26, 35), randomInt(36, 45)].sort(() => Math.random() - 0.5);
      const tableStr = categorie.map((c, idx) => `${c}: ${valori[idx]}`).join(', ');
      const maxVal = Math.max(...valori);
      const maxCat = categorie[valori.indexOf(maxVal)];
      question = `Dato l'istogramma con questi valori (${tableStr}), quale categoria ha la frequenza piu alta?`;
      answer = maxCat;
      hints = ['Cerca il valore piu grande tra le frequenze'];

    } else if (difficulty === DIFFICULTY.MID) {
      const classi = ['0-10', '11-20', '21-30', '31-40'];
      const valori = [randomInt(5, 15), randomInt(16, 25), randomInt(26, 35), randomInt(36, 45)].sort(() => Math.random() - 0.5);
      const tableStr = classi.map((c, idx) => `${c}: ${valori[idx]} alunni`).join(', ');
      const minVal = Math.min(...valori);
      const minClasse = classi[valori.indexOf(minVal)];
      question = `Un istogramma mostra il numero di alunni per fascia di eta: ${tableStr}. Qual e la classe meno frequente?`;
      answer = minClasse;
      hints = ['Cerca il valore piu piccolo tra le frequenze'];

    } else {
      const combos = [
        { totale: 40, perc: 10 },
        { totale: 40, perc: 25 },
        { totale: 40, perc: 50 },
        { totale: 50, perc: 20 },
        { totale: 50, perc: 40 },
        { totale: 50, perc: 60 },
        { totale: 100, perc: 15 },
        { totale: 100, perc: 35 },
        { totale: 100, perc: 65 },
        { totale: 200, perc: 25 },
        { totale: 200, perc: 75 }
      ];
      const combo = randomChoice(combos);
      const valore = (combo.totale * combo.perc) / 100;
      question = `In un aerogramma, una categoria rappresenta ${valore} unita su un totale di ${combo.totale}. Che percentuale rappresenta questa categoria?`;
      answer = `${combo.perc}%`;
      hints = ['Percentuale = (valore / totale) × 100'];
    }

    exercises.push(makeExercise(topicId, i, { question, answer, difficulty, hints, generator: 'generateRappresentazioniGraficheExercises' }));
  }

  return exercises;
}

// ============================================================================
// FUNZIONE DI ESPORTAZIONE PRINCIPALE
// ============================================================================

export function generateGrade6DatiEPrevisoniExercises(topicId, difficulty = DIFFICULTY.LOW, count = 10) {
  const topicGenerators = {
    'grado6_dati_statistica_descrittiva': generateStatisticaDescrittivaExercises,
    'grado6_dati_indici_posizione': generateIndiciPosizioneExercises,
    'grado6_dati_rappresentazioni_grafiche': generateRappresentazioniGraficheExercises
  };

  const generator = topicGenerators[topicId];

  if (generator) {
    return generator(topicId, difficulty, count);
  }

  console.warn(`Nessun generatore trovato per l'argomento: ${topicId}`);
  return generateStatisticaDescrittivaExercises(topicId, difficulty, count);
}
