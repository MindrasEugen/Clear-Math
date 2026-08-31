/**
 * Nucleo: Dati e Previsioni - Grado 10
 */
export const nucleoDatiEPrevisioni = {
  id: 'dati_e_previsioni',
  name: 'Dati e Previsioni',
  description: 'Probabilita classica, eventi, eventi complementari.',
  icon: 'percent',
  color: '#27AE60',
  grades: [10],
  topics: [
    {
      id: 'grado10_dati_probabilita_classica',
      name: 'Probabilita classica',
      nucleo: 'dati_e_previsioni',
      grade: 10,
      description: 'Probabilita di un evento: rapporto tra casi favorevoli e casi possibili; eventi complementari.',
      difficulty: 'mid',
      icon: 'percent',
      keywords: ['probabilita', 'evento', 'casi favorevoli', 'casi possibili', 'frequenza', 'evento complementare', 'urna', 'dado'],
      prerequisites: ['grado9_dati_dati_raggruppati'],
      learningObjectives: ['Calcolare la probabilita di un evento classico', 'Distinguere tra evento e evento complementare', 'Risolvere problemi di probabilita su estrazioni, lanci di dadi e simili']
    }
  ]
};

export default nucleoDatiEPrevisioni;
