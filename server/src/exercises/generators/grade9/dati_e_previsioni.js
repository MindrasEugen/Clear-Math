/**
 * Generatori di Esercizi per Grado 9 - Nucleo Dati e Previsioni
 * Basato sul programma ministeriale italiano (Scuola Secondaria di Secondo Grado)
 *
 * Argomenti coperti:
 * - Dati raggruppati in classi
 * - Deviazione standard e varianza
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
// GENERATORE: DATI RAGGRUPPATI IN CLASSI
// ============================================================================

export function generateDatiRaggruppatiExercises(topicId, difficulty = DIFFICULTY.LOW, count = 10) {
  const exercises = [];

  for (let i = 0; i < count; i++) {
    let question, answer, hints;

    if (difficulty === DIFFICULTY.LOW) {
      const lower = randomInt(10, 50);
      const width = randomChoice([4, 6, 8, 10, 20]);
      const upper = lower + width;
      question = `Una classe di dati va da ${lower} a ${upper}. Qual e il valore centrale della classe?`;
      answer = `${(lower + upper) / 2}`;
      hints = ['Il valore centrale di una classe e la media tra estremo inferiore e superiore'];

    } else if (difficulty === DIFFICULTY.MID) {
      const classi = [
        { centro: randomInt(10, 20), freq: randomInt(2, 8) },
        { centro: randomInt(21, 30), freq: randomInt(2, 8) },
        { centro: randomInt(31, 40), freq: randomInt(2, 8) }
      ];
      const sommaPesata = classi.reduce((s, c) => s + c.centro * c.freq, 0);
      const sommaFreq = classi.reduce((s, c) => s + c.freq, 0);
      question = `Una rilevazione raggruppata in classi ha questi valori centrali e frequenze: ${classi.map((c) => `centro ${c.centro} (freq ${c.freq})`).join(', ')}. Calcola la media approssimata (somma dei prodotti centro×frequenza, diviso il totale delle frequenze). Arrotonda a 2 decimali`;
      answer = `${Math.round((sommaPesata / sommaFreq) * 100) / 100}`;
      hints = ['Media pesata = (Σ centro × frequenza) / Σ frequenza'];

    } else {
      const combos = [
        { range: 40, nClassi: 4 }, { range: 40, nClassi: 8 },
        { range: 60, nClassi: 4 }, { range: 60, nClassi: 5 }, { range: 60, nClassi: 10 },
        { range: 80, nClassi: 4 }, { range: 80, nClassi: 8 },
        { range: 100, nClassi: 4 }, { range: 100, nClassi: 5 }, { range: 100, nClassi: 10 }
      ];
      const combo = randomChoice(combos);
      question = `Un insieme di dati ha un range di ${combo.range} unita. Se si vogliono creare ${combo.nClassi} classi di uguale ampiezza, quanto deve essere l'ampiezza di ciascuna classe?`;
      answer = `${combo.range / combo.nClassi}`;
      hints = ['Ampiezza di classe = range totale / numero di classi'];
    }

    exercises.push(makeExercise(topicId, i, { question, answer, difficulty, hints, type: 'calcolo', generator: 'generateDatiRaggruppatiExercises' }));
  }

  return exercises;
}

// ============================================================================
// GENERATORE: DEVIAZIONE STANDARD E VARIANZA
// ============================================================================

export function generateDevstdVarianzaExercises(topicId, difficulty = DIFFICULTY.LOW, count = 10) {
  const exercises = [];

  for (let i = 0; i < count; i++) {
    let question, answer, hints;

    if (difficulty === DIFFICULTY.LOW) {
      const media = randomInt(20, 60);
      const valore = randomInt(10, 90);
      question = `La media di una serie di dati e ${media}. Un valore osservato e ${valore}. Quanto vale lo scarto dalla media (valore - media)?`;
      answer = `${valore - media}`;
      hints = ['Lo scarto dalla media e la differenza tra il valore osservato e la media'];

    } else if (difficulty === DIFFICULTY.MID) {
      const media = randomInt(5, 15);
      const scarti = [randomInt(-4, 4), randomInt(-4, 4), randomInt(-4, 4)];
      scarti.push(-(scarti[0] + scarti[1] + scarti[2]));
      const valori = scarti.map((s) => media + s);
      const varianza = scarti.reduce((sum, s) => sum + s * s, 0) / scarti.length;
      question = `Calcola la varianza di questi valori: ${valori.join(', ')} (la loro media e ${media}). Varianza = media dei quadrati degli scarti dalla media`;
      answer = `${varianza}`;
      hints = ['Calcola lo scarto di ciascun valore dalla media, elevalo al quadrato, poi fai la media dei quadrati'];

    } else {
      const media = randomInt(5, 20);
      const stdDevTarget = randomInt(2, 6);
      const valori = [media + stdDevTarget, media - stdDevTarget];
      question = `Calcola la deviazione standard di questi due valori: ${valori.join(', ')} (la loro media e ${media})`;
      answer = `${stdDevTarget}`;
      hints = ['Deviazione standard = radice quadrata della varianza (media dei quadrati degli scarti dalla media)'];
    }

    exercises.push(makeExercise(topicId, i, { question, answer, difficulty, hints, type: 'calcolo', generator: 'generateDevstdVarianzaExercises' }));
  }

  return exercises;
}

// ============================================================================
// FUNZIONE DI ESPORTAZIONE PRINCIPALE
// ============================================================================

export function generateGrade9DatiEPrevisoniExercises(topicId, difficulty = DIFFICULTY.LOW, count = 10) {
  const topicGenerators = {
    'grado9_dati_dati_raggruppati': generateDatiRaggruppatiExercises,
    'grado9_dati_devstd_varianza': generateDevstdVarianzaExercises
  };

  const generator = topicGenerators[topicId];

  if (generator) {
    return generator(topicId, difficulty, count);
  }

  console.warn(`Nessun generatore trovato per l'argomento: ${topicId}`);
  return generateDatiRaggruppatiExercises(topicId, difficulty, count);
}
