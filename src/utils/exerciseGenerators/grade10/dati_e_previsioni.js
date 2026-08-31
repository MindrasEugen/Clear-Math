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
const simplifyFraction = (num, den) => { if (den === 0) return `${num}/0`; if (num === 0) return '0'; const g = gcd(num, den), n = num / g, d = den / g; return d === 1 ? `${n}` : `${n}/${d}`; };

export function generateProbabilitaClassicaExercises(topicId, difficulty = DIFFICULTY.LOW, count = 10) {
  const exercises = [];
  
  for (let i = 0; i < count; i++) {
    let question, answer, hints;
    
    if (difficulty === DIFFICULTY.LOW) {
      const casi_totali = randomInt(6, 20);
      const casi_favorevoli = randomInt(1, Math.floor(casi_totali / 2));
      question = `In un'urna ci sono ${casi_totali} palline: ${casi_favorevoli} rosse e ${casi_totali - casi_favorevoli} blu. Qual e la probabilita di estrarre una pallina rossa?`;
      answer = simplifyFraction(casi_favorevoli, casi_totali);
      hints = ['P(evento) = casi_favorevoli / casi_totali'];
    } else if (difficulty === DIFFICULTY.MID) {
      const casi_favorevoli = randomInt(1, 6);
      const casi_totali = 6;
      question = `Lanciando un dado, qual e la probabilita di ottenere un numero minore di ${casi_favorevoli}?`;
      answer = simplifyFraction(casi_favorevoli - 1, casi_totali);
      hints = ['Su un dado: numeri da 1 a 6'];
    } else {
      const p_evento = randomChoice([1, 2, 3, 4, 5]);
      const p_totali = 6;
      const p_complementare = p_totali - p_evento;
      question = `La probabilita di un evento A e ${p_evento}/${p_totali}. Qual e la probabilita dell'evento complementare (non A)?`;
      answer = simplifyFraction(p_complementare, p_totali);
      hints = ['P(non A) = 1 - P(A)'];
    }
    exercises.push(makeExercise(topicId, i, { question, answer, difficulty, hints, generator: 'generateProbabilitaClassicaExercises' }));
  }
  
  return exercises;
}

export function generateGrade10DatiEPrevisoniExercises(topicId, difficulty = DIFFICULTY.LOW, count = 10) {
  if (topicId === 'grado10_dati_probabilita_classica') return generateProbabilitaClassicaExercises(topicId, difficulty, count);
  return [];
}
export default generateGrade10DatiEPrevisoniExercises;
