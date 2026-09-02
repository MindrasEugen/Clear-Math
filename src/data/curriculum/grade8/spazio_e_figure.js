/**
 * Nucleo: Spazio e Figure - Grado 8
 */
export const nucleoSpazioEFigure = {
  id: 'spazio_e_figure',
  name: 'Spazio e Figure',
  description: 'Circonferenza e cerchio, archi e settori circolari, solidi di rotazione e poliedri.',
  icon: 'shape_line',
  color: '#6a3a06',
  grades: [5, 6, 7, 8],
  topics: [
    {
      id: 'grado8_spazio_circonferenza_cerchio',
      name: 'Circonferenza e cerchio',
      nucleo: 'spazio_e_figure',
      grade: 8,
      description: 'Lunghezza della circonferenza e area del cerchio.',
      difficulty: 'low',
      icon: 'circle',
      keywords: ['circonferenza', 'cerchio', 'raggio', 'pi greco'],
      prerequisites: ['grado5_spazio_cerchio'],
      learningObjectives: ['Calcolare la lunghezza di una circonferenza', 'Calcolare l\'area di un cerchio', 'Calcolare il raggio nota la circonferenza']
    },
    {
      id: 'grado8_spazio_archi_settori',
      name: 'Archi, settori e posizioni retta-circonferenza',
      nucleo: 'spazio_e_figure',
      grade: 8,
      description: 'Lunghezza di un arco, area di un settore circolare, posizioni reciproche tra retta e circonferenza.',
      difficulty: 'mid',
      icon: 'pie_chart',
      keywords: ['archi', 'settori circolari', 'retta secante', 'retta tangente'],
      prerequisites: ['grado8_spazio_circonferenza_cerchio'],
      learningObjectives: ['Riconoscere le posizioni reciproche tra retta e circonferenza', 'Calcolare la lunghezza di un arco', 'Calcolare l\'area di un settore circolare']
    },
    {
      id: 'grado8_spazio_solidi_rotazione',
      name: 'Solidi di rotazione',
      nucleo: 'spazio_e_figure',
      grade: 8,
      description: 'Volume di cilindro, cono e sfera.',
      difficulty: 'mid',
      icon: '3d_rotation',
      keywords: ['cilindro', 'cono', 'sfera', 'volume', 'solidi di rotazione'],
      prerequisites: ['grado8_spazio_circonferenza_cerchio'],
      learningObjectives: ['Calcolare il volume di un cilindro', 'Calcolare il volume di un cono', 'Calcolare il volume di una sfera']
    },
    {
      id: 'grado8_spazio_poliedri_volume',
      name: 'Poliedri, volume e peso specifico',
      nucleo: 'spazio_e_figure',
      grade: 8,
      description: 'Volume di prismi, parallelepipedi, cubi e piramidi; relazione tra peso specifico, massa e volume.',
      difficulty: 'high',
      icon: 'deployed_code',
      keywords: ['poliedri', 'volume', 'peso specifico', 'massa', 'piramide'],
      prerequisites: ['grado8_spazio_solidi_rotazione'],
      learningObjectives: ['Calcolare il volume di cubi e parallelepipedi', 'Calcolare il volume di una piramide', 'Calcolare la massa dato il volume e il peso specifico']
    }
  ]
};

export default nucleoSpazioEFigure;
