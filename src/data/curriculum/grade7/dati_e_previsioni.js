/**
 * Nucleo: Dati e Previsioni - Grado 7
 */
export const nucleoDatiEPrevisoni = {
  id: 'dati_e_previsioni',
  name: 'Dati e Previsioni',
  description: 'Eventi aleatori, spazio campionario, probabilita classica, eventi contrari, unione e intersezione.',
  icon: 'bar_chart',
  color: '#004d5b',
  grades: [5, 6, 7, 8, 9, 10, 11, 12, 13],
  topics: [
    {
      id: 'grado7_dati_eventi_spazio_campionario',
      name: 'Eventi e spazio campionario',
      nucleo: 'dati_e_previsioni',
      grade: 7,
      description: 'Riconoscere eventi aleatori e determinare lo spazio campionario di un esperimento.',
      difficulty: 'low',
      icon: 'casino',
      keywords: ['eventi aleatori', 'spazio campionario', 'esiti'],
      prerequisites: ['grado6_dati_statistica_descrittiva'],
      learningObjectives: ['Contare gli esiti possibili di un esperimento', 'Contare i casi favorevoli a un evento', 'Calcolare la probabilita dell\'evento contrario']
    },
    {
      id: 'grado7_dati_probabilita_classica',
      name: 'Probabilita classica',
      nucleo: 'dati_e_previsioni',
      grade: 7,
      description: 'Definizione classica di probabilita: P(E) = casi favorevoli / casi possibili.',
      difficulty: 'mid',
      icon: 'percent',
      keywords: ['probabilita classica', 'casi favorevoli', 'casi possibili'],
      prerequisites: ['grado7_dati_eventi_spazio_campionario'],
      learningObjectives: ['Applicare la definizione classica di probabilita', 'Calcolare probabilita con dati concreti (urne, palline)', 'Semplificare una probabilita ai minimi termini']
    },
    {
      id: 'grado7_dati_eventi_composti',
      name: 'Eventi compatibili, unione e intersezione',
      nucleo: 'dati_e_previsioni',
      grade: 7,
      description: 'Eventi compatibili e incompatibili, unione e intersezione di eventi.',
      difficulty: 'high',
      icon: 'join_inner',
      keywords: ['eventi compatibili', 'eventi incompatibili', 'unione', 'intersezione', 'eventi indipendenti'],
      prerequisites: ['grado7_dati_probabilita_classica'],
      learningObjectives: ['Distinguere eventi compatibili e incompatibili', 'Calcolare gli esiti favorevoli all\'unione di due eventi', 'Calcolare la probabilita dell\'intersezione di due eventi indipendenti']
    }
  ]
};

export default nucleoDatiEPrevisoni;
