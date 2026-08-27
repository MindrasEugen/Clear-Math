/**
 * Nucleo: Spazio e Figure - Grado 7
 */
export const nucleoSpazioEFigure = {
  id: 'spazio_e_figure',
  name: 'Spazio e Figure',
  description: 'Equiestensione e aree, Teorema di Pitagora, similitudine e teoremi di Euclide.',
  icon: 'shape_line',
  color: '#6a3a06',
  grades: [5, 6, 7, 8],
  topics: [
    {
      id: 'grado7_spazio_equiestensione',
      name: 'Equiestensione e aree',
      nucleo: 'spazio_e_figure',
      grade: 7,
      description: 'Superfici piane, equivalenza tra figure, formule per l\'area di tutti i poligoni.',
      difficulty: 'mid',
      icon: 'square_foot',
      keywords: ['equiestensione', 'aree', 'poligoni', 'equivalenza'],
      prerequisites: ['grado6_spazio_poligoni'],
      learningObjectives: ['Calcolare l\'area di triangoli e parallelogrammi', 'Riconoscere figure equivalenti', 'Calcolare l\'area di trapezi e rombi']
    },
    {
      id: 'grado7_spazio_pitagora',
      name: 'Teorema di Pitagora',
      nucleo: 'spazio_e_figure',
      grade: 7,
      description: 'Applicare il Teorema di Pitagora a triangoli rettangoli e ad altre figure piane.',
      difficulty: 'mid',
      icon: 'change_history',
      keywords: ['Pitagora', 'ipotenusa', 'cateti', 'triangolo rettangolo'],
      prerequisites: ['grado7_numeri_radici'],
      learningObjectives: ['Calcolare l\'ipotenusa dati i cateti', 'Calcolare un cateto dati ipotenusa e altro cateto', 'Applicare il teorema a rettangoli e altre figure']
    },
    {
      id: 'grado7_spazio_similitudine',
      name: 'Similitudine',
      nucleo: 'spazio_e_figure',
      grade: 7,
      description: 'Teorema di Talete, teoremi di Euclide, poligoni simili.',
      difficulty: 'high',
      icon: 'compare_arrows',
      keywords: ['similitudine', 'Talete', 'Euclide', 'poligoni simili', 'rapporto di similitudine'],
      prerequisites: ['grado7_numeri_proporzioni', 'grado7_spazio_pitagora'],
      learningObjectives: ['Calcolare lati corrispondenti in poligoni simili', 'Applicare il teorema di Talete', 'Applicare il primo teorema di Euclide']
    }
  ]
};

export default nucleoSpazioEFigure;
