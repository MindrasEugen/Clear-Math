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

export function generateEquazioni2GradoExercises(topicId, difficulty = DIFFICULTY.LOW, count = 10) {
  const exercises = [];
  for (let i = 0; i < count; i++) {
    let r1, r2, a, b, c, question, answer, hints;
    if (difficulty === DIFFICULTY.LOW) {
      r1 = randomNonZero(-5, 5);
      r2 = randomNonZero(-5, 5);
      while (r1 === r2) r2 = randomNonZero(-5, 5);
      b = -(r1 + r2); c = r1 * r2;
      question = `Risolvi: x² ${b >= 0 ? '+' : ''} ${b}x ${c >= 0 ? '+' : ''} ${c} = 0`;
      answer = `x = ${Math.min(r1, r2)}, x = ${Math.max(r1, r2)}`;
      hints = ['Usa la formula risolutiva'];
    } else if (difficulty === DIFFICULTY.MID) {
      r1 = randomNonZero(-5, 5); r2 = r1;
      b = -(r1 + r2); c = r1 * r2;
      question = `Risolvi: x² ${b >= 0 ? '+' : ''} ${b}x ${c >= 0 ? '+' : ''} ${c} = 0`;
      answer = `x = ${r1} (radice doppia)`;
      hints = ['Il discriminante = 0, radici coincidenti'];
    } else {
      a = 1; b = randomNonZero(-10, 10); c = b * b + randomInt(1, 10);
      const disc = b * b - 4 * a * c;
      question = `Risolvi: x² ${b >= 0 ? '+' : ''} ${b}x ${c >= 0 ? '+' : ''} ${c} = 0. Calcola il discriminante.`;
      answer = `discriminante = ${disc}, nessuna soluzione reale`;
      hints = ['Se discriminante < 0, nessuna soluzione reale'];
    }
    exercises.push(makeExercise(topicId, i, { question, answer, difficulty, hints, generator: 'generateEquazioni2GradoExercises' }));
  }
  return exercises;
}

export function generateRelazioneRadiciCoefficientiExercises(topicId, difficulty = DIFFICULTY.LOW, count = 10) {
  const exercises = [];
  for (let i = 0; i < count; i++) {
    const r1 = randomNonZero(-5, 5), r2 = randomNonZero(-5, 5);
    const a = 1, b = -(r1 + r2), c = r1 * r2;
    let question, answer, hints;
    if (difficulty === DIFFICULTY.LOW) {
      const tipo = randomChoice(['somma', 'prodotto']);
      if (tipo === 'somma') {
        question = `Data x² ${b >= 0 ? '+' : ''} ${b}x ${c >= 0 ? '+' : ''} ${c} = 0, calcola x1 + x2`;
        answer = `${-(b / a)}`;
      } else {
        question = `Data x² ${b >= 0 ? '+' : ''} ${b}x ${c >= 0 ? '+' : ''} ${c} = 0, calcola x1 * x2`;
        answer = `${c / a}`;
      }
      hints = ['Formule di Vieta: x1+x2=-b/a, x1*x2=c/a'];
    } else {
      question = `Data x² ${b >= 0 ? '+' : ''} ${b}x ${c >= 0 ? '+' : ''} ${c} = 0, calcola x1+x2 e x1*x2`;
      answer = `x1+x2=${-(b/a)}, x1*x2=${c/a}`;
      hints = ['Applica Vieta'];
    }
    exercises.push(makeExercise(topicId, i, { question, answer, difficulty, hints, generator: 'generateRelazioneRadiciCoefficientiExercises' }));
  }
  return exercises;
}

export function generateDisequazioni2GradoExercises(topicId, difficulty = DIFFICULTY.LOW, count = 10) {
  const exercises = [];
  for (let i = 0; i < count; i++) {
    const r1 = randomNonZero(-5, 5);
    let r2 = randomNonZero(-5, 5);
    while (r2 === r1) r2 = randomNonZero(-5, 5);
    const minRad = Math.min(r1, r2), maxRad = Math.max(r1, r2);
    const b = -(r1 + r2), c = r1 * r2;
    const operatore = randomChoice(['>', '<']);
    let question, answer;
    question = `Risolvi: x² ${b >= 0 ? '+' : ''} ${b}x ${c >= 0 ? '+' : ''} ${c} ${operatore} 0`;
    answer = operatore === '>' ? `x < ${minRad} o x > ${maxRad}` : `${minRad} < x < ${maxRad}`;
    const hints = ['Studia il segno della parabola in base alle radici'];
    exercises.push(makeExercise(topicId, i, { question, answer, difficulty, hints, generator: 'generateDisequazioni2GradoExercises' }));
  }
  return exercises;
}

export function generateEquazioniBiquadraticheExercises(topicId, difficulty = DIFFICULTY.LOW, count = 10) {
  const exercises = [];
  for (let i = 0; i < count; i++) {
    const t1 = randomChoice([1, 4, 9, 16, 25]);
    const t2 = randomChoice([1, 4, 9, 16, 25]);
    const b_coeff = -(t1 + t2), c_coeff = t1 * t2;
    const sqrtT1 = Math.sqrt(t1), sqrtT2 = Math.sqrt(t2);
    let question, answer;
    question = `Risolvi: x⁴ - ${-b_coeff}x² + ${c_coeff} = 0`;
    const radici = [sqrtT1, sqrtT2].sort((a, b) => a - b);
    answer = t1 === t2 ? `x = ±${radici[0]}` : `x = ±${radici[0]}, x = ±${radici[1]}`;
    const hints = ['Sostituisci t=x², risolvi in t, poi ricava x=±√t'];
    exercises.push(makeExercise(topicId, i, { question, answer, difficulty, hints, generator: 'generateEquazioniBiquadraticheExercises' }));
  }
  return exercises;
}

export function generateGrade10RelazioniEFunzioniExercises(topicId, difficulty = DIFFICULTY.LOW, count = 10) {
  if (topicId === 'grado10_relazioni_equazioni_secondo_grado') return generateEquazioni2GradoExercises(topicId, difficulty, count);
  if (topicId === 'grado10_relazioni_relazione_radici_coefficienti') return generateRelazioneRadiciCoefficientiExercises(topicId, difficulty, count);
  if (topicId === 'grado10_relazioni_disequazioni_secondo_grado') return generateDisequazioni2GradoExercises(topicId, difficulty, count);
  if (topicId === 'grado10_relazioni_equazioni_biquadratiche') return generateEquazioniBiquadraticheExercises(topicId, difficulty, count);
  return [];
}
export default generateGrade10RelazioniEFunzioniExercises;
