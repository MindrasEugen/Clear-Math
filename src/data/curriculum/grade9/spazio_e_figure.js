/**
 * Nucleo: Spazio e Figure (Geometria Euclidea) - Grado 9
 */
export const nucleoSpazioEFigure = {
  id: 'spazio_e_figure',
  name: 'Spazio e Figure',
  description: 'Fondamenti di geometria razionale, congruenza dei triangoli, rette parallele, proprieta dei quadrilateri.',
  icon: 'shape_line',
  color: '#6a3a06',
  grades: [9, 10],
  topics: [
    {
      id: 'grado9_spazio_congruenza_triangoli',
      name: 'Congruenza dei triangoli',
      nucleo: 'spazio_e_figure',
      grade: 9,
      description: 'Primo, secondo e terzo criterio di congruenza e loro applicazioni.',
      difficulty: 'low',
      icon: 'change_history',
      keywords: ['congruenza', 'triangoli', 'criteri'],
      prerequisites: ['grado6_spazio_triangoli'],
      learningObjectives: ['Riconoscere quale criterio di congruenza si applica', 'Applicare la congruenza per trovare elementi corrispondenti', 'Applicare le proprieta del triangolo isoscele']
    },
    {
      id: 'grado9_spazio_rette_parallele',
      name: 'Rette parallele e trasversale',
      nucleo: 'spazio_e_figure',
      grade: 9,
      description: 'Angoli formati da rette parallele tagliate da una trasversale, teorema dell\'angolo esterno.',
      difficulty: 'mid',
      icon: 'square_foot',
      keywords: ['rette parallele', 'trasversale', 'angoli corrispondenti', 'angoli alterni', 'angolo esterno'],
      prerequisites: ['grado9_spazio_congruenza_triangoli'],
      learningObjectives: ['Calcolare angoli corrispondenti e alterni interni', 'Calcolare angoli coniugati interni', 'Applicare il teorema dell\'angolo esterno di un triangolo']
    },
    {
      id: 'grado9_spazio_quadrilateri',
      name: 'Quadrilateri',
      nucleo: 'spazio_e_figure',
      grade: 9,
      description: 'Proprieta di parallelogrammi, rettangoli, rombi, quadrati e trapezi.',
      difficulty: 'mid',
      icon: 'crop_square',
      keywords: ['quadrilateri', 'parallelogramma', 'rettangolo', 'rombo', 'quadrato', 'trapezio'],
      prerequisites: ['grado9_spazio_rette_parallele'],
      learningObjectives: ['Applicare le proprieta degli angoli di un parallelogramma', 'Applicare le proprieta delle diagonali', 'Classificare un quadrilatero dalle sue proprieta']
    },
    {
      id: 'grado9_spazio_fondamenti_geometria',
      name: 'Fondamenti di geometria razionale',
      nucleo: 'spazio_e_figure',
      grade: 9,
      description: 'Assiomi, teoremi, definizioni e il V postulato di Euclide.',
      difficulty: 'high',
      icon: 'gavel',
      keywords: ['assiomi', 'teoremi', 'postulati', 'Euclide', 'diagonali poligono'],
      prerequisites: ['grado9_spazio_quadrilateri'],
      learningObjectives: ['Distinguere assiomi, teoremi, ipotesi e tesi', 'Comprendere il V postulato di Euclide', 'Calcolare il numero di diagonali di un poligono']
    }
  ]
};

export default nucleoSpazioEFigure;
