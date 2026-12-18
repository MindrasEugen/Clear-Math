/**
 * Generatori di Esercizi per Grado 6 - Nucleo Numeri
 * Basato sul programma ministeriale italiano (Scuola Secondaria di Primo Grado)
 *
 * Argomenti coperti:
 * - Insiemi numerici N e Q+
 * - Espressioni con le quattro operazioni e parentesi
 * - Numeri primi, M.C.D. e m.c.m.
 * - Operazioni con le frazioni
 * - Proprieta delle potenze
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

function isPrime(n) {
  if (n < 2) return false;
  for (let d = 2; d * d <= n; d++) {
    if (n % d === 0) return false;
  }
  return true;
}

function gcd(a, b) {
  let x = a;
  let y = b;
  while (y !== 0) {
    [x, y] = [y, x % y];
  }
  return x;
}

function lcm(a, b) {
  return (a * b) / gcd(a, b);
}

function primeFactors(n) {
  const fattori = [];
  let m = n;
  for (let d = 2; d <= m; d++) {
    while (m % d === 0) {
      fattori.push(d);
      m /= d;
    }
  }
  return fattori;
}

// ============================================================================
// GENERATORE: INSIEMI NUMERICI N e Q+
// ============================================================================

export function generateInsiemiNumericiExercises(topicId, difficulty = DIFFICULTY.LOW, count = 10) {
  const exercises = [];

  for (let i = 0; i < count; i++) {
    let question, answer, hints;

    if (difficulty === DIFFICULTY.LOW) {
      const isNat = randomChoice([true, false]);
      let displayNum;
      if (isNat) {
        displayNum = randomInt(1, 100).toString();
      } else {
        const den = randomInt(2, 9);
        let num = randomInt(1, den * 3);
        while (num % den === 0) num = randomInt(1, den * 3);
        displayNum = `${num}/${den}`;
      }
      question = `Il numero ${displayNum} appartiene all'insieme N (numeri naturali) o e una frazione non intera (Q+)?`;
      answer = isNat ? 'N' : 'Q+';
      hints = ['N contiene i numeri interi non negativi (0, 1, 2, ...); una frazione non intera appartiene a Q+'];

    } else if (difficulty === DIFFICULTY.MID) {
      const den = randomChoice([2, 3, 4, 5]);
      const mult = randomInt(2, 6);
      const num = den * mult;
      question = `La frazione ${num}/${den} rappresenta un numero naturale? Se si, quale?`;
      answer = (num / den).toString();
      hints = ['Dividi il numeratore per il denominatore: se il risultato e un numero intero, la frazione rappresenta un numero naturale'];

    } else {
      const nNaturali = randomInt(2, 4);
      const nFrazioni = randomInt(1, 3);
      const naturali = Array.from({ length: nNaturali }, () => randomInt(1, 20).toString());
      const frazioni = Array.from({ length: nFrazioni }, () => {
        const den = randomInt(2, 9);
        let num = randomInt(1, den * 3);
        while (num % den === 0) num = randomInt(1, den * 3);
        return `${num}/${den}`;
      });
      const insieme = [...naturali, ...frazioni].sort(() => Math.random() - 0.5);
      question = `Tra questi numeri: ${insieme.join(', ')} — quanti appartengono all'insieme N (numeri naturali)?`;
      answer = nNaturali.toString();
      hints = ['Conta solo i numeri interi non negativi; le frazioni non intere non fanno parte di N'];
    }

    exercises.push(makeExercise(topicId, i, { question, answer, difficulty, hints, generator: 'generateInsiemiNumericiExercises' }));
  }

  return exercises;
}

// ============================================================================
// GENERATORE: ESPRESSIONI CON LE QUATTRO OPERAZIONI
// ============================================================================

export function generateEspressioniExercises(topicId, difficulty = DIFFICULTY.LOW, count = 10) {
  const exercises = [];

  for (let i = 0; i < count; i++) {
    let question, answer, hints;

    if (difficulty === DIFFICULTY.LOW) {
      const a = randomInt(2, 20);
      const b = randomInt(2, 10);
      const c = randomInt(2, 10);
      question = `Calcola rispettando le precedenze: ${a} + ${b} × ${c} = ___`;
      answer = (a + b * c).toString();
      hints = ['Esegui prima la moltiplicazione, poi l\'addizione'];

    } else if (difficulty === DIFFICULTY.MID) {
      const a = randomInt(2, 15);
      const b = randomInt(2, 15);
      const c = randomInt(2, 9);
      const d = randomInt(1, 20);
      question = `Calcola: (${a} + ${b}) × ${c} - ${d} = ___`;
      answer = ((a + b) * c - d).toString();
      hints = ['Esegui prima l\'operazione tra parentesi'];

    } else {
      const a = randomInt(1, 10);
      const b = randomInt(1, 10);
      const c = randomInt(2, 6);
      const inner = (a + b) * c;
      const e = randomChoice([2, 3, 4, 5]);
      const d = inner % e;
      question = `Calcola: [(${a} + ${b}) × ${c} - ${d}] ÷ ${e} = ___`;
      answer = ((inner - d) / e).toString();
      hints = ['Risolvi prima la parentesi tonda, poi quella quadra, infine la divisione'];
    }

    exercises.push(makeExercise(topicId, i, { question, answer, difficulty, hints, type: 'calcolo', generator: 'generateEspressioniExercises' }));
  }

  return exercises;
}

// ============================================================================
// GENERATORE: NUMERI PRIMI, M.C.D. E m.c.m.
// ============================================================================

export function generateTeoriaNumeriExercises(topicId, difficulty = DIFFICULTY.LOW, count = 10) {
  const exercises = [];

  for (let i = 0; i < count; i++) {
    let question, answer, hints;

    if (difficulty === DIFFICULTY.LOW) {
      const num = randomInt(2, 60);
      question = `Il numero ${num} e primo o composto?`;
      answer = isPrime(num) ? 'primo' : 'composto';
      hints = ['Un numero primo ha solo due divisori: 1 e se stesso'];

    } else if (difficulty === DIFFICULTY.MID) {
      let num = randomInt(10, 100);
      while (isPrime(num)) num = randomInt(10, 100);
      const fattori = primeFactors(num);
      question = `Scomponi ${num} in fattori primi`;
      answer = fattori.join(' x ');
      hints = ['Dividi ripetutamente per i numeri primi piu piccoli (2, 3, 5, 7, ...)'];

    } else {
      const a = randomInt(6, 60);
      const b = randomInt(6, 60);
      const useMcd = randomChoice([true, false]);
      if (useMcd) {
        question = `Calcola il M.C.D. tra ${a} e ${b}`;
        answer = gcd(a, b).toString();
        hints = ['Scomponi entrambi i numeri in fattori primi e prendi i fattori comuni con l\'esponente minore'];
      } else {
        question = `Calcola il m.c.m. tra ${a} e ${b}`;
        answer = lcm(a, b).toString();
        hints = ['Scomponi entrambi i numeri in fattori primi e prendi tutti i fattori, comuni e non comuni, con l\'esponente maggiore'];
      }
    }

    exercises.push(makeExercise(topicId, i, { question, answer, difficulty, hints, generator: 'generateTeoriaNumeriExercises' }));
  }

  return exercises;
}

// ============================================================================
// GENERATORE: OPERAZIONI CON LE FRAZIONI
// ============================================================================

export function generateFrazioniExercises(topicId, difficulty = DIFFICULTY.LOW, count = 10) {
  const exercises = [];

  for (let i = 0; i < count; i++) {
    let question, answer, hints;

    if (difficulty === DIFFICULTY.LOW) {
      const den = randomInt(2, 10);
      const num1 = randomInt(1, den * 2);
      const num2 = randomInt(1, den * 2);
      const isAdd = randomChoice([true, false]);
      if (isAdd) {
        question = `Calcola: ${num1}/${den} + ${num2}/${den} = ___ (forma a/b, senza semplificare)`;
        answer = `${num1 + num2}/${den}`;
      } else {
        const big = Math.max(num1, num2);
        const small = Math.min(num1, num2);
        question = `Calcola: ${big}/${den} - ${small}/${den} = ___ (forma a/b, senza semplificare)`;
        answer = `${big - small}/${den}`;
      }
      hints = ['Con lo stesso denominatore, somma o sottrai solo i numeratori'];

    } else if (difficulty === DIFFICULTY.MID) {
      const num1 = randomInt(1, 9);
      const den1 = randomInt(2, 9);
      const num2 = randomInt(1, 9);
      const den2 = randomInt(2, 9);
      question = `Calcola: ${num1}/${den1} × ${num2}/${den2} = ___ (forma a/b, senza semplificare)`;
      answer = `${num1 * num2}/${den1 * den2}`;
      hints = ['Moltiplica numeratore per numeratore e denominatore per denominatore'];

    } else {
      const den1 = randomChoice([2, 3, 4, 5, 6]);
      let den2 = randomChoice([2, 3, 4, 5, 6]);
      while (den2 === den1) den2 = randomChoice([2, 3, 4, 5, 6]);
      const num1 = randomInt(1, den1 - 1);
      const num2 = randomInt(1, den2 - 1);
      const commonDen = lcm(den1, den2);
      const newNum1 = num1 * (commonDen / den1);
      const newNum2 = num2 * (commonDen / den2);
      question = `Calcola: ${num1}/${den1} + ${num2}/${den2} = ___ (usa il denominatore comune, forma a/b)`;
      answer = `${newNum1 + newNum2}/${commonDen}`;
      hints = [`Il denominatore comune e ${commonDen} (m.c.m. tra ${den1} e ${den2})`];
    }

    exercises.push(makeExercise(topicId, i, { question, answer, difficulty, hints, type: 'calcolo', generator: 'generateFrazioniExercises' }));
  }

  return exercises;
}

// ============================================================================
// GENERATORE: PROPRIETA DELLE POTENZE
// ============================================================================

export function generatePotenzeExercises(topicId, difficulty = DIFFICULTY.LOW, count = 10) {
  const exercises = [];

  for (let i = 0; i < count; i++) {
    let question, answer, hints;

    if (difficulty === DIFFICULTY.LOW) {
      const base = randomInt(2, 9);
      const esp = randomInt(2, 3);
      question = `Calcola: ${base}^${esp} = ___`;
      answer = Math.pow(base, esp).toString();
      hints = [`${base}^${esp} significa moltiplicare ${base} per se stesso ${esp} volte`];

    } else if (difficulty === DIFFICULTY.MID) {
      const base = randomInt(2, 6);
      const m = randomInt(1, 4);
      const n = randomInt(1, 4);
      question = `Applica la proprieta delle potenze: ${base}^${m} × ${base}^${n} = ${base}^___`;
      answer = (m + n).toString();
      hints = ['Quando moltiplichi potenze con la stessa base, sommi gli esponenti'];

    } else {
      const useQuotient = randomChoice([true, false]);
      if (useQuotient) {
        const base = randomInt(2, 6);
        const n = randomInt(1, 4);
        const m = randomInt(n + 1, n + 4);
        question = `Applica la proprieta delle potenze: ${base}^${m} ÷ ${base}^${n} = ${base}^___`;
        answer = (m - n).toString();
        hints = ['Quando dividi potenze con la stessa base, sottrai gli esponenti'];
      } else {
        const base = randomInt(2, 5);
        const m = randomInt(1, 3);
        const n = randomInt(2, 3);
        question = `Applica la proprieta delle potenze: (${base}^${m})^${n} = ${base}^___`;
        answer = (m * n).toString();
        hints = ['Quando elevi una potenza a un\'altra potenza, moltiplichi gli esponenti'];
      }
    }

    exercises.push(makeExercise(topicId, i, { question, answer, difficulty, hints, type: 'calcolo', generator: 'generatePotenzeExercises' }));
  }

  return exercises;
}

// ============================================================================
// FUNZIONE DI ESPORTAZIONE PRINCIPALE
// ============================================================================

export function generateGrade6NumeriExercises(topicId, difficulty = DIFFICULTY.LOW, count = 10) {
  const topicGenerators = {
    'grado6_numeri_insiemi_numerici': generateInsiemiNumericiExercises,
    'grado6_numeri_espressioni': generateEspressioniExercises,
    'grado6_numeri_teoria_numeri': generateTeoriaNumeriExercises,
    'grado6_numeri_frazioni': generateFrazioniExercises,
    'grado6_numeri_potenze': generatePotenzeExercises
  };

  const generator = topicGenerators[topicId];

  if (generator) {
    return generator(topicId, difficulty, count);
  }

  console.warn(`Nessun generatore trovato per l'argomento: ${topicId}`);
  return generateInsiemiNumericiExercises(topicId, difficulty, count);
}
