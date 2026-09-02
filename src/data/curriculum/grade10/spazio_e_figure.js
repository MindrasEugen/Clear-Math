/**
 * Nucleo: Spazio e Figure - Grado 10
 */
export const nucleoSpazioEFigure = {
  id: 'spazio_e_figure',
  name: 'Spazio e Figure',
  description: 'Angoli al centro e alla circonferenza, Teorema di Pitagora e Euclide, geometria analitica della retta.',
  icon: 'shapes',
  color: '#F39C12',
  grades: [10],
  topics: [
    {
      id: 'grado10_spazio_circonferenza',
      name: 'Angoli al centro e alla circonferenza',
      nucleo: 'spazio_e_figure',
      grade: 10,
      description: 'Relazione tra angoli al centro e alla circonferenza; poligoni inscritti e angoli in un poligono regolare.',
      difficulty: 'mid',
      icon: 'circle',
      keywords: ['circonferenza', 'angoli', 'angolo al centro', 'angolo alla circonferenza', 'poligoni inscritti', 'arco'],
      prerequisites: ['grado9_spazio_congruenza_triangoli'],
      learningObjectives: ['Applicare la relazione tra angolo al centro e angolo alla circonferenza', 'Calcolare angoli in poligoni regolari inscritti', 'Risolvere problemi su circonferenza e poligoni']
    },
    {
      id: 'grado10_spazio_pitagora_euclide',
      name: 'Pitagora e Euclide',
      nucleo: 'spazio_e_figure',
      grade: 10,
      description: 'Teorema di Pitagora e Teoremi di Euclide nei triangoli rettangoli.',
      difficulty: 'mid',
      icon: 'change_history',
      keywords: ['Pitagora', 'Euclide', 'triangolo rettangolo', 'altezza', 'proiezione', 'cateti', 'ipotenusa'],
      prerequisites: ['grado9_spazio_congruenza_triangoli'],
      learningObjectives: ['Applicare il Teorema di Pitagora', 'Applicare i Teoremi di Euclide (cateto e altezza)', 'Risolvere problemi su triangoli rettangoli']
    },
    {
      id: 'grado10_spazio_retta_analitica',
      name: 'Geometria analitica della retta',
      nucleo: 'spazio_e_figure',
      grade: 10,
      description: 'Distanza tra due punti, punto medio, coefficiente angolare, parallelismo e perpendicolarita tra rette.',
      difficulty: 'mid',
      icon: 'trending_up',
      keywords: ['geometria analitica', 'distanza', 'punto medio', 'coefficiente angolare', 'pendenza', 'retta', 'parallelismo', 'perpendicolarita'],
      prerequisites: ['grado9_numeri_insiemi_numerici'],
      learningObjectives: ['Calcolare la distanza tra due punti', 'Calcolare il punto medio di un segmento', 'Calcolare il coefficiente angolare di una retta', 'Verificare parallelismo e perpendicolarita tra rette']
    }
  ]
};

export default nucleoSpazioEFigure;
