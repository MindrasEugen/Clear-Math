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
const gcd = (a, b) => { let x = Math.abs(a), y = Math.abs(b); while (y !== 0) [x, y] = [y, x % y]; return x; };
// Frazione ridotta ai minimi termini, sempre esatta (mai decimali periodici infiniti)
const simplifyFraction = (num, den) => {
  if (num === 0) return '0';
  const g = gcd(num, den);
  let n = num / g, d = den / g;
  if (d < 0) { n = -n; d = -d; }
  return d === 1 ? `${n}` : `${n}/${d}`;
};

export function generateCirconferenzaExercises(topicId, difficulty = DIFFICULTY.LOW, count = 10) {
  const exercises = [];
  for (let i = 0; i < count; i++) {
    let question, answer, hints;
    if (difficulty === DIFFICULTY.LOW) {
      const angolo_centro = randomInt(10, 160);
      const angolo_circonferenza = angolo_centro / 2;
      question = `Un angolo al centro di una circonferenza misura ${angolo_centro}°. Quanto misura l'angolo alla circonferenza che sottende lo stesso arco?`;
      answer = `${angolo_circonferenza}°`;
      hints = ['Angolo alla circonferenza = (1/2) × Angolo al centro'];
    } else if (difficulty === DIFFICULTY.MID) {
      const n_lati = randomChoice([3, 4, 5, 6]);
      const angolo_al_centro = 360 / n_lati;
      question = `Un poligono regolare di ${n_lati} lati e inscritto in una circonferenza. Quanto misura l'angolo al centro tra due vertici consecutivi?`;
      answer = `${angolo_al_centro}°`;
      hints = ['L`angolo al centro di un poligono regolare = 360° / numero di lati'];
    } else {
      const n_lati = randomChoice([4, 6, 8]);
      const angolo_interno = ((n_lati - 2) * 180) / n_lati;
      question = `Un poligono regolare di ${n_lati} lati e inscritto in una circonferenza. Qual e l'angolo interno del poligono?`;
      answer = `${angolo_interno}°`;
      hints = ['Angolo interno = (n-2) × 180° / n'];
    }
    exercises.push(makeExercise(topicId, i, { question, answer, difficulty, hints, generator: 'generateCirconferenzaExercises' }));
  }
  return exercises;
}

export function generatePitagoraEuclideExercises(topicId, difficulty = DIFFICULTY.LOW, count = 10) {
  const exercises = [];
  const terne_pitagoriche = [[3, 4, 5], [6, 8, 10], [5, 12, 13], [8, 15, 17], [7, 24, 25]];
  
  for (let i = 0; i < count; i++) {
    let question, answer, hints;
    const terna = randomChoice(terne_pitagoriche);
    const [a, b, c] = terna;
    
    if (difficulty === DIFFICULTY.LOW) {
      question = `In un triangolo rettangolo, i cateti misurano ${a} e ${b} cm. Quanto misura l'ipotenusa?`;
      answer = `${c} cm`;
      hints = ['Teorema di Pitagora: c² = a² + b²'];
    } else if (difficulty === DIFFICULTY.MID) {
      question = `In un triangolo rettangolo, l'ipotenusa misura ${c} cm e un cateto misura ${a} cm. Quanto misura l'altro cateto?`;
      answer = `${b} cm`;
      hints = ['Ricava il cateto mancante: cateto² = ipotenusa² - cateto_noto²'];
    } else {
      question = `In un triangolo rettangolo con cateti ${a} e ${b} cm e ipotenusa ${c} cm, quanto misura l'altezza relativa all'ipotenusa?`;
      answer = `${simplifyFraction(a * b, c)} cm`;
      hints = ['h = (cateto1 × cateto2) / ipotenusa'];
    }
    exercises.push(makeExercise(topicId, i, { question, answer, difficulty, hints, generator: 'generatePitagoraEuclideExercises' }));
  }
  return exercises;
}

export function generateRettaAnaliticaExercises(topicId, difficulty = DIFFICULTY.LOW, count = 10) {
  const exercises = [];
  const terne_pitagoriche = [[3, 4, 5], [6, 8, 10], [5, 12, 13]];
  
  for (let i = 0; i < count; i++) {
    let question, answer, hints;
    
    if (difficulty === DIFFICULTY.LOW) {
      const terna = randomChoice(terne_pitagoriche);
      const [dx, dy, dist] = terna;
      const x1 = 0, y1 = 0, x2 = dx, y2 = dy;
      question = `Calcola la distanza tra i punti A(${x1}, ${y1}) e B(${x2}, ${y2})`;
      answer = `${dist}`;
      hints = ['Formula: d = √((x2-x1)² + (y2-y1)²)'];
    } else if (difficulty === DIFFICULTY.MID) {
      const x1 = randomInt(-5, 5), y1 = randomInt(-5, 5);
      const x2 = x1 + randomNonZero(-3, 3), y2 = y1 + randomNonZero(-3, 3);
      question = `Calcola il coefficiente angolare della retta per A(${x1}, ${y1}) e B(${x2}, ${y2})`;
      answer = simplifyFraction(y2 - y1, x2 - x1);
      hints = ['m = (y2 - y1) / (x2 - x1)'];
    } else {
      const m1 = randomNonZero(-3, 3);
      question = `Una retta ha coefficiente angolare m = ${m1}. Qual e il coefficiente angolare di una retta perpendicolare?`;
      answer = simplifyFraction(-1, m1);
      hints = ['Due rette sono perpendicolari se m1 × m2 = -1'];
    }
    exercises.push(makeExercise(topicId, i, { question, answer, difficulty, hints, generator: 'generateRettaAnaliticaExercises' }));
  }
  return exercises;
}

export function generateGrade10SpazioEFigureExercises(topicId, difficulty = DIFFICULTY.LOW, count = 10) {
  if (topicId === 'grado10_spazio_circonferenza') return generateCirconferenzaExercises(topicId, difficulty, count);
  if (topicId === 'grado10_spazio_pitagora_euclide') return generatePitagoraEuclideExercises(topicId, difficulty, count);
  if (topicId === 'grado10_spazio_retta_analitica') return generateRettaAnaliticaExercises(topicId, difficulty, count);
  return [];
}
export default generateGrade10SpazioEFigureExercises;
