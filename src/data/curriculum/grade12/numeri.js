/**
 * Nucleo: Numeri e Algebra - Grado 12
 */
export const nucleoNumeri = {
  id: 'numeri',
  name: 'Numeri e Algebra',
  description: 'Numeri complessi in forma algebrica e trigonometrica, formula di De Moivre.',
  icon: 'numbers',
  color: '#006778',
  grades: [12],
  topics: [
    {
      id: 'grado12_numeri_complessi_algebrica',
      name: 'Numeri complessi in forma algebrica',
      nucleo: 'numeri',
      grade: 12,
      description: 'Numeri complessi in forma algebrica a + bi: somma, differenza, prodotto, coniugato e modulo.',
      difficulty: 'mid',
      icon: 'scatter_plot',
      keywords: ['numeri complessi', 'forma algebrica', 'coniugato', 'modulo', 'unita immaginaria'],
      prerequisites: ['grado11_relazioni_equazioni_logaritmiche'],
      learningObjectives: ['Sommare e sottrarre numeri complessi in forma algebrica', 'Moltiplicare numeri complessi in forma algebrica', 'Calcolare coniugato e modulo di un numero complesso']
    },
    {
      id: 'grado12_numeri_complessi_trigonometrica',
      name: 'Forma trigonometrica e formula di De Moivre',
      nucleo: 'numeri',
      grade: 12,
      description: 'Numeri complessi in forma trigonometrica r(cosθ + i sinθ) e calcolo di potenze con la formula di De Moivre.',
      difficulty: 'high',
      icon: 'calculate',
      keywords: ['numeri complessi', 'forma trigonometrica', 'De Moivre', 'potenza di un numero complesso'],
      prerequisites: ['grado12_numeri_complessi_algebrica', 'grado11_numeri_valori_notevoli'],
      learningObjectives: ['Applicare la formula di De Moivre per calcolare potenze di numeri complessi in forma trigonometrica']
    }
  ]
};

export default nucleoNumeri;
