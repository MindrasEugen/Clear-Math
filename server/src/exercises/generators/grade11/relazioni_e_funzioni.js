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

const randomNonZero = (min, max) => { let n = randomInt(min, max); while (n === 0) n = randomInt(min, max); return n; };

export function generateDominioFunzioniExercises(topicId, difficulty = DIFFICULTY.LOW, count = 10) {
  const exercises = [];
  for (let i = 0; i < count; i++) {
    let question, answer;
    if (difficulty === DIFFICULTY.LOW) {
      const k = randomNonZero(-8, 8);
      const forma = randomChoice(['razionale', 'irrazionale']);
      if (forma === 'razionale') {
        question = `Determina il dominio della funzione f(x) = 1/(x - ${k >= 0 ? k : `(${k})`})`;
        answer = `x ≠ ${k}`;
      } else {
        question = `Determina il dominio della funzione f(x) = √(x - ${k >= 0 ? k : `(${k})`})`;
        answer = `x ≥ ${k}`;
      }
    } else if (difficulty === DIFFICULTY.MID) {
      const k = randomNonZero(-8, 8);
      const forma = randomChoice(['radice_decrescente', 'razionale_con_numeratore']);
      if (forma === 'radice_decrescente') {
        question = `Determina il dominio della funzione f(x) = √(${k} - x)`;
        answer = `x ≤ ${k}`;
      } else {
        const p = randomNonZero(-8, 8);
        question = `Determina il dominio della funzione f(x) = (x + ${p >= 0 ? p : `(${p})`})/(x - ${k >= 0 ? k : `(${k})`})`;
        answer = `x ≠ ${k}`;
      }
    } else {
      const k = randomInt(1, 8);
      question = `Determina il dominio della funzione f(x) = √(x² - ${k * k})`;
      answer = `x ≤ -${k} oppure x ≥ ${k}`;
    }
    const hints = ['Denominatore ≠ 0; radicando di una radice quadrata ≥ 0'];
    exercises.push(makeExercise(topicId, i, { question, answer, difficulty, hints, generator: 'generateDominioFunzioniExercises' }));
  }
  return exercises;
}

// Formatta un'espressione lineare coeff*x + cost, es. (1,0)->"x", (-1,3)->"-x+3", (2,-4)->"2x-4"
const formatLinear = (coeff, cost) => {
  let term = coeff === 1 ? 'x' : coeff === -1 ? '-x' : `${coeff}x`;
  if (cost > 0) term += `+${cost}`;
  else if (cost < 0) term += `${cost}`;
  return term;
};

export function generateEquazioniEsponenzialiExercises(topicId, difficulty = DIFFICULTY.LOW, count = 10) {
  const exercises = [];
  const basi = difficulty === DIFFICULTY.LOW ? [2, 3, 5] : [2, 3, 5, 10];
  for (let i = 0; i < count; i++) {
    const a = randomChoice(basi);
    const x0 = randomInt(-5, 5);
    let p, r;
    if (difficulty === DIFFICULTY.HIGH) {
      do { p = randomNonZero(-3, 3); r = randomNonZero(-3, 3); } while (r === p);
    } else {
      do { p = randomInt(1, 3); r = randomInt(1, 3); } while (r === p);
    }
    const s = randomInt(-5, 5);
    const q = s + (r - p) * x0;
    const espSinistro = formatLinear(p, q);
    const espDestro = formatLinear(r, s);
    const question = `Risolvi l'equazione esponenziale: ${a}^(${espSinistro}) = ${a}^(${espDestro})`;
    const answer = `x = ${x0}`;
    const hints = ['A parita di base, due potenze sono uguali se e solo se lo sono gli esponenti (principio di uguaglianza degli esponenti)'];
    exercises.push(makeExercise(topicId, i, { question, answer, difficulty, hints, generator: 'generateEquazioniEsponenzialiExercises' }));
  }
  return exercises;
}

// Divisori interi > 1 di un numero positivo n
const divisorsGreaterThanOne = (n) => {
  const divs = [];
  for (let d = 2; d <= n; d++) {
    if (n % d === 0) divs.push(d);
  }
  return divs;
};

export function generateEquazioniLogaritmicheExercises(topicId, difficulty = DIFFICULTY.LOW, count = 10) {
  const exercises = [];
  for (let i = 0; i < count; i++) {
    const a = randomChoice([2, 3, 5, 10]);
    let question, answer;
    if (difficulty === DIFFICULTY.LOW) {
      const n = randomInt(0, 4);
      const x = a ** n;
      question = `Risolvi l'equazione logaritmica: log_${a}(x) = ${n}`;
      answer = `x = ${x}`;
    } else if (difficulty === DIFFICULTY.MID) {
      const n = randomInt(-3, -1);
      question = `Risolvi l'equazione logaritmica: log_${a}(x) = ${n}`;
      answer = `x = 1/${a ** Math.abs(n)}`;
    } else {
      const n = randomInt(1, 3);
      const A = a ** n;
      const divs = divisorsGreaterThanOne(A);
      const k = randomChoice(divs);
      const x0 = A / k;
      question = `Risolvi l'equazione logaritmica: log_${a}(${k}x) = ${n}`;
      answer = `x = ${x0}`;
    }
    const hints = ['Definizione di logaritmo: log_a(y) = n equivale a y = a^n'];
    exercises.push(makeExercise(topicId, i, { question, answer, difficulty, hints, generator: 'generateEquazioniLogaritmicheExercises' }));
  }
  return exercises;
}

export function generateGrade11RelazioniEFunzioniExercises(topicId, difficulty = DIFFICULTY.LOW, count = 10) {
  if (topicId === 'grado11_relazioni_dominio_funzioni') return generateDominioFunzioniExercises(topicId, difficulty, count);
  if (topicId === 'grado11_relazioni_equazioni_esponenziali') return generateEquazioniEsponenzialiExercises(topicId, difficulty, count);
  if (topicId === 'grado11_relazioni_equazioni_logaritmiche') return generateEquazioniLogaritmicheExercises(topicId, difficulty, count);
  return [];
}
export default generateGrade11RelazioniEFunzioniExercises;
