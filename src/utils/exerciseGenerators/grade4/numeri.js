/**
 * Generatori di Esercizi per Grado 4 - Nucleo Numeri
 * Basato sul programma ministeriale italiano
 *
 * Argomenti coperti:
 * - Numerazione fino a 100.000
 * - Numeri decimali
 * - Frazioni equivalenti
 * - Confronto tra frazioni
 * - Calcolo della frazione di un numero
 * - Percentuali semplici
 */

import { randomInt, randomChoice } from '../../random.js';
import { DIFFICULTY } from '../../../data/constants.js';

function makeExercise(topicId, i, { question, answer, difficulty, hints, type = 'aperta', answerType = 'string', generator }) {
  return {
    id: `exercise_${topicId}_${i}_${Date.now()}`,
    topicId: topicId,
    type: type,
    question: question,
    answer: { type: answerType, value: answer },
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
// GENERATORE: NUMERAZIONE FINO A 100.000
// ============================================================================

export function generateNumerazione100000Exercises(topicId, difficulty = DIFFICULTY.LOW, count = 10) {
  const exercises = [];

  for (let i = 0; i < count; i++) {
    let question, answer, hints;

    if (difficulty === DIFFICULTY.LOW) {
      const variant = randomChoice(['migliaia', 'cifra_finale']);
      const num = randomInt(1000, 99999);

      switch (variant) {
        case 'migliaia': {
          question = `Nel numero ${num}, quante migliaia intere contiene?`;
          answer = Math.floor(num / 1000).toString() + ' migliaia';
          hints = ['Dividi il numero per 1000 e prendi la parte intera'];
          break;
        }
        case 'cifra_finale': {
          question = `Qual è la cifra delle unità nel numero ${num}?`;
          answer = (num % 10).toString();
          hints = ['La cifra delle unità è l\'ultima cifra a destra'];
          break;
        }
      }

    } else if (difficulty === DIFFICULTY.MID) {
      const variant = randomChoice(['confronta', 'ordina']);

      switch (variant) {
        case 'confronta': {
          const a = randomInt(1000, 99999);
          let b = randomInt(1000, 99999);
          while (b === a) b = randomInt(1000, 99999);
          question = `Quale simbolo (>, <) metti tra ${a} e ${b}?`;
          answer = a > b ? '>' : '<';
          hints = ['Confronta prima le decine di migliaia, poi le migliaia, poi le centinaia'];
          break;
        }
        case 'ordina': {
          const numeri = Array.from({ length: 3 }, () => randomInt(1000, 99999));
          question = `Ordina questi numeri dal più piccolo al più grande: ${numeri.join(', ')}`;
          answer = [...numeri].sort((a, b) => a - b).join(', ');
          hints = ['Confronta prima le decine di migliaia, poi via via le cifre successive'];
          break;
        }
      }

    } else {
      const variant = randomChoice(['scomponi', 'componi']);

      switch (variant) {
        case 'scomponi': {
          const num = randomInt(10000, 99999);
          const dm = Math.floor(num / 10000);
          const m = Math.floor((num % 10000) / 1000);
          const h = Math.floor((num % 1000) / 100);
          const t = Math.floor((num % 100) / 10);
          const u = num % 10;
          question = `Scomponi il numero ${num} in decine di migliaia, migliaia, centinaia, decine e unità`;
          answer = `${dm}DM + ${m}M + ${h}C + ${t}D + ${u}U`;
          hints = [`${num} = ${dm * 10000} + ${m * 1000} + ${h * 100} + ${t * 10} + ${u}`];
          break;
        }
        case 'componi': {
          const dm = randomInt(1, 9);
          const m = randomInt(0, 9);
          const h = randomInt(0, 9);
          const t = randomInt(0, 9);
          const u = randomInt(0, 9);
          const num = dm * 10000 + m * 1000 + h * 100 + t * 10 + u;
          question = `Componi il numero con ${dm} decine di migliaia, ${m} migliaia, ${h} centinaia, ${t} decine e ${u} unità`;
          answer = num.toString();
          hints = [`${dm}DM = ${dm * 10000}, ${m}M = ${m * 1000}, ${h}C = ${h * 100}, ${t}D = ${t * 10}, ${u}U = ${u}`];
          break;
        }
      }
    }

    exercises.push(makeExercise(topicId, i, { question, answer, difficulty, hints, generator: 'generateNumerazione100000Exercises' }));
  }

  return exercises;
}

// ============================================================================
// GENERATORE: NUMERI DECIMALI
// ============================================================================

export function generateDecimaliExercises(topicId, difficulty = DIFFICULTY.LOW, count = 10) {
  const exercises = [];

  for (let i = 0; i < count; i++) {
    let question, answer, hints;

    if (difficulty === DIFFICULTY.LOW) {
      const variant = randomChoice(['addizione', 'sottrazione']);

      switch (variant) {
        case 'addizione': {
          const a = (randomInt(10, 500) / 10).toFixed(1);
          const b = (randomInt(10, 500) / 10).toFixed(1);
          question = `Calcola: ${a} + ${b} = ___`;
          answer = (parseFloat(a) + parseFloat(b)).toFixed(1);
          hints = ['Allinea la virgola e somma come nei numeri interi'];
          break;
        }
        case 'sottrazione': {
          const a = (randomInt(100, 500) / 10).toFixed(1);
          const b = (randomInt(10, parseFloat(a) * 10 - 10) / 10).toFixed(1);
          question = `Calcola: ${a} - ${b} = ___`;
          answer = (parseFloat(a) - parseFloat(b)).toFixed(1);
          hints = ['Allinea la virgola e sottrai come nei numeri interi'];
          break;
        }
      }

    } else if (difficulty === DIFFICULTY.MID) {
      const variant = randomChoice(['sottrazione', 'moltiplica_10_100']);

      switch (variant) {
        case 'sottrazione': {
          const a = (randomInt(100, 900) / 10).toFixed(1);
          const b = (randomInt(10, parseFloat(a) * 10 - 10) / 10).toFixed(1);
          question = `Calcola: ${a} - ${b} = ___`;
          answer = (parseFloat(a) - parseFloat(b)).toFixed(1);
          hints = ['Allinea la virgola e sottrai come nei numeri interi'];
          break;
        }
        case 'moltiplica_10_100': {
          const a = (randomInt(10, 99) / 10).toFixed(1);
          const fattore = randomChoice([10, 100]);
          question = `Calcola: ${a} x ${fattore} = ___`;
          answer = (parseFloat(a) * fattore).toString();
          hints = [`Moltiplicare per ${fattore} sposta la virgola di ${fattore === 10 ? '1 posto' : '2 posti'} a destra`];
          break;
        }
      }

    } else {
      const variant = randomChoice(['moltiplicazione', 'divisione']);

      switch (variant) {
        case 'moltiplicazione': {
          const a = (randomInt(10, 99) / 10).toFixed(1);
          const b = randomInt(2, 9);
          question = `Calcola: ${a} x ${b} = ___`;
          answer = (parseFloat(a) * b).toFixed(1);
          hints = ['Moltiplica ignorando la virgola, poi rimettila nel risultato'];
          break;
        }
        case 'divisione': {
          const divisor = randomInt(2, 5);
          const result = randomInt(10, 99) / 10;
          const dividend = (result * divisor).toFixed(1);
          question = `Calcola: ${dividend} : ${divisor} = ___`;
          answer = result.toFixed(1);
          hints = [`Pensa: ${divisor} x ___ = ${dividend}`];
          break;
        }
      }
    }

    exercises.push(makeExercise(topicId, i, { question, answer, difficulty, hints, type: 'calcolo', answerType: 'number', generator: 'generateDecimaliExercises' }));
  }

  return exercises;
}

// ============================================================================
// GENERATORE: FRAZIONI EQUIVALENTI
// ============================================================================

export function generateFrazioniEquivalentiExercises(topicId, difficulty = DIFFICULTY.LOW, count = 10) {
  const exercises = [];

  for (let i = 0; i < count; i++) {
    let question, answer, hints;

    if (difficulty === DIFFICULTY.LOW) {
      const variant = randomChoice(['trova_equivalente', 'verifica_moltiplicazione']);
      const num = randomInt(1, 5);
      const den = randomInt(num + 1, 8);
      const fattore = randomInt(2, 4);

      switch (variant) {
        case 'trova_equivalente': {
          question = `Trova una frazione equivalente a ${num}/${den} moltiplicando per ${fattore}`;
          answer = `${num * fattore}/${den * fattore}`;
          hints = [`Moltiplica sia numeratore che denominatore per ${fattore}`];
          break;
        }
        case 'verifica_moltiplicazione': {
          const isTrue = randomInt(0, 1) === 0;
          const claimedNum = isTrue ? num * fattore : num * fattore + 1;
          const claimedDen = den * fattore;
          question = `È vero che ${num}/${den} è equivalente a ${claimedNum}/${claimedDen}?`;
          answer = isTrue ? 'vero' : 'falso';
          hints = [`Moltiplica numeratore e denominatore di ${num}/${den} per lo stesso numero e confronta`];
          break;
        }
      }

    } else if (difficulty === DIFFICULTY.MID) {
      const variant = randomChoice(['verifica_equivalenza', 'trova_fattore']);
      const baseNum = randomInt(1, 4);
      const baseDen = randomInt(baseNum + 1, 6);
      const fattore = randomInt(2, 5);
      const num = baseNum * fattore;
      const den = baseDen * fattore;

      switch (variant) {
        case 'verifica_equivalenza': {
          question = `${num}/${den} è equivalente a ${baseNum}/${baseDen}? Semplifica per verificare.`;
          answer = 'sì, sono equivalenti';
          hints = [`Dividi numeratore e denominatore per il MCD (${fattore})`];
          break;
        }
        case 'trova_fattore': {
          question = `Le frazioni ${baseNum}/${baseDen} e ${num}/${den} sono equivalenti. Per quale numero è stato moltiplicato numeratore e denominatore?`;
          answer = fattore.toString();
          hints = [`Dividi ${num} per ${baseNum} (o ${den} per ${baseDen})`];
          break;
        }
      }

    } else {
      const variant = randomChoice(['semplifica', 'gia_minimi_termini']);
      const den = randomChoice([4, 6, 8, 9, 12]);
      const num = randomInt(2, den - 1);
      const divisor = gcd(num, den);

      switch (variant) {
        case 'semplifica': {
          question = `Semplifica la frazione ${num}/${den} ai minimi termini`;
          answer = `${num / divisor}/${den / divisor}`;
          hints = [`Trova il MCD tra ${num} e ${den}, poi dividi entrambi per esso`];
          break;
        }
        case 'gia_minimi_termini': {
          const isAlready = divisor === 1;
          question = `La frazione ${num}/${den} è già ridotta ai minimi termini?`;
          answer = isAlready ? 'sì' : 'no';
          hints = ['Controlla se numeratore e denominatore hanno un divisore comune maggiore di 1'];
          break;
        }
      }
    }

    exercises.push(makeExercise(topicId, i, { question, answer, difficulty, hints, generator: 'generateFrazioniEquivalentiExercises' }));
  }

  return exercises;
}

// ============================================================================
// GENERATORE: CONFRONTO TRA FRAZIONI
// ============================================================================

export function generateFrazioniConfrontoExercises(topicId, difficulty = DIFFICULTY.LOW, count = 10) {
  const exercises = [];

  for (let i = 0; i < count; i++) {
    let question, answer, hints;

    if (difficulty === DIFFICULTY.LOW) {
      const variant = randomChoice(['trova_maggiore', 'simbolo']);
      const den = randomInt(3, 10);
      const num1 = randomInt(1, den - 1);
      let num2 = randomInt(1, den - 1);
      while (num2 === num1) num2 = randomInt(1, den - 1);

      switch (variant) {
        case 'trova_maggiore': {
          question = `Confronta ${num1}/${den} e ${num2}/${den}: quale è maggiore?`;
          answer = num1 > num2 ? `${num1}/${den}` : `${num2}/${den}`;
          hints = ['Con lo stesso denominatore, confronta i numeratori'];
          break;
        }
        case 'simbolo': {
          question = `Inserisci il simbolo corretto (>, <): ${num1}/${den} ___ ${num2}/${den}`;
          answer = num1 > num2 ? '>' : '<';
          hints = ['Con lo stesso denominatore, confronta direttamente i numeratori'];
          break;
        }
      }

    } else if (difficulty === DIFFICULTY.MID) {
      const variant = randomChoice(['trova_maggiore', 'simbolo']);
      const num = randomInt(1, 5);
      const den1 = randomInt(num + 1, 8);
      let den2 = randomInt(num + 1, 8);
      while (den2 === den1) den2 = randomInt(num + 1, 8);

      switch (variant) {
        case 'trova_maggiore': {
          question = `Confronta ${num}/${den1} e ${num}/${den2}: quale è maggiore?`;
          answer = den1 < den2 ? `${num}/${den1}` : `${num}/${den2}`;
          hints = ['Con lo stesso numeratore, è maggiore la frazione con denominatore minore'];
          break;
        }
        case 'simbolo': {
          question = `Inserisci il simbolo corretto (>, <): ${num}/${den1} ___ ${num}/${den2}`;
          answer = den1 < den2 ? '>' : '<';
          hints = ['Con lo stesso numeratore, è maggiore la frazione con denominatore minore'];
          break;
        }
      }

    } else {
      const variant = randomChoice(['riduci_comune', 'diretta_incrociata']);

      switch (variant) {
        case 'riduci_comune': {
          const den1 = randomInt(2, 6);
          const den2 = randomInt(2, 6);
          const num1 = randomInt(1, den1 - 1 || 1);
          const num2 = randomInt(1, den2 - 1 || 1);
          const comuneDen = den1 * den2;
          const num1Comune = num1 * den2;
          const num2Comune = num2 * den1;
          question = `Confronta ${num1}/${den1} e ${num2}/${den2} riducendo allo stesso denominatore`;
          answer = `${num1}/${den1} = ${num1Comune}/${comuneDen}, ${num2}/${den2} = ${num2Comune}/${comuneDen} -> ${num1Comune > num2Comune ? `${num1}/${den1} è maggiore` : num1Comune < num2Comune ? `${num2}/${den2} è maggiore` : 'sono uguali'}`;
          hints = ['Trova un denominatore comune moltiplicando i due denominatori'];
          break;
        }
        case 'diretta_incrociata': {
          const den1 = randomInt(2, 8);
          const den2 = randomInt(2, 8);
          const num1 = randomInt(1, den1 - 1 || 1);
          const num2 = randomInt(1, den2 - 1 || 1);
          question = `Quale frazione è maggiore: ${num1}/${den1} o ${num2}/${den2}?`;
          answer = (num1 * den2) > (num2 * den1) ? `${num1}/${den1}` : (num1 * den2) < (num2 * den1) ? `${num2}/${den2}` : 'sono uguali';
          hints = [`Moltiplica in croce: ${num1}x${den2} contro ${num2}x${den1}`];
          break;
        }
      }
    }

    exercises.push(makeExercise(topicId, i, { question, answer, difficulty, hints, generator: 'generateFrazioniConfrontoExercises' }));
  }

  return exercises;
}

// ============================================================================
// GENERATORE: CALCOLO DELLA FRAZIONE DI UN NUMERO
// ============================================================================

export function generateFrazioneNumeroExercises(topicId, difficulty = DIFFICULTY.LOW, count = 10) {
  const exercises = [];

  for (let i = 0; i < count; i++) {
    let question, answer, hints;

    if (difficulty === DIFFICULTY.LOW) {
      const variant = randomChoice(['calcola_frazione', 'quante_restano']);
      const den = randomChoice([2, 4, 5]);
      const num = randomInt(1, den - 1);
      const totale = den * randomInt(2, 10);

      switch (variant) {
        case 'calcola_frazione': {
          question = `Calcola ${num}/${den} di ${totale}`;
          answer = ((totale / den) * num).toString();
          hints = [`Dividi ${totale} per ${den}, poi moltiplica per ${num}`];
          break;
        }
        case 'quante_restano': {
          const usate = (totale / den) * num;
          question = `Hai ${totale} caramelle e ne usi ${num}/${den}. Quante te ne restano?`;
          answer = (totale - usate).toString();
          hints = [`Calcola ${num}/${den} di ${totale} (= ${usate}), poi sottrai da ${totale}`];
          break;
        }
      }

    } else if (difficulty === DIFFICULTY.MID) {
      const variant = randomChoice(['diretto', 'resto_frazione']);
      const den = randomInt(3, 10);
      const num = randomInt(1, den - 1);
      const totale = den * randomInt(3, 15);
      const oggetto = randomChoice(['euro', 'caramelle', 'pagine', 'chilometri']);

      switch (variant) {
        case 'diretto': {
          question = `Marco ha ${totale} ${oggetto} e ne usa ${num}/${den}. Quanti ${oggetto} ha usato?`;
          answer = ((totale / den) * num).toString();
          hints = [`Calcola ${totale} : ${den} x ${num}`];
          break;
        }
        case 'resto_frazione': {
          const usati = (totale / den) * num;
          question = `Marco ha ${totale} ${oggetto} e ne usa ${num}/${den}. Quanti ${oggetto} gli rimangono?`;
          answer = (totale - usati).toString();
          hints = [`Calcola quanti ${oggetto} usa (${num}/${den} di ${totale}), poi sottrai dal totale`];
          break;
        }
      }

    } else {
      const variant = randomChoice(['trova_intero', 'trova_complemento']);
      const den = randomInt(3, 8);
      const num = randomInt(1, den - 1);

      switch (variant) {
        case 'trova_intero': {
          const parte = randomInt(2, 20);
          const totale = (parte * den) / num;
          question = `Se ${num}/${den} di un numero è ${parte}, qual è il numero intero?`;
          answer = totale.toString();
          hints = [`Dividi ${parte} per ${num}, poi moltiplica per ${den}`];
          break;
        }
        case 'trova_complemento': {
          const parte = randomInt(2, 20);
          const totale = (parte * den) / num;
          const complemento = totale - parte;
          question = `${num}/${den} di un numero è ${parte}. Quanto vale il resto del numero (la parte NON coperta da ${num}/${den})?`;
          answer = complemento.toString();
          hints = [`Trova prima il numero intero (${parte} : ${num} x ${den}), poi sottrai ${parte}`];
          break;
        }
      }
    }

    exercises.push(makeExercise(topicId, i, { question, answer, difficulty, hints, generator: 'generateFrazioneNumeroExercises' }));
  }

  return exercises;
}

// ============================================================================
// GENERATORE: PERCENTUALI SEMPLICI
// ============================================================================

export function generatePercentualiExercises(topicId, difficulty = DIFFICULTY.LOW, count = 10) {
  const exercises = [];

  for (let i = 0; i < count; i++) {
    let question, answer, hints;

    if (difficulty === DIFFICULTY.LOW) {
      const variant = randomChoice(['calcola', 'vero_falso']);
      const perc = randomChoice([10, 50]);
      const num = randomInt(1, 20) * 10;

      switch (variant) {
        case 'calcola': {
          question = `Calcola il ${perc}% di ${num}`;
          answer = ((num * perc) / 100).toString();
          hints = perc === 10 ? ['Il 10% si trova dividendo per 10'] : ['Il 50% si trova dividendo per 2'];
          break;
        }
        case 'vero_falso': {
          const correctValue = (num * perc) / 100;
          const isTrue = randomInt(0, 1) === 0;
          const claimedValue = isTrue ? correctValue : correctValue + randomChoice([-num / 10, num / 10, -5, 5]);
          question = `È vero che il ${perc}% di ${num} è ${claimedValue}?`;
          answer = isTrue ? 'vero' : 'falso';
          hints = perc === 10 ? ['Il 10% si trova dividendo per 10'] : ['Il 50% si trova dividendo per 2'];
          break;
        }
      }

    } else if (difficulty === DIFFICULTY.MID) {
      const variant = randomChoice(['calcola_25', 'problema_20']);

      switch (variant) {
        case 'calcola_25': {
          const perc = 25;
          const num = randomInt(1, 25) * 4;
          question = `Calcola il ${perc}% di ${num}`;
          answer = ((num * perc) / 100).toString();
          hints = ['Il 25% si trova dividendo per 4'];
          break;
        }
        case 'problema_20': {
          const num = randomInt(1, 25) * 5;
          question = `In una classe di ${num} alunni, il 20% ha gli occhi verdi. Quanti alunni hanno gli occhi verdi?`;
          answer = ((num * 20) / 100).toString();
          hints = ['Il 20% si trova dividendo per 5'];
          break;
        }
      }

    } else {
      const variant = randomChoice(['sconto', 'prezzo_originale']);

      switch (variant) {
        case 'sconto': {
          const perc = randomChoice([10, 25, 50]);
          const prezzo = randomInt(10, 20) * 10;
          const sconto = (prezzo * perc) / 100;
          question = `Un oggetto costa ${prezzo} euro e ha uno sconto del ${perc}%. Quanto costa dopo lo sconto?`;
          answer = (prezzo - sconto).toString() + ' euro';
          hints = [`Calcola prima lo sconto (${perc}% di ${prezzo}), poi sottrailo dal prezzo`];
          break;
        }
        case 'prezzo_originale': {
          const perc = randomChoice([10, 25, 50]);
          const prezzoOriginale = randomInt(10, 20) * 10;
          const scontoValore = (prezzoOriginale * perc) / 100;
          const prezzoScontato = prezzoOriginale - scontoValore;
          question = `Un oggetto scontato del ${perc}% costa ora ${prezzoScontato} euro. Quanto costava prima dello sconto?`;
          answer = prezzoOriginale.toString() + ' euro';
          hints = [`Il prezzo scontato è il ${100 - perc}% del prezzo originale`];
          break;
        }
      }
    }

    exercises.push(makeExercise(topicId, i, { question, answer, difficulty, hints, generator: 'generatePercentualiExercises' }));
  }

  return exercises;
}

// ============================================================================
// FUNZIONE DI ESPORTAZIONE PRINCIPALE
// ============================================================================

export function generateGrade4NumeriExercises(topicId, difficulty = DIFFICULTY.LOW, count = 10) {
  const topicGenerators = {
    'grado4_numeri_numerazione_100000': generateNumerazione100000Exercises,
    'grado4_numeri_decimali': generateDecimaliExercises,
    'grado4_numeri_frazioni_equivalenti': generateFrazioniEquivalentiExercises,
    'grado4_numeri_frazioni_confronto': generateFrazioniConfrontoExercises,
    'grado4_numeri_frazione_numero': generateFrazioneNumeroExercises,
    'grado4_numeri_percentuali': generatePercentualiExercises
  };

  const generator = topicGenerators[topicId];

  if (generator) {
    return generator(topicId, difficulty, count);
  }

  console.warn(`Nessun generatore trovato per l'argomento: ${topicId}`);
  return generateNumerazione100000Exercises(topicId, difficulty, count);
}
