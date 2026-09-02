/**
 * Nucleo: Relazioni e Funzioni - Grado 10
 */
export const nucleoRelazioniEFunzioni = {
  id: 'relazioni_e_funzioni',
  name: 'Relazioni e Funzioni',
  description: 'Equazioni di secondo grado, relazione tra radici e coefficienti, disequazioni di secondo grado, equazioni biquadratiche.',
  icon: 'trending_up',
  color: '#D23369',
  grades: [10],
  topics: [
    {
      id: 'grado10_relazioni_equazioni_secondo_grado',
      name: 'Equazioni di secondo grado',
      nucleo: 'relazioni_e_funzioni',
      grade: 10,
      description: 'Risoluzione di equazioni di secondo grado con formula risolutiva; discriminante e natura delle radici.',
      difficulty: 'mid',
      icon: 'calculate',
      keywords: ['equazioni', 'secondo grado', 'formula risolutiva', 'discriminante', 'radici', 'coefficienti'],
      prerequisites: ['grado9_relazioni_equazioni_classificazione'],
      learningObjectives: ['Risolvere equazioni di secondo grado usando la formula risolutiva', 'Calcolare e interpretare il discriminante', 'Riconoscere il tipo di radici (distinte, coincidenti, non reali)']
    },
    {
      id: 'grado10_relazioni_relazione_radici_coefficienti',
      name: 'Relazione tra radici e coefficienti',
      nucleo: 'relazioni_e_funzioni',
      grade: 10,
      description: 'Calcolo della somma e prodotto delle radici di un\'equazione di secondo grado senza risolverla.',
      difficulty: 'high',
      icon: 'compare_arrows',
      keywords: ['radici', 'coefficienti', 'somma radici', 'prodotto radici', 'Vieta', 'formule'],
      prerequisites: ['grado10_relazioni_equazioni_secondo_grado'],
      learningObjectives: ['Calcolare x1 + x2 usando -b/a', 'Calcolare x1 * x2 usando c/a', 'Applicare le formule di Vieta senza risolvere l\'equazione']
    },
    {
      id: 'grado10_relazioni_disequazioni_secondo_grado',
      name: 'Disequazioni di secondo grado',
      nucleo: 'relazioni_e_funzioni',
      grade: 10,
      description: 'Risoluzione di disequazioni di secondo grado mediante lo studio del segno della parabola.',
      difficulty: 'high',
      icon: 'trending_up',
      keywords: ['disequazioni', 'secondo grado', 'parabola', 'segno', 'radici', 'intervalli'],
      prerequisites: ['grado10_relazioni_equazioni_secondo_grado'],
      learningObjectives: ['Risolvere disequazioni di secondo grado usando lo studio del segno della parabola', 'Determinare l\'insieme delle soluzioni', 'Interpretare graficamente la soluzione']
    },
    {
      id: 'grado10_relazioni_equazioni_biquadratiche',
      name: 'Equazioni biquadratiche',
      nucleo: 'relazioni_e_funzioni',
      grade: 10,
      description: 'Risoluzione di equazioni biquadratiche ax⁴ + bx² + c = 0 mediante sostituzione t = x².',
      difficulty: 'high',
      icon: 'swap_vert',
      keywords: ['equazioni biquadratiche', 'sostituzione', 'quarto grado', 'incognita ausiliaria', 't = x²'],
      prerequisites: ['grado10_relazioni_equazioni_secondo_grado'],
      learningObjectives: ['Riconoscere un\'equazione biquadratica', 'Risolvere usando la sostituzione t = x²', 'Calcolare tutte le radici reali']
    }
  ]
};

export default nucleoRelazioniEFunzioni;
