/**
 * Nucleo: Numeri (e Algebra) - Grado 9
 */
export const nucleoNumeri = {
  id: 'numeri',
  name: 'Numeri e Algebra',
  description: 'Insiemi e logica, insiemi numerici N/Z/Q, prodotti notevoli, scomposizione di polinomi, frazioni algebriche.',
  icon: 'numbers',
  color: '#006778',
  grades: [9],
  topics: [
    {
      id: 'grado9_numeri_insiemi',
      name: 'Insiemi e logica',
      nucleo: 'numeri',
      grade: 9,
      description: 'Operazioni tra insiemi (unione, intersezione, differenza) e logica delle proposizioni.',
      difficulty: 'low',
      icon: 'join_full',
      keywords: ['insiemi', 'unione', 'intersezione', 'differenza', 'logica', 'proposizioni'],
      prerequisites: ['grado8_dati_variabili'],
      learningObjectives: ['Calcolare unione e intersezione di insiemi', 'Calcolare la differenza tra insiemi', 'Valutare il valore di verita di proposizioni con connettivi logici']
    },
    {
      id: 'grado9_numeri_insiemi_numerici',
      name: 'Insiemi numerici N, Z, Q',
      nucleo: 'numeri',
      grade: 9,
      description: 'Proprieta, ordinamento e densita degli insiemi numerici.',
      difficulty: 'mid',
      icon: 'category',
      keywords: ['N', 'Z', 'Q', 'ordinamento', 'densita'],
      prerequisites: ['grado8_numeri_relativi'],
      learningObjectives: ['Classificare un numero nell\'insieme N, Z o Q', 'Confrontare numeri razionali', 'Applicare la proprieta di densita di Q']
    },
    {
      id: 'grado9_numeri_prodotti_notevoli',
      name: 'Prodotti notevoli',
      nucleo: 'numeri',
      grade: 9,
      description: 'Quadrato di binomio, somma per differenza, cubo di binomio.',
      difficulty: 'mid',
      icon: 'calculate',
      keywords: ['prodotti notevoli', 'quadrato di binomio', 'cubo di binomio', 'somma per differenza'],
      prerequisites: ['grado8_numeri_polinomi'],
      learningObjectives: ['Sviluppare il quadrato di un binomio', 'Applicare la somma per differenza', 'Sviluppare il cubo di un binomio']
    },
    {
      id: 'grado9_numeri_scomposizione',
      name: 'Scomposizione di polinomi',
      nucleo: 'numeri',
      grade: 9,
      description: 'Raccoglimento a fattore comune, trinomio notevole, scomposizioni notevoli (differenza di cubi).',
      difficulty: 'high',
      icon: 'call_split',
      keywords: ['scomposizione', 'raccoglimento', 'trinomio notevole', 'Ruffini'],
      prerequisites: ['grado9_numeri_prodotti_notevoli'],
      learningObjectives: ['Raccogliere a fattore comune', 'Scomporre un trinomio notevole di secondo grado', 'Applicare la scomposizione della differenza di cubi']
    },
    {
      id: 'grado9_numeri_frazioni_algebriche',
      name: 'Frazioni algebriche',
      nucleo: 'numeri',
      grade: 9,
      description: 'Condizioni di esistenza (C.E.) e semplificazione di frazioni algebriche.',
      difficulty: 'high',
      icon: 'percent',
      keywords: ['frazioni algebriche', 'condizioni di esistenza', 'C.E.', 'semplificazione'],
      prerequisites: ['grado9_numeri_scomposizione'],
      learningObjectives: ['Determinare la condizione di esistenza di una frazione algebrica', 'Determinare la C.E. con denominatore fattorizzato', 'Semplificare una frazione algebrica monomia']
    }
  ]
};

export default nucleoNumeri;
