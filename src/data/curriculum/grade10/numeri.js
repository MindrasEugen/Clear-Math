/**
 * Nucleo: Numeri e Algebra - Grado 10
 */
export const nucleoNumeri = {
  id: 'numeri',
  name: 'Numeri e Algebra',
  description: 'Sistemi di equazioni lineari, radicali aritmetici, semplificazione e operazioni.',
  icon: 'numbers',
  color: '#006778',
  grades: [10],
  topics: [
    {
      id: 'grado10_numeri_sistemi_equazioni',
      name: 'Sistemi di equazioni lineari',
      nucleo: 'numeri',
      grade: 10,
      description: 'Sistemi di due equazioni lineari in due incognite: metodi di risoluzione (sostituzione, confronto, riduzione).',
      difficulty: 'mid',
      icon: 'linear_scale',
      keywords: ['sistemi', 'equazioni lineari', 'sostituzione', 'confronto', 'riduzione', 'incognite'],
      prerequisites: ['grado9_relazioni_equazioni_classificazione'],
      learningObjectives: ['Risolvere sistemi di due equazioni lineari in due incognite', 'Scegliere il metodo piu efficiente', 'Interpretare la soluzione nel piano cartesiano']
    },
    {
      id: 'grado10_numeri_radicali',
      name: 'Radicali aritmetici',
      nucleo: 'numeri',
      grade: 10,
      description: 'Radicali aritmetici: semplificazione, operazioni (moltiplicazione/divisione), razionalizzazione del denominatore.',
      difficulty: 'mid',
      icon: 'calculate',
      keywords: ['radicali', 'semplificazione', 'razionalizzazione', 'radicando', 'moltiplicazione radicali', 'divisione radicali'],
      prerequisites: ['grado9_numeri_insiemi_numerici'],
      learningObjectives: ['Semplificare un radicale estratto da un radicando con fattori quadrati perfetti', 'Moltiplicare e dividere radicali', 'Razionalizzare il denominatore di una frazione con radicale']
    }
  ]
};

export default nucleoNumeri;
