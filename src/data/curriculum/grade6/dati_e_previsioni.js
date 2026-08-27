/**
 * Nucleo: Dati e Previsioni - Grado 6
 */
export const nucleoDatiEPrevisoni = {
  id: 'dati_e_previsioni',
  name: 'Dati e Previsioni',
  description: 'Frequenza assoluta, relativa e percentuale, indici di posizione (media, mediana, moda), rappresentazioni grafiche.',
  icon: 'bar_chart',
  color: '#004d5b',
  grades: [5, 6, 7, 8, 9, 10, 11, 12, 13],
  topics: [
    {
      id: 'grado6_dati_statistica_descrittiva',
      name: 'Frequenza assoluta, relativa e percentuale',
      nucleo: 'dati_e_previsioni',
      grade: 6,
      description: 'Calcolare la frequenza assoluta, relativa e percentuale di una rilevazione.',
      difficulty: 'low',
      icon: 'insights',
      keywords: ['frequenza assoluta', 'frequenza relativa', 'frequenza percentuale', 'statistica'],
      prerequisites: ['grado5_dati_analisi_statistica'],
      learningObjectives: ['Calcolare la frequenza assoluta', 'Calcolare la frequenza relativa', 'Calcolare la frequenza percentuale']
    },
    {
      id: 'grado6_dati_indici_posizione',
      name: 'Media, mediana e moda',
      nucleo: 'dati_e_previsioni',
      grade: 6,
      description: 'Calcolare gli indici di posizione di una serie di dati.',
      difficulty: 'mid',
      icon: 'ssid_chart',
      keywords: ['media', 'mediana', 'moda', 'indici di posizione'],
      prerequisites: ['grado6_dati_statistica_descrittiva'],
      learningObjectives: ['Calcolare la media aritmetica', 'Calcolare la moda', 'Calcolare la mediana']
    },
    {
      id: 'grado6_dati_rappresentazioni_grafiche',
      name: 'Rappresentazioni grafiche dei dati',
      nucleo: 'dati_e_previsioni',
      grade: 6,
      description: 'Leggere e interpretare istogrammi, diagrammi a barre e aerogrammi.',
      difficulty: 'high',
      icon: 'pie_chart',
      keywords: ['istogrammi', 'diagrammi a barre', 'aerogrammi', 'rappresentazioni grafiche'],
      prerequisites: ['grado6_dati_indici_posizione'],
      learningObjectives: ['Leggere un istogramma', 'Individuare la classe piu o meno frequente', 'Calcolare la percentuale rappresentata in un aerogramma']
    }
  ]
};

export default nucleoDatiEPrevisoni;
