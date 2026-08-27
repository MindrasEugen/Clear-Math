/**
 * Nucleo: Relazioni e Funzioni - Grado 6
 */
export const nucleoRelazioniEFunzioni = {
  id: 'relazioni_e_funzioni',
  name: 'Relazioni e Funzioni',
  description: 'Coordinate cartesiane nel primo quadrante, problemi con segmenti e frazioni, unita di misura e conversioni nel Sistema Internazionale.',
  icon: 'hub',
  color: '#86d2e5',
  grades: [5, 6, 7, 8, 9, 10, 11, 12, 13],
  topics: [
    {
      id: 'grado6_relazioni_coordinate',
      name: 'Il piano cartesiano',
      nucleo: 'relazioni_e_funzioni',
      grade: 6,
      description: 'Coordinate di un punto nel primo quadrante, distanza e punto medio.',
      difficulty: 'mid',
      icon: 'grid_4x4',
      keywords: ['piano cartesiano', 'coordinate', 'ascissa', 'ordinata', 'punto medio'],
      prerequisites: ['grado6_numeri_insiemi_numerici'],
      learningObjectives: ['Leggere e scrivere le coordinate di un punto', 'Calcolare la distanza tra due punti allineati con gli assi', 'Calcolare il punto medio di un segmento']
    },
    {
      id: 'grado6_relazioni_problemi',
      name: 'Problemi con segmenti e frazioni',
      nucleo: 'relazioni_e_funzioni',
      grade: 6,
      description: 'Risolvere problemi che coinvolgono frazioni di una quantita e piu passaggi.',
      difficulty: 'mid',
      icon: 'psychology',
      keywords: ['problemi', 'frazioni', 'modelli grafici'],
      prerequisites: ['grado6_numeri_frazioni'],
      learningObjectives: ['Calcolare la frazione di una quantita', 'Risolvere problemi a due passaggi', 'Applicare frazioni successive a una quantita']
    },
    {
      id: 'grado6_relazioni_misure',
      name: 'Unita di misura e conversioni',
      nucleo: 'relazioni_e_funzioni',
      grade: 6,
      description: 'Conversioni tra multipli e sottomultipli delle unita di misura nel Sistema Internazionale.',
      difficulty: 'low',
      icon: 'straighten',
      keywords: ['unita di misura', 'conversioni', 'Sistema Internazionale', 'multipli', 'sottomultipli'],
      prerequisites: ['grado5_relazioni_equivalenze_avanzate'],
      learningObjectives: ['Convertire lunghezze', 'Convertire masse e capacita', 'Convertire tra unita con fattori di conversione elevati']
    }
  ]
};

export default nucleoRelazioniEFunzioni;
