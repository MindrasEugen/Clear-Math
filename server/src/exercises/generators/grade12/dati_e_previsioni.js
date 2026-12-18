import { randomInt, randomChoice } from '../../random.js';
import { DIFFICULTY } from '../../../data/constants.js';

const makeExercise = (topicId, i, { question, answer, difficulty, hints, type = 'aperta', generator }) => ({
  id: `exercise_${topicId}_${i}_${Date.now()}`,
  topicId: topicId,
  type: type,
  question: question,
  answer: { type: 'string', value: answer },
  difficulty: difficulty,
  points: difficulty === DIFFICULTY.LOW ? 2 : difficulty === DIFFICULTY.MID ? 3 : 4,
  estimatedTime: 5,
  hints: hints || [],
  solution: `La risposta corretta e: ${answer}`,
  metadata: { author: 'ClearMath Generator', createdAt: new Date().toISOString(), version: '1.0', generator, seed: randomInt(1000, 9999) }
});

const factorial = (n) => { let f = 1; for (let k = 2; k <= n; k++) f *= k; return f; };
const binomial = (n, k) => factorial(n) / (factorial(k) * factorial(n - k));

export function generateCalcoloCombinatorioExercises(topicId, difficulty = DIFFICULTY.LOW, count = 10) {
  const exercises = [];
  for (let i = 0; i < count; i++) {
    let question, answer, hints;
    if (difficulty === DIFFICULTY.LOW) {
      const n = randomInt(3, 7);
      const formulazione = randomChoice(['fattoriale', 'permutazioni']);
      if (formulazione === 'fattoriale') {
        question = `Calcola ${n}!`;
      } else {
        question = `In quanti modi si possono ordinare ${n} oggetti distinti?`;
      }
      answer = `${factorial(n)}`;
      hints = ['n! = n · (n-1) · (n-2) · ... · 2 · 1'];
    } else if (difficulty === DIFFICULTY.MID) {
      const n = randomInt(4, 9);
      const k = randomInt(2, Math.min(4, n - 1));
      question = `Quante sequenze ordinate di ${k} elementi si possono formare scegliendo da ${n} oggetti distinti (disposizioni semplici)?`;
      answer = `${factorial(n) / factorial(n - k)}`;
      hints = ['D(n,k) = n! / (n-k)!'];
    } else {
      const n = randomInt(2, 6);
      const k = randomInt(2, 5);
      question = `Quante sequenze di ${k} elementi (con possibili ripetizioni) si possono formare da un insieme di ${n} elementi (disposizioni con ripetizione)?`;
      answer = `${n ** k}`;
      hints = ['D\'(n,k) = n^k'];
    }
    exercises.push(makeExercise(topicId, i, { question, answer, difficulty, hints, generator: 'generateCalcoloCombinatorioExercises' }));
  }
  return exercises;
}

export function generateCombinazioniBinomioExercises(topicId, difficulty = DIFFICULTY.LOW, count = 10) {
  const exercises = [];
  for (let i = 0; i < count; i++) {
    let question, answer, hints;
    if (difficulty === DIFFICULTY.LOW) {
      const n = randomInt(4, 10);
      const k = randomInt(2, n - 1);
      question = `In quanti modi si possono scegliere ${k} oggetti da un insieme di ${n} senza tener conto dell'ordine (combinazioni semplici)?`;
      answer = `${binomial(n, k)}`;
      hints = ['C(n,k) = n! / (k!(n-k)!)'];
    } else if (difficulty === DIFFICULTY.MID) {
      const n = randomInt(4, 10);
      const k = randomInt(2, n - 1);
      question = `Calcola il coefficiente binomiale (${n} su ${k}).`;
      answer = `${binomial(n, k)}`;
      hints = ['(n su k) = n! / (k!(n-k)!)'];
    } else {
      const n = randomInt(2, 4);
      const a = randomInt(1, 3), b = randomInt(1, 3);
      const k = randomInt(0, n);
      question = `Nello sviluppo di (${a}+${b})^${n} secondo il binomio di Newton, calcola il termine di indice k=${k} (cioe C(${n},${k})·${a}^${n - k}·${b}^${k}).`;
      answer = `${binomial(n, k) * a ** (n - k) * b ** k}`;
      hints = ['Termine di indice k: C(n,k)·a^(n-k)·b^k'];
    }
    exercises.push(makeExercise(topicId, i, { question, answer, difficulty, hints, generator: 'generateCombinazioniBinomioExercises' }));
  }
  return exercises;
}

