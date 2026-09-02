/**
 * Nucleo: Numeri - Grado 6
 */
export const nucleoNumeri = {
  id: 'numeri',
  name: 'Numeri',
  description: 'Insiemi numerici N e Q+, espressioni con parentesi, numeri primi, MCD e mcm, frazioni, potenze.',
  icon: 'numbers',
  color: '#006778',
  grades: [6],
  topics: [
    {
      id: 'grado6_numeri_insiemi_numerici',
      name: 'Insiemi numerici N e Q+',
      nucleo: 'numeri',
      grade: 6,
      description: 'Riconoscere e classificare numeri naturali e frazioni positive.',
      difficulty: 'low',
      icon: 'category',
      keywords: ['insiemi numerici', 'naturali', 'N', 'Q+', 'frazioni'],
      prerequisites: ['grado5_numeri_numerazione_milione'],
      learningObjectives: ['Riconoscere numeri naturali', 'Riconoscere frazioni positive', 'Classificare numeri negli insiemi N e Q+']
    },
    {
      id: 'grado6_numeri_espressioni',
      name: 'Espressioni con le quattro operazioni',
      nucleo: 'numeri',
      grade: 6,
      description: 'Calcolare espressioni aritmetiche con parentesi tonde e quadre, rispettando le precedenze.',
      difficulty: 'mid',
      icon: 'functions',
      keywords: ['espressioni', 'parentesi', 'precedenze', 'operazioni'],
      prerequisites: ['grado6_numeri_insiemi_numerici'],
      learningObjectives: ['Applicare l\'ordine delle operazioni', 'Risolvere espressioni con parentesi tonde', 'Risolvere espressioni con parentesi quadre']
    },
    {
      id: 'grado6_numeri_teoria_numeri',
      name: 'Numeri primi, M.C.D. e m.c.m.',
      nucleo: 'numeri',
      grade: 6,
      description: 'Divisibilita, numeri primi, scomposizione in fattori primi, massimo comun divisore e minimo comune multiplo.',
      difficulty: 'high',
      icon: 'call_split',
      keywords: ['numeri primi', 'fattori primi', 'MCD', 'mcm', 'divisibilita'],
      prerequisites: ['grado6_numeri_insiemi_numerici'],
      learningObjectives: ['Riconoscere numeri primi', 'Scomporre in fattori primi', 'Calcolare M.C.D. e m.c.m.']
    },
    {
      id: 'grado6_numeri_frazioni',
      name: 'Operazioni con le frazioni',
      nucleo: 'numeri',
      grade: 6,
      description: 'Addizione, sottrazione, moltiplicazione e divisione di frazioni, anche con denominatori diversi.',
      difficulty: 'mid',
      icon: 'percent',
      keywords: ['frazioni', 'addizione', 'sottrazione', 'moltiplicazione', 'divisione'],
      prerequisites: ['grado6_numeri_teoria_numeri'],
      learningObjectives: ['Sommare e sottrarre frazioni', 'Moltiplicare frazioni', 'Sommare frazioni con denominatori diversi usando il mcm']
    },
    {
      id: 'grado6_numeri_potenze',
      name: 'Proprieta delle potenze',
      nucleo: 'numeri',
      grade: 6,
      description: 'Proprieta delle potenze con base ed esponente naturale.',
      difficulty: 'high',
      icon: 'superscript',
      keywords: ['potenze', 'proprieta delle potenze', 'esponente'],
      prerequisites: ['grado6_numeri_espressioni'],
      learningObjectives: ['Calcolare potenze', 'Applicare il prodotto e il quoziente di potenze con la stessa base', 'Applicare la potenza di potenza']
    }
  ]
};

export default nucleoNumeri;
