/**
 * Nucleo: Spazio e Figure - Grado 12
 */
export const nucleoSpazioEFigure = {
  id: 'spazio_e_figure',
  name: 'Spazio e Figure',
  description: 'Trigonometria applicata ai triangoli (teoremi dei seni e del coseno), rette nello spazio, solidi di rotazione.',
  icon: 'shapes',
  color: '#F39C12',
  grades: [12],
  topics: [
    {
      id: 'grado12_spazio_triangoli_rettangoli',
      name: 'Risoluzione dei triangoli rettangoli',
      nucleo: 'spazio_e_figure',
      grade: 12,
      description: 'Calcolo dei cateti di un triangolo rettangolo a partire da ipotenusa e angolo acuto, usando seno e coseno.',
      difficulty: 'mid',
      icon: 'change_history',
      keywords: ['triangolo rettangolo', 'cateto', 'ipotenusa', 'seno', 'coseno', 'trigonometria'],
      prerequisites: ['grado11_numeri_valori_notevoli', 'grado10_spazio_pitagora_euclide'],
      learningObjectives: ['Calcolare il cateto opposto a un angolo acuto noto ipotenusa e angolo', 'Calcolare il cateto adiacente a un angolo acuto noto ipotenusa e angolo']
    },
    {
      id: 'grado12_spazio_teorema_seni_coseno',
      name: 'Teorema dei seni e del coseno',
      nucleo: 'spazio_e_figure',
      grade: 12,
      description: 'Teorema dei seni (relazione tra lati, angoli e circonferenza circoscritta) e Teorema del coseno (Carnot) per triangoli qualsiasi.',
      difficulty: 'high',
      icon: 'functions',
      keywords: ['teorema dei seni', 'teorema del coseno', 'Carnot', 'triangolo qualsiasi', 'circonferenza circoscritta'],
      prerequisites: ['grado12_spazio_triangoli_rettangoli'],
      learningObjectives: ['Applicare il teorema dei seni per calcolare il diametro della circonferenza circoscritta', 'Applicare il teorema del coseno per calcolare un lato di un triangolo qualsiasi']
    },
    {
      id: 'grado12_spazio_rette_piani_spazio',
      name: 'Rette nello spazio',
      nucleo: 'spazio_e_figure',
      grade: 12,
      description: 'Parallelismo e perpendicolarita tra rette nello spazio tramite i vettori direttori.',
      difficulty: 'high',
      icon: 'linear_scale',
      keywords: ['rette nello spazio', 'vettori direttori', 'parallelismo', 'perpendicolarita', 'prodotto scalare'],
      prerequisites: ['grado11_spazio_iperbole'],
      learningObjectives: ['Stabilire se due rette nello spazio sono parallele confrontando i vettori direttori', 'Stabilire se due rette nello spazio sono perpendicolari usando il prodotto scalare']
    },
    {
      id: 'grado12_spazio_solidi_rotazione',
      name: 'Solidi di rotazione',
      nucleo: 'spazio_e_figure',
      grade: 12,
      description: 'Superfici e volumi dei solidi di rotazione: cilindro, cono, sfera.',
      difficulty: 'mid',
      icon: '3d_rotation',
      keywords: ['cilindro', 'cono', 'sfera', 'solidi di rotazione', 'volume', 'superficie'],
      prerequisites: ['grado10_spazio_pitagora_euclide'],
      learningObjectives: ['Calcolare volume e superficie totale di un cilindro', 'Calcolare la superficie laterale di un cono', 'Calcolare volume e superficie di una sfera']
    }
  ]
};

export default nucleoSpazioEFigure;
