/**
 * L'elenco degli argomenti del server (src/data/topics.js) deve restare uguale al curriculum
 * del frontend (src/data/curriculum). Questo è l'unico punto in cui il server legge un file
 * del frontend, e solo nei test: il curriculum non viene pubblicato con il server.
 */
import { describe, it, expect } from 'vitest'
import { TOPICS_BY_GRADE, isTopicOfGrade } from '../../src/data/topics.js'
import { getGradeTopics } from '../../../src/data/curriculum/index.js'

describe('argomenti del server', () => {
  for (let grade = 1; grade <= 13; grade++) {
    it(`Grado ${grade}: stessi argomenti del curriculum, nello stesso ordine`, () => {
      expect(TOPICS_BY_GRADE[grade]).toEqual(getGradeTopics(grade).map((topic) => topic.id))
    })
  }

  it('isTopicOfGrade riconosce solo gli argomenti del grado giusto', () => {
    expect(isTopicOfGrade(1, 'grado1_numeri_conteggio')).toBe(true)
    expect(isTopicOfGrade(2, 'grado1_numeri_conteggio')).toBe(false)
    expect(isTopicOfGrade(1, 'inventato')).toBe(false)
    expect(isTopicOfGrade(14, 'grado1_numeri_conteggio')).toBe(false)
  })
})
