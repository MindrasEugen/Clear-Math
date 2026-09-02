/**
 * Nucleo: Numeri - Grado 8
 */
export const nucleoNumeri = {
  id: 'numeri',
  name: 'Numeri',
  description: 'Numeri relativi (Z e Q), potenze con esponente intero relativo, calcolo letterale (monomi e polinomi, prodotti notevoli).',
  icon: 'numbers',
  color: '#006778',
  grades: [8],
  topics: [
    {
      id: 'grado8_numeri_relativi',
      name: 'Numeri relativi',
      nucleo: 'numeri',
      grade: 8,
      description: 'Operazioni (addizione, sottrazione, moltiplicazione, divisione) con numeri relativi in Z e Q.',
      difficulty: 'low',
      icon: 'exposure',
      keywords: ['numeri relativi', 'interi', 'razionali', 'operazioni'],
      prerequisites: ['grado5_numeri_relativi'],
      learningObjectives: ['Sommare e sottrarre numeri relativi', 'Moltiplicare e dividere numeri relativi', 'Calcolare espressioni con numeri relativi']
    },
    {
      id: 'grado8_numeri_potenze_relative',
      name: 'Potenze con esponente relativo',
      nucleo: 'numeri',
      grade: 8,
      description: 'Potenze con esponente intero relativo (positivo, nullo, negativo).',
      difficulty: 'mid',
      icon: 'superscript',
      keywords: ['potenze', 'esponente relativo', 'esponente negativo', 'esponente zero'],
      prerequisites: ['grado8_numeri_relativi'],
      learningObjectives: ['Calcolare potenze con base negativa', 'Calcolare potenze con esponente zero e negativo', 'Applicare le proprieta delle potenze con esponenti relativi']
    },
    {
      id: 'grado8_numeri_monomi',
      name: 'Monomi',
      nucleo: 'numeri',
      grade: 8,
      description: 'Grado di un monomio, somma, prodotto, potenza e quoziente di monomi.',
      difficulty: 'mid',
      icon: 'functions',
      keywords: ['monomi', 'grado', 'prodotto', 'quoziente', 'potenza'],
      prerequisites: ['grado8_numeri_potenze_relative'],
      learningObjectives: ['Calcolare il grado di un monomio', 'Moltiplicare due monomi', 'Dividere ed elevare a potenza un monomio']
    },
    {
      id: 'grado8_numeri_polinomi',
      name: 'Polinomi e prodotti notevoli',
      nucleo: 'numeri',
      grade: 8,
      description: 'Somma di polinomi, prodotto di un polinomio per un monomio, prodotti notevoli (quadrato di binomio, differenza di quadrati).',
      difficulty: 'high',
      icon: 'calculate',
      keywords: ['polinomi', 'prodotti notevoli', 'quadrato di binomio', 'differenza di quadrati'],
      prerequisites: ['grado8_numeri_monomi'],
      learningObjectives: ['Sommare due polinomi', 'Moltiplicare un polinomio per un monomio', 'Sviluppare i prodotti notevoli']
    }
  ]
};

export default nucleoNumeri;
