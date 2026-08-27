/**
 * Nucleo: Dati e Previsioni - Grado 9
 */
export const nucleoDatiEPrevisoni = {
  id: 'dati_e_previsioni',
  name: 'Dati e Previsioni',
  description: 'Dati raggruppati in classi, deviazione standard e varianza (cenni).',
  icon: 'bar_chart',
  color: '#004d5b',
  grades: [5, 6, 7, 8, 9, 10, 11, 12, 13],
  topics: [
    {
      id: 'grado9_dati_dati_raggruppati',
      name: 'Dati raggruppati in classi',
      nucleo: 'dati_e_previsioni',
      grade: 9,
      description: 'Valore centrale di una classe, media di dati raggruppati, ampiezza di classe.',
      difficulty: 'mid',
      icon: 'insights',
      keywords: ['dati raggruppati', 'classi', 'valore centrale', 'media pesata'],
      prerequisites: ['grado8_dati_variabili'],
      learningObjectives: ['Calcolare il valore centrale di una classe', 'Calcolare la media di dati raggruppati in classi', 'Calcolare l\'ampiezza di classe dato il numero di classi']
    },
    {
      id: 'grado9_dati_devstd_varianza',
      name: 'Deviazione standard e varianza',
      nucleo: 'dati_e_previsioni',
      grade: 9,
      description: 'Calcolo dello scarto dalla media, della varianza e della deviazione standard.',
      difficulty: 'high',
      icon: 'ssid_chart',
      keywords: ['deviazione standard', 'varianza', 'scarto', 'media'],
      prerequisites: ['grado9_dati_dati_raggruppati'],
      learningObjectives: ['Calcolare lo scarto di un valore dalla media', 'Calcolare la varianza di una serie di dati', 'Calcolare la deviazione standard di una serie di dati']
    }
  ]
};

export default nucleoDatiEPrevisoni;
