/**
 * Generatori di Esercizi per Grado 6 - Nucleo Relazioni e Funzioni
 * Basato sul programma ministeriale italiano (Scuola Secondaria di Primo Grado)
 *
 * Argomenti coperti:
 * - Il piano cartesiano (primo quadrante)
 * - Problemi con segmenti e frazioni
 * - Unita di misura e conversioni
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
// GENERATORE: IL PIANO CARTESIANO
// ============================================================================

export function generateCoordinateExercises(topicId, difficulty = DIFFICULTY.LOW, count = 10) {
  const exercises = [];

  for (let i = 0; i < count; i++) {
    let question, answer, hints;

    if (difficulty === DIFFICULTY.LOW) {
      const x = randomInt(1, 15);
      const y = randomInt(1, 15);
      question = `Un punto P ha ascissa ${x} e ordinata ${y}. Scrivi le coordinate di P nella forma (x, y)`;
      answer = `(${x}, ${y})`;
      hints = ['L\'ascissa e la coordinata x, l\'ordinata e la coordinata y'];

    } else if (difficulty === DIFFICULTY.MID) {
      const sameY = randomChoice([true, false]);
      if (sameY) {
        const y = randomInt(1, 10);
        const x1 = randomInt(1, 10);
        let x2 = randomInt(1, 15);
        while (x2 === x1) x2 = randomInt(1, 15);
        question = `Calcola la distanza tra i punti A(${x1}, ${y}) e B(${x2}, ${y})`;
        answer = `${Math.abs(x2 - x1)}`;
        hints = ['Se due punti hanno la stessa ordinata, la distanza e la differenza (in valore assoluto) delle ascisse'];
      } else {
        const x = randomInt(1, 10);
        const y1 = randomInt(1, 10);
        let y2 = randomInt(1, 15);
        while (y2 === y1) y2 = randomInt(1, 15);
        question = `Calcola la distanza tra i punti A(${x}, ${y1}) e B(${x}, ${y2})`;
        answer = `${Math.abs(y2 - y1)}`;
        hints = ['Se due punti hanno la stessa ascissa, la distanza e la differenza (in valore assoluto) delle ordinate'];
      }

    } else {
      let x1 = randomInt(0, 20);
      let x2 = randomInt(0, 20);
      if ((x1 + x2) % 2 !== 0) x2 = x2 + 1 <= 20 ? x2 + 1 : x2 - 1;
      let y1 = randomInt(0, 20);
      let y2 = randomInt(0, 20);
      if ((y1 + y2) % 2 !== 0) y2 = y2 + 1 <= 20 ? y2 + 1 : y2 - 1;
      const mx = (x1 + x2) / 2;
      const my = (y1 + y2) / 2;
      question = `Calcola le coordinate del punto medio M del segmento AB, con A(${x1}, ${y1}) e B(${x2}, ${y2})`;
      answer = `(${mx}, ${my})`;
      hints = ['Le coordinate del punto medio sono la media delle ascisse e la media delle ordinate degli estremi'];
    }

    exercises.push(makeExercise(topicId, i, { question, answer, difficulty, hints, generator: 'generateCoordinateExercises' }));
  }

  return exercises;
}

// ============================================================================
// GENERATORE: PROBLEMI CON SEGMENTI E FRAZIONI
// ============================================================================

export function generateProblemiExercises(topicId, difficulty = DIFFICULTY.LOW, count = 10) {
  const exercises = [];

  for (let i = 0; i < count; i++) {
    let question, answer, hints;

    if (difficulty === DIFFICULTY.LOW) {
      const totale = randomChoice([12, 15, 20, 24, 30, 36]);
      const divisori = [2, 3, 4, 5, 6].filter(d => totale % d === 0);
      const den = randomChoice(divisori);
      const num = randomInt(1, den - 1);
      question = `In una classe di ${totale} alunni, ${num}/${den} sono femmine. Quante sono le femmine?`;
      answer = `${(totale / den) * num}`;
      hints = [`Dividi ${totale} per ${den} e moltiplica per ${num}`];

    } else if (difficulty === DIFFICULTY.MID) {
      const prezzoUnitario = randomInt(2, 20);
      const quantita = randomInt(2, 10);
      const totaleParziale = prezzoUnitario * quantita;
      const sconto = randomChoice([10, 20, 25, 50]);
      const totaleFinale = totaleParziale - (totaleParziale * sconto) / 100;
      question = `Compri ${quantita} oggetti a ${prezzoUnitario}€ l'uno. Ti fanno uno sconto del ${sconto}% sul totale. Quanto paghi alla fine (in euro)?`;
      answer = `${totaleFinale}€`;
      hints = [`Prima calcola il totale (${quantita} × ${prezzoUnitario}), poi sottrai lo sconto del ${sconto}%`];

    } else {
      const totale = randomChoice([24, 30, 36, 40, 48, 60]);
      const divisori1 = [2, 3, 4].filter(d => totale % d === 0);
      const den1 = randomChoice(divisori1);
      const usati = totale / den1;
      const restanti = totale - usati;
      const divisori2 = [2, 3].filter(d => restanti % d === 0);
      const den2 = randomChoice(divisori2);
      const regalati = restanti / den2;
      const rimasti = restanti - regalati;
      question = `Hai ${totale} caramelle. Ne mangi 1/${den1}, poi regali 1/${den2} di quelle rimaste. Quante caramelle ti restano?`;
      answer = `${rimasti}`;
      hints = [`Prima calcola quante ne mangi (${totale}/${den1}), poi quante ne regali (1/${den2} del resto), infine sottrai entrambe dal totale`];
    }

    exercises.push(makeExercise(topicId, i, { question, answer, difficulty, hints, generator: 'generateProblemiExercises' }));
  }

  return exercises;
}

// ============================================================================
// GENERATORE: UNITA DI MISURA E CONVERSIONI
// ============================================================================

export function generateMisureExercises(topicId, difficulty = DIFFICULTY.LOW, count = 10) {
  const exercises = [];

  for (let i = 0; i < count; i++) {
    let question, answer, hints;

    if (difficulty === DIFFICULTY.LOW) {
      const conversions = [
        { factor: 100, fromUnit: 'm', toUnit: 'cm' },
        { factor: 1000, fromUnit: 'km', toUnit: 'm' },
        { factor: 10, fromUnit: 'cm', toUnit: 'mm' }
      ];
      const conv = randomChoice(conversions);
      const value = randomInt(1, 20);
      question = `Converti: ${value} ${conv.fromUnit} = ___ ${conv.toUnit}`;
      answer = `${value * conv.factor}`;
      hints = [`1 ${conv.fromUnit} = ${conv.factor} ${conv.toUnit}`];

    } else if (difficulty === DIFFICULTY.MID) {
      const conversions = [
        { factor: 1000, fromUnit: 'kg', toUnit: 'g' },
        { factor: 1000, fromUnit: 'l', toUnit: 'ml' },
        { factor: 100, fromUnit: 'hg', toUnit: 'g' }
      ];
      const conv = randomChoice(conversions);
      const reverse = randomChoice([true, false]);
      if (!reverse) {
        const value = randomInt(1, 15);
        question = `Converti: ${value} ${conv.fromUnit} = ___ ${conv.toUnit}`;
        answer = `${value * conv.factor}`;
        hints = [`1 ${conv.fromUnit} = ${conv.factor} ${conv.toUnit}`];
      } else {
        const value = randomInt(1, 15) * conv.factor;
        question = `Converti: ${value} ${conv.toUnit} = ___ ${conv.fromUnit}`;
        answer = `${value / conv.factor}`;
        hints = [`${conv.factor} ${conv.toUnit} = 1 ${conv.fromUnit}`];
      }

    } else {
      const conversions = [
        { factor: 1000000, fromUnit: 'km', toUnit: 'mm' },
        { factor: 100000, fromUnit: 'km', toUnit: 'cm' },
        { factor: 1000000, fromUnit: 't', toUnit: 'g' }
      ];
      const conv = randomChoice(conversions);
      const value = randomInt(1, 9);
      question = `Converti: ${value} ${conv.fromUnit} = ___ ${conv.toUnit}`;
      answer = `${value * conv.factor}`;
      hints = [`1 ${conv.fromUnit} = ${conv.factor.toLocaleString('it-IT')} ${conv.toUnit}`];
    }

    exercises.push(makeExercise(topicId, i, { question, answer, difficulty, hints, type: 'calcolo', generator: 'generateMisureExercises' }));
  }

  return exercises;
}

// ============================================================================
// FUNZIONE DI ESPORTAZIONE PRINCIPALE
// ============================================================================

export function generateGrade6RelazioniEFunzioniExercises(topicId, difficulty = DIFFICULTY.LOW, count = 10) {
  const topicGenerators = {
    'grado6_relazioni_coordinate': generateCoordinateExercises,
    'grado6_relazioni_problemi': generateProblemiExercises,
    'grado6_relazioni_misure': generateMisureExercises
  };

  const generator = topicGenerators[topicId];

  if (generator) {
    return generator(topicId, difficulty, count);
  }

  console.warn(`Nessun generatore trovato per l'argomento: ${topicId}`);
  return generateCoordinateExercises(topicId, difficulty, count);
}
