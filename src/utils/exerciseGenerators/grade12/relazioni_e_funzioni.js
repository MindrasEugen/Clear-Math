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

// Tabelle estese con segno, verificate contro Math.sin/Math.cos
const SIN_EXT = { 0: '0', 30: '1/2', 45: '√2/2', 60: '√3/2', 90: '1', 120: '√3/2', 135: '√2/2', 150: '1/2', 180: '0', 210: '-1/2', 225: '-√2/2', 240: '-√3/2', 270: '-1', 300: '-√3/2', 315: '-√2/2', 330: '-1/2' };
const COS_EXT = { 0: '1', 30: '√3/2', 45: '√2/2', 60: '1/2', 90: '0', 120: '-1/2', 135: '-√2/2', 150: '-√3/2', 180: '-1', 210: '-√3/2', 225: '-√2/2', 240: '-1/2', 270: '0', 300: '1/2', 315: '√2/2', 330: '√3/2' };

export function generateFormuleGoniometricheExercises(topicId, difficulty = DIFFICULTY.LOW, count = 10) {
  const exercises = [];
  for (let i = 0; i < count; i++) {
    let question, answer, hints;
    const funzione = randomChoice(['sin', 'cos']);
    const table = funzione === 'sin' ? SIN_EXT : COS_EXT;
    if (difficulty === DIFFICULTY.LOW) {
      const alfa = randomChoice([30, 45, 60]);
      question = `Applicando la formula di duplicazione, calcola ${funzione}(2 · ${alfa}°).`;
      answer = table[2 * alfa];
      hints = ['sin(2α) = 2 sinα · cosα', 'cos(2α) = cos²α - sin²α'];
    } else if (difficulty === DIFFICULTY.MID) {
      const [alfa, beta, somma] = randomChoice([[30, 60, 90], [45, 45, 90], [60, 60, 120], [30, 30, 60]]);
      question = `Calcola ${funzione}(${alfa}°+${beta}°) usando la formula di addizione.`;
      answer = table[somma];
      hints = ['sin(α+β) = sinα·cosβ + cosα·sinβ', 'cos(α+β) = cosα·cosβ - sinα·sinβ'];
    } else {
      const [alfa, beta, differenza] = randomChoice([[60, 30, 30], [90, 45, 45], [90, 30, 60], [120, 60, 60]]);
      question = `Calcola ${funzione}(${alfa}°-${beta}°) usando la formula di sottrazione.`;
      answer = table[differenza];
      hints = ['sin(α-β) = sinα·cosβ - cosα·sinβ', 'cos(α-β) = cosα·cosβ + sinα·sinβ'];
    }
    exercises.push(makeExercise(topicId, i, { question, answer, difficulty, hints, generator: 'generateFormuleGoniometricheExercises' }));
  }
  return exercises;
}

const BASE_ANGLES = [30, 45, 60, 90];
const SIN_TABLE = { 30: '1/2', 45: '√2/2', 60: '√3/2', 90: '1' };
const COS_TABLE = { 30: '√3/2', 45: '√2/2', 60: '1/2', 90: '0' };
const TAN_TABLE = { 30: '√3/3', 45: '1', 60: '√3' };

