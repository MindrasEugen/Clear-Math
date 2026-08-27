/**
 * Nucleo: Numeri - Grado 7
 */
export const nucleoNumeri = {
  id: 'numeri',
  name: 'Numeri',
  description: 'Frazioni generatrici di decimali finiti e periodici, radice quadrata e radicali, rapporti e proporzioni.',
  icon: 'numbers',
  color: '#006778',
  grades: [7],
  topics: [
    {
      id: 'grado7_numeri_decimali_frazioni',
      name: 'Frazioni generatrici',
      nucleo: 'numeri',
      grade: 7,
      description: 'Trovare la frazione generatrice di numeri decimali finiti e periodici (semplici e misti).',
      difficulty: 'mid',
      icon: 'pin',
      keywords: ['numeri razionali', 'frazione generatrice', 'decimali periodici', 'periodo', 'antiperiodo'],
      prerequisites: ['grado6_numeri_frazioni'],
      learningObjectives: ['Trovare la frazione generatrice di un decimale finito', 'Trovare la frazione generatrice di un decimale periodico semplice', 'Trovare la frazione generatrice di un decimale periodico misto']
    },
    {
      id: 'grado7_numeri_radici',
      name: 'Radice quadrata e radicali',
      nucleo: 'numeri',
      grade: 7,
      description: 'Calcolare radici quadrate esatte, approssimare radici non esatte, semplificare radicali.',
      difficulty: 'mid',
      icon: 'square_foot',
      keywords: ['radice quadrata', 'radicali', 'approssimazione', 'semplificazione'],
      prerequisites: ['grado6_numeri_potenze'],
      learningObjectives: ['Calcolare radici quadrate esatte', 'Approssimare una radice tra due interi consecutivi', 'Semplificare un radicale portando fuori i fattori']
    },
    {
      id: 'grado7_numeri_proporzioni',
      name: 'Rapporti e proporzioni',
      nucleo: 'numeri',
      grade: 7,
      description: 'Risolvere proporzioni e applicare le proprieta del comporre, permutare, invertire; terzo proporzionale.',
      difficulty: 'high',
      icon: 'balance',
      keywords: ['rapporti', 'proporzioni', 'comporre', 'permutare', 'invertire', 'terzo proporzionale'],
      prerequisites: ['grado6_numeri_frazioni'],
      learningObjectives: ['Risolvere una proporzione con un termine incognito', 'Applicare la proprieta del comporre', 'Calcolare il terzo proporzionale dopo due numeri']
    }
  ]
};

export default nucleoNumeri;
