/**
 * Nucleo: Spazio e Figure - Grado 11
 */
export const nucleoSpazioEFigure = {
  id: 'spazio_e_figure',
  name: 'Spazio e Figure',
  description: 'Geometria analitica delle coniche: parabola, circonferenza, ellisse, iperbole.',
  icon: 'shapes',
  color: '#F39C12',
  grades: [11],
  topics: [
    {
      id: 'grado11_spazio_parabola',
      name: 'La parabola',
      nucleo: 'spazio_e_figure',
      grade: 11,
      description: 'Equazione canonica della parabola y = ax² + bx + c: vertice e asse di simmetria.',
      difficulty: 'mid',
      icon: 'trending_up',
      keywords: ['parabola', 'vertice', 'asse di simmetria', 'coniche', 'geometria analitica'],
      prerequisites: ['grado10_spazio_retta_analitica', 'grado10_relazioni_equazioni_secondo_grado'],
      learningObjectives: ['Determinare le coordinate del vertice di una parabola dalla sua equazione', 'Determinare l\'asse di simmetria', 'Riconoscere la concavita dal segno del coefficiente a']
    },
    {
      id: 'grado11_spazio_circonferenza_analitica',
      name: 'La circonferenza',
      nucleo: 'spazio_e_figure',
      grade: 11,
      description: 'Equazione della circonferenza x² + y² + ax + by + c = 0: centro e raggio.',
      difficulty: 'mid',
      icon: 'circle',
      keywords: ['circonferenza', 'centro', 'raggio', 'coniche', 'geometria analitica'],
      prerequisites: ['grado10_spazio_retta_analitica'],
      learningObjectives: ['Ricavare centro e raggio di una circonferenza dalla sua equazione', 'Scrivere l\'equazione di una circonferenza dati centro e raggio']
    },
    {
      id: 'grado11_spazio_ellisse',
      name: 'L\'ellisse',
      nucleo: 'spazio_e_figure',
      grade: 11,
      description: 'Equazione canonica dell\'ellisse x²/a² + y²/b² = 1: fuochi ed eccentricita.',
      difficulty: 'high',
      icon: 'donut_small',
      keywords: ['ellisse', 'fuochi', 'eccentricita', 'coniche', 'geometria analitica'],
      prerequisites: ['grado11_spazio_circonferenza_analitica'],
      learningObjectives: ['Determinare le coordinate dei fuochi di un\'ellisse dalla sua equazione canonica', 'Calcolare l\'eccentricita di un\'ellisse']
    },
    {
      id: 'grado11_spazio_iperbole',
      name: 'L\'iperbole',
      nucleo: 'spazio_e_figure',
      grade: 11,
      description: 'Equazione canonica dell\'iperbole x²/a² - y²/b² = 1: asintoti.',
      difficulty: 'high',
      icon: 'call_split',
      keywords: ['iperbole', 'asintoti', 'coniche', 'geometria analitica'],
      prerequisites: ['grado11_spazio_ellisse'],
      learningObjectives: ['Determinare le equazioni degli asintoti di un\'iperbole dalla sua equazione canonica']
    }
  ]
};

export default nucleoSpazioEFigure;
