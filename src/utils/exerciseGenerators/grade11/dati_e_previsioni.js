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

const gcd = (a, b) => { let x = Math.abs(a), y = Math.abs(b); while (y !== 0) [x, y] = [y, x % y]; return x; };
export const reduceFraction = (num, den) => {
  if (num === 0) return '0';
  const g = gcd(num, den);
  const n = num / g, d = den / g;
  return d === 1 ? `${n}` : `${n}/${d}`;
};

// Predicati sul lancio di un dado a 6 facce: la probabilita di ogni evento (e delle loro
// combinazioni) e sempre calcolata per enumerazione, mai a mano, per garantirne la correttezza.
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

export function generateProbabilitaCompostaExercises(topicId, difficulty = DIFFICULTY.LOW, count = 10) {
  const exercises = [];
  for (let i = 0; i < count; i++) {
    let question, answer, hints;
    if (difficulty === DIFFICULTY.HIGH) {
      // Due dadi indipendenti: A sul primo dado, B sul secondo. Enumerazione su tutte le 36 coppie.
      const A = randomChoice(PREDICATES);
      const B = randomChoice(PREDICATES);
      let favorevoli = 0;
      for (let d1 = 1; d1 <= 6; d1++) {
        for (let d2 = 1; d2 <= 6; d2++) {
          if (A.test(d1) || B.test(d2)) favorevoli++;
        }
      }
      question = `Si lanciano due dadi a 6 facce. Sia A l'evento "${A.desc} sul primo dado" e B l'evento "${B.desc} sul secondo dado". Calcola P(A∪B), la probabilita che si verifichi A oppure B.`;
      answer = reduceFraction(favorevoli, 36);
      hints = ['I due eventi sono indipendenti (dadi diversi): P(A∩B) = P(A)·P(B)', 'P(A∪B) = P(A) + P(B) - P(A∩B)'];
    } else {
      // Singolo dado, eventi non necessariamente disgiunti. Enumerazione su 1..6.
      const [A, B] = pickTwoDistinctPredicates();
      let favorevoli = 0;
      for (let n = 1; n <= 6; n++) {
        if (A.test(n) || B.test(n)) favorevoli++;
      }
      question = `Lanciando un dado a 6 facce, siano A: "${A.desc}" e B: "${B.desc}". Calcola P(A∪B), la probabilita che si verifichi A oppure B.`;
      answer = reduceFraction(favorevoli, 6);
      hints = ['P(A∪B) = P(A) + P(B) - P(A∩B)'];
    }
    exercises.push(makeExercise(topicId, i, { question, answer, difficulty, hints, generator: 'generateProbabilitaCompostaExercises' }));
  }
  return exercises;
}

export function generateGrade11DatiEPrevisoniExercises(topicId, difficulty = DIFFICULTY.LOW, count = 10) {
  if (topicId === 'grado11_dati_probabilita_composta') return generateProbabilitaCompostaExercises(topicId, difficulty, count);
  return [];
}
export default generateGrade11DatiEPrevisoniExercises;
