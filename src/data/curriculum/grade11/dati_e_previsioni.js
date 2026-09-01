/**
 * Nucleo: Dati e Previsioni - Grado 11
 */
export const nucleoDatiEPrevisioni = {
  id: 'dati_e_previsioni',
  name: 'Dati e Previsioni',
  description: 'Probabilita della somma logica di eventi non disgiunti ed eventi indipendenti (probabilita composta).',
  icon: 'percent',
  color: '#27AE60',
  grades: [11],
  topics: [
    {
      id: 'grado11_dati_probabilita_composta',
      name: 'Probabilita della somma logica e composta',
      nucleo: 'dati_e_previsioni',
      grade: 11,
      description: 'Probabilita che si verifichi almeno uno tra due eventi non disgiunti (somma logica) e probabilita di eventi indipendenti (probabilita composta).',
      difficulty: 'mid',
      icon: 'percent',
      keywords: ['probabilita', 'somma logica', 'eventi indipendenti', 'probabilita composta', 'unione di eventi'],
      prerequisites: ['grado10_dati_probabilita_classica'],
      learningObjectives: ['Applicare la formula P(A∪B) = P(A) + P(B) - P(A∩B)', 'Calcolare la probabilita composta di due eventi indipendenti', 'Combinare le due formule in problemi con piu eventi']
    }
  ]
};

export default nucleoDatiEPrevisioni;
