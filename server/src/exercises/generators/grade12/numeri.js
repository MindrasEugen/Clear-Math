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

const randomNonZeroPair = (min, max) => {
  let a, b;
  do { a = randomInt(min, max); b = randomInt(min, max); } while (a === 0 && b === 0);
  return [a, b];
};

// Formatta un numero complesso a + bi
const formatComplex = (re, im) => {
  if (im === 0) return `${re}`;
  if (re === 0) return im === 1 ? 'i' : im === -1 ? '-i' : `${im}i`;
  const impart = Math.abs(im) === 1 ? '' : `${Math.abs(im)}`;
  return `${re} ${im >= 0 ? '+' : '-'} ${impart}i`;
};

const CARNOT_LIKE_TRIPLES = [[3, 4, 5], [6, 8, 10], [5, 12, 13], [8, 15, 17], [7, 24, 25], [9, 12, 15], [20, 21, 29]];

export function generateComplessiAlgebricaExercises(topicId, difficulty = DIFFICULTY.LOW, count = 10) {
  const exercises = [];
  for (let i = 0; i < count; i++) {
    const [a1, b1] = randomNonZeroPair(-9, 9);
    let question, answer;
    if (difficulty === DIFFICULTY.LOW) {
      const [a2, b2] = randomNonZeroPair(-9, 9);
      const operazione = randomChoice(['somma', 'differenza']);
      const z1 = formatComplex(a1, b1), z2 = formatComplex(a2, b2);
      if (operazione === 'somma') {
        question = `Calcola la somma dei numeri complessi z1 = ${z1} e z2 = ${z2}.`;
        answer = formatComplex(a1 + a2, b1 + b2);
      } else {
        question = `Calcola la differenza z1 - z2 dei numeri complessi z1 = ${z1} e z2 = ${z2}.`;
        answer = formatComplex(a1 - a2, b1 - b2);
      }
    } else if (difficulty === DIFFICULTY.MID) {
      const [a2, b2] = randomNonZeroPair(-9, 9);
      const z1 = formatComplex(a1, b1), z2 = formatComplex(a2, b2);
      question = `Calcola il prodotto z1 · z2 dei numeri complessi z1 = ${z1} e z2 = ${z2}.`;
      answer = formatComplex(a1 * a2 - b1 * b2, a1 * b2 + a2 * b1);
    } else {
      const [p, q, r] = randomChoice(CARNOT_LIKE_TRIPLES);
      const a = randomChoice([1, -1]) * p;
      const b = randomChoice([1, -1]) * q;
      question = `Dato il numero complesso z = (${a}) + (${b})i, calcola il suo coniugato e il suo modulo.`;
      answer = `coniugato = ${formatComplex(a, -b)}, modulo = ${r}`;
    }
    const hints = ['Somma/differenza: opera separatamente su parte reale e parte immaginaria', 'Prodotto: (a+bi)(c+di) = (ac-bd) + (ad+bc)i', 'Coniugato di a+bi e a-bi; modulo = √(a²+b²)'];
    exercises.push(makeExercise(topicId, i, { question, answer, difficulty, hints, generator: 'generateComplessiAlgebricaExercises' }));
  }
  return exercises;
}

// Tabella angoli notevoli (gradi) usata anche per la forma trigonometrica
const NOTABLE_DEGREES_LOW = [30, 45, 60, 90, 120, 135, 150, 180];
const NOTABLE_DEGREES_ALL = [0, 30, 45, 60, 90, 120, 135, 150, 180, 210, 225, 240, 270, 300, 315, 330];

export function generateComplessiTrigonometricaExercises(topicId, difficulty = DIFFICULTY.LOW, count = 10) {
  const exercises = [];
  for (let i = 0; i < count; i++) {
    const r = randomInt(1, 4);
    const pool = difficulty === DIFFICULTY.LOW ? NOTABLE_DEGREES_LOW : NOTABLE_DEGREES_ALL;
    const theta = randomChoice(pool);
    const n = difficulty === DIFFICULTY.LOW ? 2 : difficulty === DIFFICULTY.MID ? randomChoice([2, 3]) : randomChoice([3, 4]);
    const rn = r ** n;
    const resultAngle = (n * theta) % 360;
    const question = `Applicando la formula di De Moivre, calcola z^${n} dove z = ${r}(cos ${theta}° + i sin ${theta}°).`;
    const answer = `${rn}(cos ${resultAngle}° + i sin ${resultAngle}°)`;
    const hints = ['De Moivre: [r(cosθ + i sinθ)]^n = r^n(cos(nθ) + i sin(nθ))'];
    exercises.push(makeExercise(topicId, i, { question, answer, difficulty, hints, generator: 'generateComplessiTrigonometricaExercises' }));
  }
  return exercises;
}

export function generateGrade12NumeriExercises(topicId, difficulty = DIFFICULTY.LOW, count = 10) {
  if (topicId === 'grado12_numeri_complessi_algebrica') return generateComplessiAlgebricaExercises(topicId, difficulty, count);
  if (topicId === 'grado12_numeri_complessi_trigonometrica') return generateComplessiTrigonometricaExercises(topicId, difficulty, count);
  return [];
}
export default generateGrade12NumeriExercises;
