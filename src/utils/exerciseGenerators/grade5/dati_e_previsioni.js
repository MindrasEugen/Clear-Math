/**
 * Generatori di Esercizi per Grado 5 - Nucleo Dati e Previsioni
 * Basato sul programma ministeriale italiano
 *
 * Argomenti coperti:
 * - Analisi critica di indagini statistiche
 * - Tabelle incrociate
 * - Probabilita espressa come frazione/decimale/percentuale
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
    estimatedTime: 4,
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

// ============================================================================
// GENERATORE: ANALISI CRITICA DI INDAGINI STATISTICHE
// ============================================================================

export function generateAnalisiStatisticaExercises(topicId, difficulty = DIFFICULTY.LOW, count = 10) {
  const exercises = [];

  for (let i = 0; i < count; i++) {
    let question, answer, hints;

    if (difficulty === DIFFICULTY.LOW) {
      const variant = randomChoice(['campione', 'campione_inverso']);
      const scuola = 1000;
      const grande = randomChoice([true, false]);
      const intervistati = grande ? randomInt(410, 600) : randomInt(10, 40);
      switch (variant) {
        case 'campione': {
          question = `In una scuola di ${scuola} alunni, ${intervistati} sono intervistati. ` +
            'Il campione supera il 40% della scuola? Rispondi sì o no.';
          answer = grande ? 'sì' : 'no';
          hints = ['Calcola il 40% degli alunni e confrontalo con il campione'];
          break;
        }
        case 'campione_inverso': {
          question = `In una scuola di ${scuola} alunni, ${intervistati} sono intervistati. ` +
            'Il campione è inferiore al 5% della scuola? Rispondi sì o no.';
          answer = grande ? 'no' : 'sì';
          hints = ['Calcola il 5% degli alunni e confrontalo con il campione'];
          break;
        }
      }

    } else if (difficulty === DIFFICULTY.MID) {
      const variant = randomChoice(['percentuale', 'numero_alunni']);
      const totale = randomChoice([20, 25, 50]);
      const si = randomInt(1, totale - 1);
      const percSi = (si * 100) / totale;
      switch (variant) {
        case 'percentuale': {
          question = `In un sondaggio, ${si} alunni su ${totale} preferiscono la matematica. Che percentuale è?`;
          answer = `${percSi}%`;
          hints = [`Calcola ${si}/${totale} x 100`];
          break;
        }
        case 'numero_alunni': {
          question = `Il ${percSi}% di ${totale} alunni preferisce la matematica. Quanti alunni sono?`;
          answer = si.toString();
          hints = ['Moltiplica il totale per la percentuale e dividi per 100'];
          break;
        }
      }

    } else {
      const variant = randomChoice(['scelta_campione', 'distorsione']);
      switch (variant) {
        case 'scelta_campione': {
          question = 'Per conoscere le preferenze di tutta la scuola, è meglio intervistare solo una classe ' +
            'o alunni scelti a caso da tutte le classi? Rispondi: una classe oppure tutte le classi.';
          answer = 'tutte le classi';
          hints = ['Un campione scelto tra tutte le classi può rappresentare meglio la scuola'];
          break;
        }
        case 'distorsione': {
          question = 'Intervistare solo gli iscritti alla squadra di calcio può falsare ' +
            'un sondaggio sullo sport preferito della scuola? Rispondi sì o no.';
          answer = 'sì';
          hints = ['Gli iscritti alla squadra condividono già un interesse'];
          break;
        }
      }
    }

    exercises.push(makeExercise(topicId, i, { question, answer, difficulty, hints, generator: 'generateAnalisiStatisticaExercises' }));
  }

  return exercises;
}

// ============================================================================
// GENERATORE: TABELLE INCROCIATE
// ============================================================================

export function generateTabelleIncrociateExercises(topicId, difficulty = DIFFICULTY.LOW, count = 10) {
  const exercises = [];
  const righe = ['maschi', 'femmine'];
  const colonne = ['calcio', 'danza', 'nuoto'];
  const conArticolo = { maschi: 'i maschi', femmine: 'le femmine' };

  for (let i = 0; i < count; i++) {
    let question, answer, hints;

    const valori = {};
    righe.forEach(r => {
      valori[r] = {};
      colonne.forEach(c => {
        valori[r][c] = randomInt(2, 15);
      });
    });
    const tabellaTesto = righe.map(r => `${r}: ` + colonne.map(c => `${c}=${valori[r][c]}`).join(', ')).join(' | ');

    if (difficulty === DIFFICULTY.LOW) {
      const variant = randomChoice(['cella', 'differenza']);
      const colonna = randomChoice(colonne);
      switch (variant) {
        case 'cella': {
          const riga = randomChoice(righe);
          question = `Tabella incrociata sport-genere: ${tabellaTesto}. Quante persone tra ${conArticolo[riga]} praticano ${colonna}?`;
          answer = valori[riga][colonna].toString();
          hints = ['Trova la cella dove riga e colonna si incrociano'];
          break;
        }
        case 'differenza': {
          question = `Tabella: ${tabellaTesto}. Qual è la differenza tra maschi e femmine che praticano ${colonna}?`;
          answer = Math.abs(valori.maschi[colonna] - valori.femmine[colonna]).toString();
          hints = ['Sottrai il valore minore da quello maggiore'];
          break;
        }
      }

    } else if (difficulty === DIFFICULTY.MID) {
      const variant = randomChoice(['totale_colonna', 'totale_riga']);
      switch (variant) {
        case 'totale_colonna': {
          const colonna = randomChoice(colonne);
          const totaleColonna = righe.reduce((sum, r) => sum + valori[r][colonna], 0);
          question = `Tabella: ${tabellaTesto}. Quanti alunni in totale praticano ${colonna}?`;
          answer = totaleColonna.toString();
          hints = [`Somma i valori della colonna ${colonna}`];
          break;
        }
        case 'totale_riga': {
          const riga = randomChoice(righe);
          question = `Tabella: ${tabellaTesto}. Quanti sono in totale ${conArticolo[riga]} nei tre sport?`;
          answer = colonne.reduce((sum, c) => sum + valori[riga][c], 0).toString();
          hints = ['Somma i tre valori della riga'];
          break;
        }
      }

    } else {
      const variant = randomChoice(['frazione_totale', 'totale_escluso']);
      switch (variant) {
        case 'frazione_totale': {
          const totale = righe.reduce((sum, r) => sum + colonne.reduce((s, c) => s + valori[r][c], 0), 0);
          const riga = randomChoice(righe);
          const parziale = colonne.reduce((sum, c) => sum + valori[riga][c], 0);
          question = `Tabella: ${tabellaTesto}. Quale frazione del totale rappresentano ${conArticolo[riga]}? ` +
            'Scrivi la frazione senza semplificarla.';
          answer = `${parziale}/${totale}`;
          hints = ['Somma la riga e dividi per il totale di tutte le celle'];
          break;
        }
        case 'totale_escluso': {
          const colonna = randomChoice(colonne);
          const totale = righe.reduce((sum, r) => sum + colonne.reduce((s, c) => s + valori[r][c], 0), 0);
          const esclusi = righe.reduce((sum, r) => sum + valori[r][colonna], 0);
          question = `Tabella: ${tabellaTesto}. Quanti alunni praticano uno sport diverso da ${colonna}?`;
          answer = (totale - esclusi).toString();
          hints = ['Dal totale sottrai gli alunni della colonna indicata'];
          break;
        }
      }
    }

    exercises.push(makeExercise(topicId, i, { question, answer, difficulty, hints, generator: 'generateTabelleIncrociateExercises' }));
  }

  return exercises;
}

// ============================================================================
// GENERATORE: PROBABILITA COME FRAZIONE/DECIMALE/PERCENTUALE
// ============================================================================

export function generateProbabilitaFrazionePercentualeExercises(topicId, difficulty = DIFFICULTY.LOW, count = 10) {
  const exercises = [];

  for (let i = 0; i < count; i++) {
    let question, answer, hints;

    if (difficulty === DIFFICULTY.LOW) {
      const variant = randomChoice(['decimale', 'decimale_da_percentuale']);

      switch (variant) {
        case 'decimale': {
          const totale = randomChoice([4, 5, 10, 20]);
          const favorevoli = randomInt(1, totale - 1);
          question = `Probabilità di ${favorevoli}/${totale}: esprimila come numero decimale`;
          answer = (favorevoli / totale).toString();
          hints = ['Dividi il numeratore per il denominatore'];
          break;
        }
        case 'decimale_da_percentuale': {
          const percentuale = randomInt(1, 9) * 10;
          question = `Una probabilità è del ${percentuale}%. Esprimila come numero decimale.`;
          answer = (percentuale / 100).toString();
          hints = ['Dividi la percentuale per 100'];
          break;
        }
      }

    } else if (difficulty === DIFFICULTY.MID) {
      const variant = randomChoice(['percentuale', 'palline']);

      switch (variant) {
        case 'percentuale': {
          const totale = randomChoice([4, 5, 10, 20, 25]);
          const favorevoli = randomInt(1, totale - 1);
          const perc = (favorevoli * 100) / totale;
          question = `Probabilità di ${favorevoli}/${totale}: esprimila come percentuale`;
          answer = perc.toString() + '%';
          hints = ['Moltiplica la frazione per 100'];
          break;
        }
        case 'palline': {
          const rosse = randomInt(1, 9);
          question = `In un sacchetto ci sono ${rosse} palline rosse e ${10 - rosse} blu. ` +
            'Qual è la probabilità percentuale di estrarre una pallina rossa?';
          answer = `${rosse * 10}%`;
          hints = ['Dividi le palline rosse per il totale e moltiplica per 100'];
          break;
        }
      }

    } else {
      const variant = randomChoice(['frazione_e_percentuale', 'percentuale_da_decimale']);

      switch (variant) {
        case 'frazione_e_percentuale': {
          const decimale = randomChoice([0.25, 0.5, 0.75, 0.2, 0.4, 0.1]);
          question = `Una probabilità è ${decimale} in forma decimale. ` +
            'Esprimila sia come frazione (ridotta) che come percentuale';
          const frazioni = { 0.25: '1/4', 0.5: '1/2', 0.75: '3/4', 0.2: '1/5', 0.4: '2/5', 0.1: '1/10' };
          answer = `${frazioni[decimale]} e ${decimale * 100}%`;
          hints = ['Moltiplica per 100 per la percentuale, semplifica la frazione ai minimi termini'];
          break;
        }
        case 'percentuale_da_decimale': {
          const percentuale = randomInt(1, 99);
          question = `La probabilità di vincere è ${percentuale / 100}. ` +
            'Qual è la probabilità percentuale di non vincere?';
          answer = `${100 - percentuale}%`;
          hints = ['Converti in percentuale e sottrai da 100%'];
          break;
        }
      }
    }

    exercises.push(makeExercise(topicId, i, { question, answer, difficulty, hints, generator: 'generateProbabilitaFrazionePercentualeExercises' }));
  }

  return exercises;
}

// ============================================================================
// FUNZIONE DI ESPORTAZIONE PRINCIPALE
// ============================================================================

export function generateGrade5DatiEPrevisoniExercises(topicId, difficulty = DIFFICULTY.LOW, count = 10) {
  const topicGenerators = {
    'grado5_dati_analisi_statistica': generateAnalisiStatisticaExercises,
    'grado5_dati_tabelle_incrociate': generateTabelleIncrociateExercises,
    'grado5_dati_probabilita_frazione_percentuale': generateProbabilitaFrazionePercentualeExercises
  };

  const generator = topicGenerators[topicId];

  if (generator) {
    return generator(topicId, difficulty, count);
  }

  console.warn(`Nessun generatore trovato per l'argomento: ${topicId}`);
  return generateAnalisiStatisticaExercises(topicId, difficulty, count);
}
