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

// Tabella esatta gradi -> radianti (come frazione di π)
const DEGREES_TO_RADIANS = {
  0: '0', 30: 'π/6', 45: 'π/4', 60: 'π/3', 90: 'π/2',
  120: '2π/3', 135: '3π/4', 150: '5π/6', 180: 'π',
  210: '7π/6', 225: '5π/4', 240: '4π/3', 270: '3π/2',
  300: '5π/3', 315: '7π/4', 330: '11π/6', 360: '2π'
};
const FIRST_QUADRANT_DEGREES = [0, 30, 45, 60, 90];
const ALL_DEGREES = Object.keys(DEGREES_TO_RADIANS).map(Number);

export function generateMisuraAngoliExercises(topicId, difficulty = DIFFICULTY.LOW, count = 10) {
  const exercises = [];
  const pool = difficulty === DIFFICULTY.LOW ? FIRST_QUADRANT_DEGREES : ALL_DEGREES;
  for (let i = 0; i < count; i++) {
    const deg = randomChoice(pool);
    const rad = DEGREES_TO_RADIANS[deg];
    const direzione = randomChoice(['deg_to_rad', 'rad_to_deg']);
    let question, answer, hints;
    if (direzione === 'deg_to_rad') {
      question = `Converti ${deg}° in radianti (esprimi il risultato come frazione di π).`;
      answer = rad;
      hints = ['180° = π radianti: moltiplica i gradi per π/180 e semplifica la frazione'];
    } else {
      question = `Converti l'angolo di ${rad} radianti in gradi sessagesimali.`;
      answer = `${deg}°`;
      hints = ['π radianti = 180°: moltiplica i radianti per 180/π'];
    }
    exercises.push(makeExercise(topicId, i, { question, answer, difficulty, hints, generator: 'generateMisuraAngoliExercises' }));
  }
  return exercises;
}

// Tabelle esatte dei valori notevoli
const SIN_TABLE = { 0: '0', 30: '1/2', 45: '√2/2', 60: '√3/2', 90: '1' };
const COS_TABLE = { 0: '1', 30: '√3/2', 45: '√2/2', 60: '1/2', 90: '0' };
const TAN_TABLE = { 0: '0', 30: '√3/3', 45: '1', 60: '√3', 90: 'non definita' };
const VALUE_TABLES = { sin: SIN_TABLE, cos: COS_TABLE, tan: TAN_TABLE };

export function generateValoriNotevoliExercises(topicId, difficulty = DIFFICULTY.LOW, count = 10) {
  const exercises = [];
  for (let i = 0; i < count; i++) {
    let question, answer, hints;
    if (difficulty === DIFFICULTY.LOW) {
      const angolo = randomChoice(FIRST_QUADRANT_DEGREES);
      const funzione = randomChoice(['sin', 'cos', 'tan']);
      question = `Calcola il valore esatto di ${funzione}(${angolo}°).`;
      answer = VALUE_TABLES[funzione][angolo];
      hints = ['Ricorda la tabella dei valori notevoli per 0°, 30°, 45°, 60°, 90°'];
    } else {
      const angolo = randomChoice([30, 45, 60]);
      const sinVal = SIN_TABLE[angolo];
      const cosVal = COS_TABLE[angolo];
      question = `Sapendo che sin(${angolo}°) = ${sinVal} e che l'angolo e nel primo quadrante, calcola cos(${angolo}°) usando la relazione fondamentale sin²x + cos²x = 1.`;
      answer = cosVal;
      hints = ['sin²x + cos²x = 1', 'Nel primo quadrante cos x > 0: cos x = √(1 - sin²x)'];
    }
    exercises.push(makeExercise(topicId, i, { question, answer, difficulty, hints, generator: 'generateValoriNotevoliExercises' }));
  }
  return exercises;
}

export function generateGrade11NumeriExercises(topicId, difficulty = DIFFICULTY.LOW, count = 10) {
  if (topicId === 'grado11_numeri_misura_angoli') return generateMisuraAngoliExercises(topicId, difficulty, count);
  if (topicId === 'grado11_numeri_valori_notevoli') return generateValoriNotevoliExercises(topicId, difficulty, count);
  return [];
}
export default generateGrade11NumeriExercises;
