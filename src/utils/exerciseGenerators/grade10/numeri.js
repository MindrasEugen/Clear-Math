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

// Scompone n in coeff * √rem con rem libero da quadrati (semplificazione completa del radicale)
const simplifyRadical = (n) => {
  let coeff = 1, rem = n;
  for (let f = 2; f * f <= rem; f++) {
    while (rem % (f * f) === 0) {
      rem = rem / (f * f);
      coeff *= f;
    }
  }
  return { coeff, rem };
};
const formatRadical = (n) => {
  const { coeff, rem } = simplifyRadical(n);
  if (rem === 1) return `${coeff}`;
  return coeff === 1 ? `√${rem}` : `${coeff}√${rem}`;
};

export function generateSistemiEquazioniExercises(topicId, difficulty = DIFFICULTY.LOW, count = 10) {
  const exercises = [];
  let generated = 0;
  while (generated < count) {
    const x0 = randomNonZero(-5, 5);
    const y0 = randomNonZero(-5, 5);
    const a1 = randomNonZero(-8, 8);
    const b1 = randomNonZero(-8, 8);
    const c1 = a1 * x0 + b1 * y0;
    const a2 = randomNonZero(-8, 8);
    const b2 = randomNonZero(-8, 8);
    const c2 = a2 * x0 + b2 * y0;
    const det = a1 * b2 - a2 * b1;
    if (det === 0) continue;

    const eq1 = `${a1}x ${b1 >= 0 ? '+' : ''} ${b1}y = ${c1}`;
    const eq2 = `${a2}x ${b2 >= 0 ? '+' : ''} ${b2}y = ${c2}`;
    let question, answer, hints;
    
    if (difficulty === DIFFICULTY.LOW) {
      question = `Risolvi il sistema (metodo a tua scelta): ${eq1}, ${eq2} (Risposta: x = ?, y = ?)`;
      answer = `x = ${x0}, y = ${y0}`;
      hints = ['Prova il metodo di sostituzione o riduzione'];
    } else if (difficulty === DIFFICULTY.MID) {
      const metodo = randomChoice(['sostituzione', 'confronto', 'riduzione']);
      question = `Risolvi il sistema con il metodo di ${metodo}: ${eq1}, ${eq2} (Risposta: x = ?, y = ?)`;
      answer = `x = ${x0}, y = ${y0}`;
      hints = ['Applica il metodo indicato'];
    } else {
      question = `Risolvi il sistema: ${eq1}, ${eq2} Qual e il punto di intersezione? (Risposta: (x, y))`;
      answer = `(${x0}, ${y0})`;
      hints = ['Ogni equazione lineare e una retta; la soluzione e il punto di intersezione'];
    }
    exercises.push(makeExercise(topicId, generated, { question, answer, difficulty, hints, generator: 'generateSistemiEquazioniExercises' }));
    generated++;
  }
  return exercises;
}

export function generateRadicaliExercises(topicId, difficulty = DIFFICULTY.LOW, count = 10) {
  const exercises = [];
  for (let i = 0; i < count; i++) {
    let question, answer, hints;
    if (difficulty === DIFFICULTY.LOW) {
      const quadrato = randomChoice([4, 9, 16, 25, 36, 49, 64, 81, 100]);
      const fattore = randomChoice([2, 3, 5, 6, 7, 10, 11, 13]);
      const radicando = quadrato * fattore;
      const radiceQuadrato = Math.sqrt(quadrato);
      question = `Semplifica il radicale: √${radicando}`;
      answer = fattore === 1 ? `${radiceQuadrato}` : `${radiceQuadrato}√${fattore}`;
      hints = ['Fattorizza il radicando in fattori quadrati e non quadrati'];
    } else if (difficulty === DIFFICULTY.MID) {
      const operazione = randomChoice(['moltiplicazione', 'divisione']);
      if (operazione === 'moltiplicazione') {
        const fattore1 = randomChoice([2, 3, 5, 6]);
        const fattore2 = randomChoice([2, 3, 5, 7]);
        const prodotto = fattore1 * fattore2;
        question = `Moltiplica: √${fattore1} × √${fattore2}`;
        answer = formatRadical(prodotto);
        hints = ['√a × √b = √(a×b), poi semplifica il risultato'];
      } else {
        // fattore2 scelto per primo, fattore1 = fattore2 * k: garantisce un quoziente intero
        const fattore2 = randomChoice([2, 3, 4]);
        const k = randomChoice([2, 3, 4, 5, 6, 7, 8]);
        const fattore1 = fattore2 * k;
        question = `Dividi: √${fattore1} ÷ √${fattore2}`;
        answer = formatRadical(k);
        hints = ['√a ÷ √b = √(a÷b), poi semplifica il risultato'];
      }
    } else {
      const radicando = randomChoice([2, 3, 5, 6, 7, 10]);
      const numeratore = randomChoice([1, 2, 3]);
      question = `Razionalizza: ${numeratore}/√${radicando}`;
      answer = `${numeratore}√${radicando}/${radicando}`;
      hints = ['Moltiplica numeratore e denominatore per il radicale'];
    }
    exercises.push(makeExercise(topicId, i, { question, answer, difficulty, hints, generator: 'generateRadicaliExercises' }));
  }
  return exercises;
}

export function generateGrade10NumeriExercises(topicId, difficulty = DIFFICULTY.LOW, count = 10) {
  if (topicId === 'grado10_numeri_sistemi_equazioni') return generateSistemiEquazioniExercises(topicId, difficulty, count);
  if (topicId === 'grado10_numeri_radicali') return generateRadicaliExercises(topicId, difficulty, count);
  return [];
}
export default generateGrade10NumeriExercises;
