/**
 * Il formato pubblico, provato su TUTTI i generatori: nessuna risposta esce, per nessun
 * grado, argomento o difficoltà.
 */
import { describe, it, expect } from 'vitest'
import { generateExercises } from '../../src/exercises/generators/index.js'
import { TOPICS_BY_GRADE } from '../../src/data/topics.js'
import { toPublicExercise, PUBLIC_FIELDS } from '../../src/exercises/publicExercise.js'
import { setRandomSeed } from '../../src/exercises/random.js'

describe('toPublicExercise su tutti i generatori', () => {
  it('solo i campi ammessi, opzioni solo con label', () => {
    setRandomSeed(2026)
    const problems = []
    for (const [grade, topics] of Object.entries(TOPICS_BY_GRADE)) {
      for (const topicId of topics) {
        for (const difficulty of ['low', 'mid', 'high']) {
          for (const exercise of generateExercises(Number(grade), topicId, difficulty, 10)) {
            const publicExercise = toPublicExercise(exercise)
            const extra = Object.keys(publicExercise).filter((key) => !PUBLIC_FIELDS.includes(key) && key !== 'options')
            const badOptions = (publicExercise.options ?? []).some((option) => Object.keys(option).join() !== 'label')
            if (extra.length > 0 || badOptions) {
              problems.push(`${topicId} ${difficulty}: ${extra.join(', ')}${badOptions ? ' opzioni' : ''}`)
            }
          }
        }
      }
    }
    expect(problems).toEqual([])
  })

  it('un campo nuovo aggiunto da un generatore non esce', () => {
    const exercise = {
      id: 'a', topicId: 't', type: 'aperta', question: 'Quanto fa 2 + 2?', difficulty: 'low', points: 1, estimatedTime: 1,
      answer: { value: '4' }, solution: '4', steps: ['2 + 2 = 4'], hints: ['fa 4'], metadata: {}, nuovoCampoSegreto: '4',
      options: [{ id: 'giusta', label: '4', correct: true }, { id: 'sbagliata', label: '5', correct: false }],
    }
    expect(toPublicExercise(exercise)).toEqual({
      id: 'a', topicId: 't', type: 'aperta', question: 'Quanto fa 2 + 2?', difficulty: 'low', points: 1, estimatedTime: 1,
      options: [{ label: '4' }, { label: '5' }],
    })
  })
})