export function generateEquazioniGoniometricheExercises(topicId, difficulty = DIFFICULTY.LOW, count = 10) {
  const exercises = [];
  for (let i = 0; i < count; i++) {
    let funzione;
    if (difficulty === DIFFICULTY.LOW) funzione = 'sin';
    else if (difficulty === DIFFICULTY.MID) funzione = randomChoice(['sin', 'cos']);
    else funzione = randomChoice(['sin', 'cos', 'tan']);

    let question, answer, hints;
    if (funzione === 'sin') {
      const alfa = randomChoice(BASE_ANGLES);
      const v = SIN_TABLE[alfa];
      question = `Risolvi l'equazione goniometrica sin(x) = ${v} per x ∈ [0°, 360°).`;
      answer = alfa === 90 ? `{90°}` : `{${alfa}°, ${180 - alfa}°}`;
      hints = ['sin(x) = sin(α) ha soluzioni x = α oppure x = 180° - α'];
    } else if (funzione === 'cos') {
      const alfa = randomChoice(BASE_ANGLES);
      const v = COS_TABLE[alfa];
      question = `Risolvi l'equazione goniometrica cos(x) = ${v} per x ∈ [0°, 360°).`;
      answer = alfa === 90 ? `{90°, 270°}` : `{${alfa}°, ${360 - alfa}°}`;
      hints = ['cos(x) = cos(α) ha soluzioni x = α oppure x = 360° - α'];
    } else {
      const alfa = randomChoice([30, 45, 60]);
      const v = TAN_TABLE[alfa];
      question = `Risolvi l'equazione goniometrica tan(x) = ${v} per x ∈ [0°, 360°).`;
      answer = `{${alfa}°, ${180 + alfa}°}`;
      hints = ['tan(x) = tan(α) ha soluzioni x = α oppure x = 180° + α'];
    }
    exercises.push(makeExercise(topicId, i, { question, answer, difficulty, hints, generator: 'generateEquazioniGoniometricheExercises' }));
  }
  return exercises;
}

const DISEQ_ANGLES = [30, 45, 60];
const DISEQ_SIN_TABLE = { 30: '1/2', 45: '√2/2', 60: '√3/2' };
const DISEQ_COS_TABLE = { 30: '√3/2', 45: '√2/2', 60: '1/2' };

export function generateDisequazioniGoniometricheExercises(topicId, difficulty = DIFFICULTY.LOW, count = 10) {
  const exercises = [];
  for (let i = 0; i < count; i++) {
    const alfa = randomChoice(DISEQ_ANGLES);
    let question, answer, hints;
    if (difficulty === DIFFICULTY.LOW) {
      const v = DISEQ_SIN_TABLE[alfa];
      question = `Risolvi la disequazione goniometrica sin(x) > ${v} per x ∈ [0°, 360°).`;
      answer = `${alfa}° < x < ${180 - alfa}°`;
      hints = ['sin(x) > sin(α) e verificata per x compreso tra α e 180°-α'];
    } else if (difficulty === DIFFICULTY.MID) {
      const v = DISEQ_SIN_TABLE[alfa];
      question = `Risolvi la disequazione goniometrica sin(x) < ${v} per x ∈ [0°, 360°).`;
      answer = `0° ≤ x < ${alfa}° oppure ${180 - alfa}° < x ≤ 360°`;
      hints = ['sin(x) < sin(α) e verificata al di fuori dell\'intervallo [α, 180°-α]'];
    } else {
      const direzione = randomChoice(['maggiore', 'minore']);
      const v = DISEQ_COS_TABLE[alfa];
      if (direzione === 'maggiore') {
        question = `Risolvi la disequazione goniometrica cos(x) > ${v} per x ∈ [0°, 360°).`;
        answer = `0° ≤ x < ${alfa}° oppure ${360 - alfa}° < x ≤ 360°`;
        hints = ['cos(x) > cos(α) e verificata al di fuori dell\'intervallo [α, 360°-α]'];
      } else {
        question = `Risolvi la disequazione goniometrica cos(x) < ${v} per x ∈ [0°, 360°).`;
        answer = `${alfa}° < x < ${360 - alfa}°`;
        hints = ['cos(x) < cos(α) e verificata per x compreso tra α e 360°-α'];
      }
    }
    exercises.push(makeExercise(topicId, i, { question, answer, difficulty, hints, generator: 'generateDisequazioniGoniometricheExercises' }));
  }
  return exercises;
}

export function generateGrade12RelazioniEFunzioniExercises(topicId, difficulty = DIFFICULTY.LOW, count = 10) {
  if (topicId === 'grado12_relazioni_formule_goniometriche') return generateFormuleGoniometricheExercises(topicId, difficulty, count);
  if (topicId === 'grado12_relazioni_equazioni_goniometriche') return generateEquazioniGoniometricheExercises(topicId, difficulty, count);
  if (topicId === 'grado12_relazioni_disequazioni_goniometriche') return generateDisequazioniGoniometricheExercises(topicId, difficulty, count);
  return [];
}
export default generateGrade12RelazioniEFunzioniExercises;
