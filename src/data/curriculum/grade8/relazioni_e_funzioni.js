/**
 * Nucleo: Relazioni e Funzioni - Grado 8
 */
export const nucleoRelazioniEFunzioni = {
  id: 'relazioni_e_funzioni',
  name: 'Relazioni e Funzioni',
  description: 'Equazioni di primo grado ad una incognita e geometria analitica nel piano cartesiano.',
  icon: 'hub',
  color: '#86d2e5',
  grades: [5, 6, 7, 8, 9, 10, 11, 12, 13],
  topics: [
    {
      id: 'grado8_relazioni_equazioni_principi',
      name: 'Principi di equivalenza ed equazioni',
      nucleo: 'relazioni_e_funzioni',
      grade: 8,
      description: 'Primo e secondo principio di equivalenza, risoluzione di equazioni lineari intere.',
      difficulty: 'mid',
      icon: 'balance',
      keywords: ['equazioni', 'primo grado', 'principi di equivalenza'],
      prerequisites: ['grado8_numeri_relativi'],
      learningObjectives: ['Applicare il primo principio di equivalenza', 'Applicare il secondo principio di equivalenza', 'Risolvere un\'equazione lineare completa']
    },
    {
      id: 'grado8_relazioni_equazioni_problemi',
      name: 'Problemi con le equazioni',
      nucleo: 'relazioni_e_funzioni',
      grade: 8,
      description: 'Risolvere problemi reali impostando un\'equazione di primo grado.',
      difficulty: 'mid',
      icon: 'psychology',
      keywords: ['problemi', 'equazioni', 'primo grado'],
      prerequisites: ['grado8_relazioni_equazioni_principi'],
      learningObjectives: ['Tradurre un problema in equazione', 'Risolvere problemi su eta e quantita', 'Risolvere problemi geometrici con le equazioni']
    },
    {
      id: 'grado8_relazioni_geometria_analitica',
      name: 'Geometria analitica',
      nucleo: 'relazioni_e_funzioni',
      grade: 8,
      description: 'Distanza tra due punti, punto medio di un segmento, equazione della retta y = mx + q.',
      difficulty: 'high',
      icon: 'show_chart',
      keywords: ['geometria analitica', 'piano cartesiano', 'retta', 'coefficiente angolare'],
      prerequisites: ['grado6_relazioni_coordinate', 'grado8_relazioni_equazioni_principi'],
      learningObjectives: ['Calcolare y dato x nell\'equazione della retta', 'Calcolare la distanza tra due punti', 'Determinare il termine noto q di una retta passante per un punto']
    }
  ]
};

export default nucleoRelazioniEFunzioni;
