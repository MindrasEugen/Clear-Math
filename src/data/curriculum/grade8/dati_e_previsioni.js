/**
 * Nucleo: Dati e Previsioni - Grado 8
 */
export const nucleoDatiEPrevisoni = {
  id: 'dati_e_previsioni',
  name: 'Dati e Previsioni',
  description: 'Variabili discrete e continue, probabilita composta e condizionata, interpretazione critica dei dati.',
  icon: 'bar_chart',
  color: '#004d5b',
  grades: [5, 6, 7, 8, 9, 10, 11, 12, 13],
  topics: [
    {
      id: 'grado8_dati_variabili',
      name: 'Variabili discrete e continue',
      nucleo: 'dati_e_previsioni',
      grade: 8,
      description: 'Distinguere variabili statistiche discrete e continue e raggruppare dati in classi.',
      difficulty: 'low',
      icon: 'scatter_plot',
      keywords: ['variabili discrete', 'variabili continue', 'classi di dati'],
      prerequisites: ['grado6_dati_statistica_descrittiva'],
      learningObjectives: ['Classificare una variabile come discreta o continua', 'Contare variabili discrete in un insieme', 'Calcolare il numero di classi per raggruppare dati continui']
    },
    {
      id: 'grado8_dati_probabilita_composta',
      name: 'Probabilita composta e condizionata',
      nucleo: 'dati_e_previsioni',
      grade: 8,
      description: 'Probabilita di eventi composti (indipendenti) e cenni di probabilita condizionata.',
      difficulty: 'mid',
      icon: 'join_inner',
      keywords: ['probabilita composta', 'probabilita condizionata', 'eventi indipendenti'],
      prerequisites: ['grado7_dati_eventi_composti'],
      learningObjectives: ['Calcolare la probabilita composta di eventi indipendenti', 'Calcolare una probabilita condizionata semplice', 'Applicare la formula P(A∩B) = P(A) × P(B|A)']
    },
    {
      id: 'grado8_dati_interpretazione_critica',
      name: 'Interpretazione critica dei dati',
      nucleo: 'dati_e_previsioni',
      grade: 8,
      description: 'Analizzare e interpretare criticamente dati statistici da fonti reali.',
      difficulty: 'high',
      icon: 'insights',
      keywords: ['interpretazione dati', 'variazione percentuale', 'campione', 'popolazione'],
      prerequisites: ['grado8_dati_variabili'],
      learningObjectives: ['Confrontare un valore con la media', 'Calcolare una variazione percentuale', 'Calcolare la percentuale di un campione rispetto alla popolazione']
    }
  ]
};

export default nucleoDatiEPrevisoni;
