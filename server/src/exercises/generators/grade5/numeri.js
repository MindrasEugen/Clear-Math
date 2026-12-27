/**
 * Generatori di Esercizi per Grado 5 - Nucleo Numeri
 * Basato sul programma ministeriale italiano
 *
 * Argomenti coperti:
 * - Numerazione oltre il milione
 * - Numeri relativi
 * - Concetto di divisibilita
 * - Criteri di divisibilita
 * - Potenze
 * - Percentuali avanzate
 */

import { randomInt, randomChoice } from '../../random.js';
import { DIFFICULTY } from '../../../data/constants.js';
import { createExerciseFactory } from '../../makeExercise.js';

// Costruzione comune degli esercizi (Tappa 19): qui solo le differenze di questo file
const makeExercise = createExerciseFactory({ estimatedTime: 3 });

function isPrime(n) {
  if (n < 2) return false;
  for (let d = 2; d * d <= n; d++) {
    if (n % d === 0) return false;
  }
  return true;
}

// ============================================================================
// GENERATORE: NUMERAZIONE OLTRE IL MILIONE
// ============================================================================

export function generateNumerazioneMilioneExercises(topicId, difficulty = DIFFICULTY.LOW, count = 10) {
  const exercises = [];

  for (let i = 0; i < count; i++) {
    let question, answer, hints, template;

    if (difficulty === DIFFICULTY.LOW) {
      const variant = randomChoice(['milioni_contenuti', 'componi_numero']);
      switch (variant) {
        case 'milioni_contenuti': {
          const milioni = randomInt(1, 999);
          const resto = randomInt(0, 999999);
          const num = milioni * 1000000 + resto;
          question = `Quante volte "un milione" è contenuto nel numero ${num}?`;
          answer = milioni.toString();
          hints = ['Dividi il numero per 1.000.000 e prendi la parte intera'];
          template = {
            key: 'grado5.numeri.numerazione_milione.milioni_contenuti',
            family: 'composizione_scomposizione',
            params: { num }
          };
          break;
        }
        case 'componi_numero': {
          const milioni = randomInt(1, 99);
          const migliaia = randomInt(1, 999);
          question = `Scrivi in cifre ${milioni} milioni e ${migliaia} mila.`;
          answer = (milioni * 1000000 + migliaia * 1000).toString();
          hints = ['Un milione vale 1.000.000 e un migliaio vale 1.000'];
          template = {
            key: 'grado5.numeri.numerazione_milione.componi_numero',
            family: 'composizione_scomposizione',
            params: { milioni, migliaia }
          };
          break;
        }
      }

    } else if (difficulty === DIFFICULTY.MID) {
      const variant = randomChoice(['confronto', 'valore_cifra']);
      switch (variant) {
        case 'confronto': {
          const a = randomInt(1000000, 999999999);
          let b = randomInt(1000000, 999999999);
          while (b === a) b = randomInt(1000000, 999999999);
          question = `Quale simbolo (>, <) metti tra ${a.toLocaleString('it-IT')} ` +
            `e ${b.toLocaleString('it-IT')}?`;
          answer = a > b ? '>' : '<';
          hints = ['Confronta cifra per cifra partendo da sinistra'];
          template = {
            key: 'grado5.numeri.numerazione_milione.confronto',
            family: 'confronto',
            params: { a, b }
          };
          break;
        }
        case 'valore_cifra': {
          const cifra = randomInt(1, 9);
          const resto = randomInt(0, 9999999);
          const num = cifra * 10000000 + resto;
          question = `Qual è il valore della cifra delle decine di milioni nel numero ${num}?`;
          answer = (cifra * 10000000).toString();
          hints = ['Ogni decina di milioni vale 10.000.000'];
          template = {
            key: 'grado5.numeri.numerazione_milione.valore_cifra',
            family: 'composizione_scomposizione',
            params: { num }
          };
          break;
        }
      }

    } else {
      const variant = randomChoice(['milioni_in_miliardi', 'completamento_miliardo']);
      switch (variant) {
        case 'milioni_in_miliardi': {
          const miliardi = randomInt(1, 9);
          const milioni = randomInt(0, 999);
          question = `Quanti milioni ci sono in ${miliardi} miliardi e ${milioni} milioni?`;
          answer = (miliardi * 1000 + milioni).toString() + ' milioni';
          hints = ['1 miliardo = 1000 milioni, poi aggiungi i milioni in più'];
          template = {
            key: 'grado5.numeri.numerazione_milione.milioni_in_miliardi',
            family: 'conversione',
            params: { miliardi, milioni }
          };
          break;
        }
        case 'completamento_miliardo': {
          const milioni = randomInt(1, 999);
          question = `Quanti milioni mancano a ${milioni} milioni per arrivare a un miliardo?`;
          answer = `${1000 - milioni} milioni`;
          hints = ['Un miliardo equivale a 1000 milioni'];
          template = {
            key: 'grado5.numeri.numerazione_milione.completamento_miliardo',
            family: 'dato_mancante',
            params: { milioni }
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
      generator: 'generateNumerazioneMilioneExercises',
      template
    }));
  }

  return exercises;
}

// ============================================================================
// GENERATORE: NUMERI RELATIVI
// ============================================================================

export function generateNumeriRelativiExercises(topicId, difficulty = DIFFICULTY.LOW, count = 10) {
  const exercises = [];

  for (let i = 0; i < count; i++) {
    let question, answer, hints, template;

    if (difficulty === DIFFICULTY.LOW) {
      const variant = randomChoice(['temperatura_maggiore', 'temperatura_opposta']);
      switch (variant) {
        case 'temperatura_maggiore': {
          const temp1 = randomInt(-10, 15);
          let temp2 = randomInt(-10, 15);
          while (temp2 === temp1) temp2 = randomInt(-10, 15);
          question = `La temperatura ieri era ${temp1}°C e oggi è ${temp2}°C. ` +
            'Qual è la temperatura più alta?';
          answer = Math.max(temp1, temp2).toString() + '°C';
          hints = ['Sulla retta numerica, i numeri più a destra sono maggiori (anche tra i negativi)'];
          template = {
            key: 'grado5.numeri.numeri_relativi.temperatura_maggiore',
            family: 'confronto',
            params: { temp1, temp2 }
          };
          break;
        }
        case 'temperatura_opposta': {
          const temperatura = randomInt(1, 10);
          question = `Qual è la temperatura opposta a ${temperatura}°C rispetto a 0°C?`;
          answer = `${-temperatura}°C`;
          hints = ['La temperatura opposta ha la stessa distanza da zero e segno diverso'];
          template = {
            key: 'grado5.numeri.numeri_relativi.temperatura_opposta',
            family: 'calcolo_diretto',
            params: { temperatura }
          };
          break;
        }
      }

    } else if (difficulty === DIFFICULTY.MID) {
      const variant = randomChoice(['altitudine_vicina', 'variazione_temperatura']);
      switch (variant) {
        case 'altitudine_vicina': {
          const alt1 = randomInt(-200, 2000);
          let alt2 = randomInt(-200, 2000);
          while (Math.abs(alt1) === Math.abs(alt2)) alt2 = randomInt(-200, 2000);
          question = `Un'altitudine di ${alt1} m e una di ${alt2} m: ` +
            'quale delle due è più vicina al livello del mare (0)?';
          answer = Math.abs(alt1) < Math.abs(alt2) ? `${alt1} m` : `${alt2} m`;
          hints = ['Confronta la distanza dal valore 0, ignorando il segno'];
          template = {
            key: 'grado5.numeri.numeri_relativi.altitudine_vicina',
            family: 'confronto',
            params: { alt1, alt2 }
          };
          break;
        }
        case 'variazione_temperatura': {
          const iniziale = randomInt(-5, 5);
          const aumento = randomInt(2, 10);
          question = `La temperatura è ${iniziale}°C e sale di ${aumento}°C. Qual è la nuova temperatura?`;
          answer = `${iniziale + aumento}°C`;
          hints = ['Sulla retta numerica spostati verso destra'];
          template = {
            key: 'grado5.numeri.numeri_relativi.variazione_temperatura',
            family: 'calcolo_diretto',
            params: { iniziale, aumento }
          };
          break;
        }
      }

    } else {
      const variant = randomChoice(['somma_relativi', 'discesa_piani']);
      switch (variant) {
        case 'somma_relativi': {
          const a = randomInt(-20, 20);
          const b = randomInt(-20, 20);
          question = `Calcola: ${a} + (${b}) = ___`;
          answer = (a + b).toString();
          hints = [
            'Se i segni sono uguali sommi i valori assoluti, se diversi sottrai il minore dal maggiore'
          ];
          template = {
            key: 'grado5.numeri.numeri_relativi.somma_relativi',
            family: 'calcolo_diretto',
            params: { a, b }
          };
          break;
        }
        case 'discesa_piani': {
          const piano = randomInt(1, 5);
          const discesa = randomInt(piano + 1, piano + 6);
          question = `Un ascensore parte dal piano ${piano} e scende di ${discesa} piani. ` +
            'A quale piano arriva?';
          answer = (piano - discesa).toString();
          hints = ['Sottrai i piani percorsi dal piano di partenza'];
          template = {
            key: 'grado5.numeri.numeri_relativi.discesa_piani',
            family: 'problema_contesto',
            params: { piano, discesa }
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
      type: 'calcolo',
      generator: 'generateNumeriRelativiExercises',
      template
    }));
  }

  return exercises;
}

// ============================================================================
// GENERATORE: CONCETTO DI DIVISIBILITA
// ============================================================================

export function generateDivisibilitaExercises(topicId, difficulty = DIFFICULTY.LOW, count = 10) {
  const exercises = [];

  for (let i = 0; i < count; i++) {
    let question, answer, hints, template;

    if (difficulty === DIFFICULTY.LOW) {
      const variant = randomChoice(['primo_composto', 'multiplo_successivo']);
      switch (variant) {
        case 'primo_composto': {
          const num = randomInt(2, 50);
          question = `Il numero ${num} è primo o composto?`;
          answer = isPrime(num) ? 'primo' : 'composto';
          hints = ['Un numero primo ha solo 1 e se stesso come divisori'];
          template = {
            key: 'grado5.numeri.divisibilita.primo_composto',
            family: 'classificazione',
            params: { num }
          };
          break;
        }
        case 'multiplo_successivo': {
          const base = randomInt(2, 9);
          const fattore = randomInt(2, 9);
          question = `Qual è il multiplo di ${base} subito successivo a ${base * fattore}?`;
          answer = (base * (fattore + 1)).toString();
          hints = ['Aggiungi il numero di cui cerchi il multiplo'];
          template = {
            key: 'grado5.numeri.divisibilita.multiplo_successivo',
            family: 'calcolo_diretto',
            params: { base, multiplo: base * fattore }
          };
          break;
        }
      }

    } else if (difficulty === DIFFICULTY.MID) {
      const variant = randomChoice(['elenco_divisori', 'divisore_mancante']);
      switch (variant) {
        case 'elenco_divisori': {
          const num = randomChoice([12, 18, 24, 30, 36, 20, 16]);
          const divisori = [];
          for (let d = 1; d <= num; d++) if (num % d === 0) divisori.push(d);
          question = `Elenca tutti i divisori di ${num}`;
          answer = divisori.join(', ');
          hints = ['Prova a dividere il numero per 1, 2, 3, ... fino al numero stesso'];
          template = {
            key: 'grado5.numeri.divisibilita.elenco_divisori',
            family: 'calcolo_diretto',
            params: { num }
          };
          break;
        }
        case 'divisore_mancante': {
          const a = randomInt(2, 9);
          const b = randomInt(2, 9);
          question = `Completa la divisione esatta: ${a * b} : ___ = ${a}.`;
          answer = b.toString();
          hints = ['Dividi il numero iniziale per il risultato'];
          template = {
            key: 'grado5.numeri.divisibilita.divisore_mancante',
            family: 'dato_mancante',
            params: { dividendo: a * b, a }
          };
          break;
        }
      }

    } else {
      const variant = randomChoice(['fattori_primi', 'minimo_multiplo_comune']);
      switch (variant) {
        case 'fattori_primi': {
          const num = randomChoice([12, 18, 24, 30, 36, 20, 45, 60]);
          const fattori = [];
          let n = num;
          for (let d = 2; d <= n; d++) {
            while (n % d === 0) {
              fattori.push(d);
              n /= d;
            }
          }
          question = `Scomponi ${num} in fattori primi`;
          answer = fattori.join(' x ');
          hints = ['Dividi ripetutamente per i numeri primi più piccoli (2, 3, 5, 7, ...)'];
          template = {
            key: 'grado5.numeri.divisibilita.fattori_primi',
            family: 'composizione_scomposizione',
            params: { num }
          };
          break;
        }
        case 'minimo_multiplo_comune': {
          const coppia = randomChoice([[2, 3], [3, 4], [4, 6], [5, 6], [6, 8]]);
          const [a, b] = coppia;
          let multiplo = Math.max(a, b);
          while (multiplo % a !== 0 || multiplo % b !== 0) multiplo++;
          question = `Qual è il più piccolo multiplo comune diverso da zero di ${a} e ${b}?`;
          answer = multiplo.toString();
          hints = ['Scrivi i multipli dei due numeri e cerca il primo in comune diverso da zero'];
          template = {
            key: 'grado5.numeri.divisibilita.minimo_multiplo_comune',
            family: 'calcolo_diretto',
            params: { a, b }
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
      generator: 'generateDivisibilitaExercises',
      template
    }));
  }

  return exercises;
}

// ============================================================================
// GENERATORE: CRITERI DI DIVISIBILITA
// ============================================================================

export function generateCriteriDivisibilitaExercises(topicId, difficulty = DIFFICULTY.LOW, count = 10) {
  const exercises = [];

  for (let i = 0; i < count; i++) {
    let question, answer, hints, template;

    if (difficulty === DIFFICULTY.LOW) {
      const variant = randomChoice(['verifica_2_5_10', 'cifra_finale']);
      switch (variant) {
        case 'verifica_2_5_10': {
          const num = randomInt(10, 500);
          const divisore = randomChoice([2, 5, 10]);
          question = `Il numero ${num} è divisibile per ${divisore}?`;
          answer = num % divisore === 0 ? 'sì' : 'no';
          hints = [
            divisore === 2 ? 'Divisibile per 2 se l\'ultima cifra è pari' :
            divisore === 5 ? 'Divisibile per 5 se termina per 0 o 5' :
            'Divisibile per 10 se termina per 0'
          ];
          template = {
            key: 'grado5.numeri.criteri_divisibilita.verifica_2_5_10',
            family: 'classificazione',
            params: { num, divisore }
          };
          break;
        }
        case 'cifra_finale': {
          const prefisso = randomInt(1, 99);
          question = `Quale cifra devi aggiungere a destra di ${prefisso} per ottenere un multiplo di 10?`;
          answer = '0';
          hints = ['I multipli di 10 terminano con zero'];
          template = {
            key: 'grado5.numeri.criteri_divisibilita.cifra_finale',
            family: 'dato_mancante',
            params: { prefisso }
          };
          break;
        }
      }

    } else if (difficulty === DIFFICULTY.MID) {
      const variant = randomChoice(['verifica_3', 'prossimo_multiplo_3']);
      switch (variant) {
        case 'verifica_3': {
          const num = randomInt(10, 500);
          question = `Il numero ${num} è divisibile per 3? (somma le cifre)`;
          const sommaCifre = num.toString().split('').reduce((sum, c) => sum + parseInt(c), 0);
          answer = sommaCifre % 3 === 0 ? 'sì' : 'no';
          hints = [`La somma delle cifre è ${sommaCifre}: è divisibile per 3 se anche la somma lo è`];
          template = {
            key: 'grado5.numeri.criteri_divisibilita.verifica_3',
            family: 'classificazione',
            params: { num }
          };
          break;
        }
        case 'prossimo_multiplo_3': {
          const num = randomInt(10, 100);
          const prossimo = num + (3 - num % 3);
          question = `Qual è il più piccolo numero maggiore di ${num} divisibile per 3?`;
          answer = prossimo.toString();
          hints = ['I multipli consecutivi di 3 distano tre unità'];
          template = {
            key: 'grado5.numeri.criteri_divisibilita.prossimo_multiplo_3',
            family: 'calcolo_diretto',
            params: { num }
          };
          break;
        }
      }

    } else {
      const variant = randomChoice(['verifica_9', 'cifra_mancante_9']);
      switch (variant) {
        case 'verifica_9': {
          const num = randomInt(50, 999);
          question = `Il numero ${num} è divisibile per 9? (somma le cifre e verifica)`;
          const sommaCifre = num.toString().split('').reduce((sum, c) => sum + parseInt(c), 0);
          answer = sommaCifre % 9 === 0 ? 'sì' : 'no';
          hints = [`La somma delle cifre è ${sommaCifre}: è divisibile per 9 se anche la somma lo è`];
          template = {
            key: 'grado5.numeri.criteri_divisibilita.verifica_9',
            family: 'classificazione',
            params: { num }
          };
          break;
        }
        case 'cifra_mancante_9': {
          const a = randomInt(1, 7);
          const b = randomInt(1, 8 - a);
          question = `Quale cifra va al posto di □ in ${a}${b}□ per ottenere un numero divisibile per 9?`;
          answer = (9 - a - b).toString();
          hints = ['La somma delle tre cifre deve essere un multiplo di 9'];
          template = {
            key: 'grado5.numeri.criteri_divisibilita.cifra_mancante_9',
            family: 'dato_mancante',
            params: { a, b }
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
      generator: 'generateCriteriDivisibilitaExercises',
      template
    }));
  }

  return exercises;
}

// ============================================================================
// GENERATORE: POTENZE
// ============================================================================

export function generatePotenzeExercises(topicId, difficulty = DIFFICULTY.LOW, count = 10) {
  const exercises = [];

  for (let i = 0; i < count; i++) {
    let question, answer, hints, template;

    if (difficulty === DIFFICULTY.LOW) {
      const variant = randomChoice(['quadrato', 'base_del_quadrato']);
      switch (variant) {
        case 'quadrato': {
          const base = randomInt(2, 9);
          const esp = 2;
          question = `Calcola: ${base}^${esp} = ___`;
          answer = Math.pow(base, esp).toString();
          hints = [`${base}^2 = ${base} x ${base}`];
          template = {
            key: 'grado5.numeri.potenze.quadrato',
            family: 'calcolo_diretto',
            params: { base, esp }
          };
          break;
        }
        case 'base_del_quadrato': {
          const base = randomInt(2, 9);
          question = `Quale numero naturale elevato alla seconda dà ${base * base}?`;
          answer = base.toString();
          hints = ['Cerca il numero che moltiplicato per se stesso dà il risultato'];
          template = {
            key: 'grado5.numeri.potenze.base_del_quadrato',
            family: 'dato_mancante',
            params: { quadrato: base * base }
          };
          break;
        }
      }

    } else if (difficulty === DIFFICULTY.MID) {
      const variant = randomChoice(['potenza_di_dieci', 'esponente_di_dieci']);
      switch (variant) {
        case 'potenza_di_dieci': {
          const esp = randomInt(1, 6);
          question = `Calcola: 10^${esp} = ___`;
          answer = Math.pow(10, esp).toString();
          hints = [`10 elevato a ${esp} è un 1 seguito da ${esp} zeri`];
          template = {
            key: 'grado5.numeri.potenze.potenza_di_dieci',
            family: 'calcolo_diretto',
            params: { esp }
          };
          break;
        }
        case 'esponente_di_dieci': {
          const esp = randomInt(1, 6);
          question = `Completa con l'esponente: 10^___ = ${10 ** esp}.`;
          answer = esp.toString();
          hints = ['Conta gli zeri dopo la cifra 1'];
          template = {
            key: 'grado5.numeri.potenze.esponente_di_dieci',
            family: 'dato_mancante',
            params: { potenza: 10 ** esp }
          };
          break;
        }
      }

    } else {
      const variant = randomChoice(['cubo', 'volume_cubo']);
      switch (variant) {
        case 'cubo': {
          const base = randomInt(2, 5);
          const esp = 3;
          question = `Calcola: ${base}^${esp} = ___`;
          answer = Math.pow(base, esp).toString();
          hints = [`${base}^3 = ${base} x ${base} x ${base}`];
          template = {
            key: 'grado5.numeri.potenze.cubo',
            family: 'calcolo_diretto',
            params: { base, esp }
          };
          break;
        }
        case 'volume_cubo': {
          const lato = randomInt(2, 5);
          question = `Un cubo ha lo spigolo di ${lato} cm. Qual è il suo volume in cm³?`;
          answer = `${lato ** 3} cm³`;
          hints = ['Moltiplica la lunghezza dello spigolo per se stessa tre volte'];
          template = {
            key: 'grado5.numeri.potenze.volume_cubo',
            family: 'problema_contesto',
            params: { lato }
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
      type: 'calcolo',
      generator: 'generatePotenzeExercises',
      template
    }));
  }

  return exercises;
}

// ============================================================================
// GENERATORE: PERCENTUALI AVANZATE
// ============================================================================

export function generatePercentualiAvanzateExercises(topicId, difficulty = DIFFICULTY.LOW, count = 10) {
  const exercises = [];

  for (let i = 0; i < count; i++) {
    let question, answer, hints, template;

    if (difficulty === DIFFICULTY.LOW) {
      const variant = randomChoice(['calcolo_percentuale', 'percentuale_da_cento']);
      switch (variant) {
        case 'calcolo_percentuale': {
          const perc = randomChoice([5, 15, 20, 30]);
          const num = randomInt(2, 20) * 10;
          question = `Calcola il ${perc}% di ${num}`;
          answer = ((num * perc) / 100).toString();
          hints = [`Moltiplica ${num} per ${perc} e dividi per 100`];
          template = {
            key: 'grado5.numeri.percentuali_avanzate.calcolo_percentuale',
            family: 'calcolo_diretto',
            params: { perc, num }
          };
          break;
        }
        case 'percentuale_da_cento': {
          const quantita = randomInt(1, 99);
          question = `In una raccolta di 100 figurine, ${quantita} sono animali. ` +
            'Quale percentuale rappresentano?';
          answer = `${quantita}%`;
          hints = ['La percentuale indica quante parti ci sono su 100'];
          template = {
            key: 'grado5.numeri.percentuali_avanzate.percentuale_da_cento',
            family: 'conversione',
            params: { quantita }
          };
          break;
        }
      }

    } else if (difficulty === DIFFICULTY.MID) {
      const variant = randomChoice(['risparmio', 'prezzo_scontato']);
      switch (variant) {
        case 'risparmio': {
          const perc = randomChoice([10, 20, 30, 40]);
          const prezzo = randomInt(20, 100);
          const sconto = (prezzo * perc) / 100;
          question = `Un oggetto costa ${prezzo} euro con uno sconto del ${perc}%. Quanto si risparmia?`;
          answer = sconto.toString() + ' euro';
          hints = [`Calcola il ${perc}% di ${prezzo}`];
          template = {
            key: 'grado5.numeri.percentuali_avanzate.risparmio',
            family: 'problema_contesto',
            params: { perc, prezzo }
          };
          break;
        }
        case 'prezzo_scontato': {
          const perc = randomChoice([10, 20, 25, 50]);
          const prezzo = randomInt(2, 20) * 10;
          const finale = (prezzo * (100 - perc)) / 100;
          question = `Un libro costa ${prezzo} euro e ha uno sconto del ${perc}%. ` +
            'Quanto costa dopo lo sconto?';
          answer = `${finale} euro`;
          hints = ['Calcola lo sconto e sottrailo dal prezzo iniziale'];
          template = {
            key: 'grado5.numeri.percentuali_avanzate.prezzo_scontato',
            family: 'problema_contesto',
            params: { perc, prezzo }
          };
          break;
        }
      }

    } else {
      const variant = randomChoice(['prezzo_originale', 'percentuale_sconto']);
      switch (variant) {
        case 'prezzo_originale': {
          const perc = randomChoice([10, 20, 25, 50]);
          const prezzoOriginale = randomInt(2, 20) * 20;
          const prezzoFinale = (prezzoOriginale * (100 - perc)) / 100;
          question = `Dopo uno sconto del ${perc}%, un oggetto costa ${prezzoFinale} euro. ` +
            'Qual era il prezzo originale?';
          answer = `${prezzoOriginale} euro`;
          hints = [`Il prezzo finale è il (100-${perc})% del prezzo originale`];
          template = {
            key: 'grado5.numeri.percentuali_avanzate.prezzo_originale',
            family: 'dato_mancante',
            params: { perc, prezzoFinale }
          };
          break;
        }
        case 'percentuale_sconto': {
          const prezzo = randomInt(2, 20) * 10;
          const perc = randomChoice([10, 20, 30, 50]);
          const sconto = (prezzo * perc) / 100;
          question = `Un oggetto costa ${prezzo} euro e viene scontato di ${sconto} euro. ` +
            'Qual è lo sconto in percentuale?';
          answer = `${perc}%`;
          hints = ['Dividi lo sconto per il prezzo iniziale e moltiplica per 100'];
          template = {
            key: 'grado5.numeri.percentuali_avanzate.percentuale_sconto',
            family: 'dato_mancante',
            params: { prezzo, sconto }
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
      generator: 'generatePercentualiAvanzateExercises',
      template
    }));
  }

  return exercises;
}

// ============================================================================
// FUNZIONE DI ESPORTAZIONE PRINCIPALE
// ============================================================================

export function generateGrade5NumeriExercises(topicId, difficulty = DIFFICULTY.LOW, count = 10) {
  const topicGenerators = {
    'grado5_numeri_numerazione_milione': generateNumerazioneMilioneExercises,
    'grado5_numeri_relativi': generateNumeriRelativiExercises,
    'grado5_numeri_divisibilita': generateDivisibilitaExercises,
    'grado5_numeri_criteri_divisibilita': generateCriteriDivisibilitaExercises,
    'grado5_numeri_potenze': generatePotenzeExercises,
    'grado5_numeri_percentuali_avanzate': generatePercentualiAvanzateExercises
  };

  const generator = topicGenerators[topicId];

  if (generator) {
    return generator(topicId, difficulty, count);
  }

  console.warn(`Nessun generatore trovato per l'argomento: ${topicId}`);
  return generateNumerazioneMilioneExercises(topicId, difficulty, count);
}
