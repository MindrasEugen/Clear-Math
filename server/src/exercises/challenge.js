import { randomInt, randomChoice } from './random.js'

/**
 * Sfida del Centro Ripasso: un'operazione a caso (+, -, ×, ÷).
 * Prima stava in src/pages/ReviewPage.jsx, con la risposta nel browser; ora nasce qui
 * e il browser ne riceve solo la domanda (Tappa 11.1).
 *
 * @param {string} id id dell'esercizio
 * @returns {object} esercizio completo, nel formato dei generatori
 */
export function createChallengeExercise(id) {
  const operation = randomChoice(['+', '-', '×', '÷'])
  let question
  let answer

  if (operation === '+' || operation === '-') {
    const a = randomInt(10, 100)
    const b = randomInt(10, 100)
    if (operation === '+') {
      question = `${a} + ${b} = ?`
      answer = a + b
    } else {
      // Il più grande prima: il risultato non è mai negativo
      const max = Math.max(a, b)
      const min = Math.min(a, b)
      question = `${max} - ${min} = ?`
      answer = max - min
    }
  } else if (operation === '×') {
    const a = randomInt(2, 12)
    const b = randomInt(2, 12)
    question = `${a} × ${b} = ?`
    answer = a * b
  } else {
    const a = randomInt(2, 12)
    const b = randomInt(2, 12)
    question = `${a * b} ÷ ${a} = ?`
    answer = b
  }

  return {
    id,
    topicId: 'sfida',
    type: 'aperta',
    question,
    answer: { type: 'number', value: String(answer) },
    difficulty: 'mid',
    points: 1,
    estimatedTime: 1
  }
}
