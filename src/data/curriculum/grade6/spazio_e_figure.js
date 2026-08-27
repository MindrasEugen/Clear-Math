/**
 * Nucleo: Spazio e Figure - Grado 6
 */
export const nucleoSpazioEFigure = {
  id: 'spazio_e_figure',
  name: 'Spazio e Figure',
  description: 'Enti geometrici fondamentali, operazioni con i segmenti, angoli, poligoni, triangoli.',
  icon: 'shape_line',
  color: '#6a3a06',
  grades: [5, 6, 7, 8],
  topics: [
    {
      id: 'grado6_spazio_enti_geometrici',
      name: 'Enti geometrici fondamentali',
      nucleo: 'spazio_e_figure',
      grade: 6,
      description: 'Punto, retta, piano, semiretta, segmento.',
      difficulty: 'low',
      icon: 'linear_scale',
      keywords: ['punto', 'retta', 'piano', 'semiretta', 'segmento'],
      prerequisites: ['grado5_spazio_triangoli_area'],
      learningObjectives: ['Riconoscere gli enti geometrici fondamentali', 'Distinguere retta, semiretta e segmento', 'Contare segmenti e semirette determinati da piu punti']
    },
    {
      id: 'grado6_spazio_segmenti',
      name: 'Operazioni con i segmenti',
      nucleo: 'spazio_e_figure',
      grade: 6,
      description: 'Somma, differenza, multipli e sottomultipli di segmenti.',
      difficulty: 'mid',
      icon: 'straighten',
      keywords: ['segmenti', 'somma', 'differenza', 'multipli', 'sottomultipli'],
      prerequisites: ['grado6_spazio_enti_geometrici'],
      learningObjectives: ['Sommare segmenti', 'Calcolare la differenza tra segmenti', 'Calcolare multipli e sottomultipli di un segmento']
    },
    {
      id: 'grado6_spazio_angoli',
      name: 'Misura degli angoli',
      nucleo: 'spazio_e_figure',
      grade: 6,
      description: 'Sistema sessagesimale, angoli complementari, supplementari ed esplementari.',
      difficulty: 'mid',
      icon: 'square_foot',
      keywords: ['angoli', 'sessagesimale', 'complementari', 'supplementari', 'esplementari'],
      prerequisites: ['grado6_spazio_enti_geometrici'],
      learningObjectives: ['Sommare angoli in gradi', 'Calcolare angoli complementari e supplementari', 'Sommare angoli nel sistema sessagesimale (gradi e minuti)']
    },
    {
      id: 'grado6_spazio_poligoni',
      name: 'Proprieta generali dei poligoni',
      nucleo: 'spazio_e_figure',
      grade: 6,
      description: 'Somma degli angoli interni ed esterni dei poligoni.',
      difficulty: 'mid',
      icon: 'hexagon',
      keywords: ['poligoni', 'angoli interni', 'angoli esterni'],
      prerequisites: ['grado6_spazio_angoli'],
      learningObjectives: ['Calcolare la somma degli angoli interni di un poligono', 'Trovare un angolo interno incognito', 'Calcolare angoli interni ed esterni di poligoni regolari']
    },
    {
      id: 'grado6_spazio_triangoli',
      name: 'Triangoli: criteri e proprieta',
      nucleo: 'spazio_e_figure',
      grade: 6,
      description: 'Classificazione dei triangoli, criteri di congruenza, disuguaglianza triangolare.',
      difficulty: 'high',
      icon: 'change_history',
      keywords: ['triangoli', 'congruenza', 'disuguaglianza triangolare', 'classificazione'],
      prerequisites: ['grado6_spazio_poligoni'],
      learningObjectives: ['Classificare i triangoli in base ai lati', 'Calcolare un angolo incognito di un triangolo', 'Verificare la disuguaglianza triangolare']
    }
  ]
};

export default nucleoSpazioEFigure;