const gcd = (a, b) => { let x = Math.abs(a), y = Math.abs(b); while (y !== 0) [x, y] = [y, x % y]; return x; };
export const reduceFraction = (num, den) => {
  if (num === 0) return '0';
  const g = gcd(num, den);
  const n = num / g, d = den / g;
  return d === 1 ? `${n}` : `${n}/${d}`;
};

export const PREDICATES = [
  { desc: 'esce un numero pari', test: (n) => n % 2 === 0 },
  { desc: 'esce un numero dispari', test: (n) => n % 2 === 1 },
  { desc: 'esce un multiplo di 3', test: (n) => n % 3 === 0 },
  { desc: 'esce un numero maggiore di 4', test: (n) => n > 4 },
  { desc: 'esce un numero minore di 3', test: (n) => n < 3 },
  { desc: 'esce un numero primo', test: (n) => [2, 3, 5].includes(n) }
];

const pickTwoDistinctPredicates = () => {
  const A = randomChoice(PREDICATES);
  let B = randomChoice(PREDICATES);
  while (B.desc === A.desc) B = randomChoice(PREDICATES);
  return [A, B];
};

export function generateProbabilitaCondizionataExercises(topicId, difficulty = DIFFICULTY.LOW, count = 10) {
  const exercises = [];
  for (let i = 0; i < count; i++) {
    let question, answer, hints;
    if (difficulty === DIFFICULTY.HIGH) {
      const r1 = randomInt(1, 6), b1 = randomInt(1, 6), t1 = r1 + b1;
      const r2 = randomInt(1, 6), b2 = randomInt(1, 6), t2 = r2 + b2;
      question = `Un'urna 1 contiene ${r1} palline rosse e ${b1} blu, un'urna 2 contiene ${r2} palline rosse e ${b2} blu. Si sceglie a caso un'urna (probabilita 1/2 ciascuna) e si estrae una pallina, risultata rossa. Calcola la probabilita che la pallina provenga dall'urna 1 (Teorema di Bayes).`;
      answer = reduceFraction(r1 * t2, r1 * t2 + r2 * t1);
      hints = ['Teorema di Bayes: P(U1|R) = P(R|U1)P(U1) / [P(R|U1)P(U1)+P(R|U2)P(U2)]'];
    } else {
      const [A, B] = pickTwoDistinctPredicates();
      let countB = 0, countAB = 0;
      for (let n = 1; n <= 6; n++) {
        if (B.test(n)) {
          countB++;
          if (A.test(n)) countAB++;
        }
      }
      question = `Lanciando un dado a 6 facce, sapendo che si e verificato l'evento B: "${B.desc}", calcola la probabilita condizionata P(A|B) che si sia verificato anche A: "${A.desc}".`;
      answer = reduceFraction(countAB, countB);
      hints = ['P(A|B) = P(A∩B)/P(B)'];
    }
    exercises.push(makeExercise(topicId, i, { question, answer, difficulty, hints, generator: 'generateProbabilitaCondizionataExercises' }));
  }
  return exercises;
}

export function generateGrade12DatiEPrevisoniExercises(topicId, difficulty = DIFFICULTY.LOW, count = 10) {
  if (topicId === 'grado12_dati_calcolo_combinatorio') return generateCalcoloCombinatorioExercises(topicId, difficulty, count);
  if (topicId === 'grado12_dati_combinazioni_binomio') return generateCombinazioniBinomioExercises(topicId, difficulty, count);
  if (topicId === 'grado12_dati_probabilita_condizionata') return generateProbabilitaCondizionataExercises(topicId, difficulty, count);
  return [];
}
export default generateGrade12DatiEPrevisoniExercises;
