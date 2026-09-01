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

// a===1/-1 -> "x²"/"-x²" (coefficiente unitario implicito), altrimenti "${a}x²"
const formatLeadingQuadratic = (a) => (a === 1 ? 'x²' : a === -1 ? '-x²' : `${a}x²`);

export function generateParabolaExercises(topicId, difficulty = DIFFICULTY.LOW, count = 10) {
  const exercises = [];
  const aPool = difficulty === DIFFICULTY.LOW ? [1, -1] : [1, -1, 2, -2];
  for (let i = 0; i < count; i++) {
    const a = randomChoice(aPool);
    const h = randomInt(-6, 6);
    const k = randomInt(-6, 6);
    const b = -2 * a * h;
    const c = a * h * h + k;
    const equazione = `y = ${formatLeadingQuadratic(a)} ${b >= 0 ? '+' : ''} ${b}x ${c >= 0 ? '+' : ''} ${c}`;
    let question, answer;
    if (difficulty === DIFFICULTY.HIGH) {
      question = `Determina le coordinate del vertice e l'equazione dell'asse di simmetria della parabola di equazione: ${equazione}`;
      answer = `V(${h}, ${k}), asse di simmetria: x = ${h}`;
    } else {
      question = `Determina le coordinate del vertice della parabola di equazione: ${equazione}`;
      answer = `V(${h}, ${k})`;
    }
    const hints = ['Vertice: V(-b/2a, -Δ/4a), oppure completa il quadrato per riconoscere y = a(x-h)² + k'];
    exercises.push(makeExercise(topicId, i, { question, answer, difficulty, hints, generator: 'generateParabolaExercises' }));
  }
  return exercises;
}

export function generateCirconferenzaAnaliticaExercises(topicId, difficulty = DIFFICULTY.LOW, count = 10) {
  const exercises = [];
  for (let i = 0; i < count; i++) {
    const cx = randomInt(-6, 6);
    const cy = randomInt(-6, 6);
    const r = randomInt(1, 8);
    const a = -2 * cx;
    const b = -2 * cy;
    const c = cx * cx + cy * cy - r * r;
    const equazione = `x² + y² ${a >= 0 ? '+' : ''} ${a}x ${b >= 0 ? '+' : ''} ${b}y ${c >= 0 ? '+' : ''} ${c} = 0`;
    const question = `Determina il centro e il raggio della circonferenza di equazione: ${equazione}`;
    const answer = `C(${cx}, ${cy}), r = ${r}`;
    const hints = ['Centro: C(-a/2, -b/2)', 'Raggio: r = √((a/2)² + (b/2)² - c)'];
    exercises.push(makeExercise(topicId, i, { question, answer, difficulty, hints, generator: 'generateCirconferenzaAnaliticaExercises' }));
  }
  return exercises;
}

// Terne (a, b, c) con a = semiasse maggiore, b = semiasse minore, c = distanza focale, a² = b² + c², a > b
const ELLISSE_TERNE = [
  [5, 4, 3], [5, 3, 4], [13, 12, 5], [13, 5, 12], [10, 8, 6],
  [10, 6, 8], [25, 24, 7], [25, 7, 24], [17, 15, 8], [17, 8, 15]
];

export function generateEllisseExercises(topicId, difficulty = DIFFICULTY.LOW, count = 10) {
  const exercises = [];
  for (let i = 0; i < count; i++) {
    const [a, b, c] = randomChoice(ELLISSE_TERNE);
    const equazione = `x²/${a * a} + y²/${b * b} = 1`;
    let question, answer;
    if (difficulty === DIFFICULTY.LOW) {
      question = `Determina le coordinate dei fuochi dell'ellisse di equazione: ${equazione}`;
      answer = `F1(-${c}, 0), F2(${c}, 0)`;
    } else {
      question = `Determina le coordinate dei fuochi e l'eccentricita dell'ellisse di equazione: ${equazione}`;
      answer = `F1(-${c}, 0), F2(${c}, 0), e = ${c}/${a}`;
    }
    const hints = ['Distanza focale: c² = a² - b² (con a² il denominatore maggiore)', 'Eccentricita: e = c/a'];
    exercises.push(makeExercise(topicId, i, { question, answer, difficulty, hints, generator: 'generateEllisseExercises' }));
  }
  return exercises;
}

export function generateIperboleExercises(topicId, difficulty = DIFFICULTY.LOW, count = 10) {
  const exercises = [];
  for (let i = 0; i < count; i++) {
    const a = randomInt(2, 10);
    const b = randomInt(2, 10);
    const equazione = `x²/${a * a} - y²/${b * b} = 1`;
    const question = `Determina le equazioni degli asintoti dell'iperbole di equazione: ${equazione}`;
    const g = gcd(a, b);
    const aRidotto = a / g, bRidotto = b / g;
    const pendenza = aRidotto === 1 ? (bRidotto === 1 ? '' : `${bRidotto}`) : `${bRidotto}/${aRidotto}`;
    const answer = `y = ${pendenza}x, y = -${pendenza}x`;
    const hints = ['Gli asintoti dell\'iperbole x²/a² - y²/b² = 1 sono y = ±(b/a)x'];
    exercises.push(makeExercise(topicId, i, { question, answer, difficulty, hints, generator: 'generateIperboleExercises' }));
  }
  return exercises;
}

export function generateGrade11SpazioEFigureExercises(topicId, difficulty = DIFFICULTY.LOW, count = 10) {
  if (topicId === 'grado11_spazio_parabola') return generateParabolaExercises(topicId, difficulty, count);
  if (topicId === 'grado11_spazio_circonferenza_analitica') return generateCirconferenzaAnaliticaExercises(topicId, difficulty, count);
  if (topicId === 'grado11_spazio_ellisse') return generateEllisseExercises(topicId, difficulty, count);
  if (topicId === 'grado11_spazio_iperbole') return generateIperboleExercises(topicId, difficulty, count);
  return [];
}
export default generateGrade11SpazioEFigureExercises;
