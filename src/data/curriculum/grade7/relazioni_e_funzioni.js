/**
 * Nucleo: Relazioni e Funzioni - Grado 7
 */
export const nucleoRelazioniEFunzioni = {
  id: 'relazioni_e_funzioni',
  name: 'Relazioni e Funzioni',
  description: 'Proporzionalita diretta e inversa, problema del tre semplice e composto, ripartizione semplice.',
  icon: 'hub',
  color: '#86d2e5',
  grades: [5, 6, 7, 8, 9, 10, 11, 12, 13],
  topics: [
    {
      id: 'grado7_relazioni_proporzionalita_diretta',
      name: 'Proporzionalita diretta',
      nucleo: 'relazioni_e_funzioni',
      grade: 7,
      description: 'La funzione y = kx e la sua applicazione a problemi concreti.',
      difficulty: 'low',
      icon: 'trending_up',
      keywords: ['proporzionalita diretta', 'y = kx', 'costante di proporzionalita'],
      prerequisites: ['grado7_numeri_proporzioni'],
      learningObjectives: ['Calcolare y dato x e la costante k', 'Trovare la costante di proporzionalita', 'Invertire la formula per trovare x']
    },
    {
      id: 'grado7_relazioni_proporzionalita_inversa',
      name: 'Proporzionalita inversa',
      nucleo: 'relazioni_e_funzioni',
      grade: 7,
      description: 'La funzione y = k/x e la sua applicazione a problemi concreti.',
      difficulty: 'mid',
      icon: 'trending_down',
      keywords: ['proporzionalita inversa', 'y = k/x', 'iperbole equilatera'],
      prerequisites: ['grado7_relazioni_proporzionalita_diretta'],
      learningObjectives: ['Calcolare y dato x e la costante k', 'Trovare la costante k = x × y', 'Risolvere problemi di proporzionalita inversa (velocita e tempo)']
    },
    {
      id: 'grado7_relazioni_problemi_tre',
      name: 'Problema del tre e ripartizioni',
      nucleo: 'relazioni_e_funzioni',
      grade: 7,
      description: 'Problemi del tre semplice e composto, ripartizione semplice diretta.',
      difficulty: 'high',
      icon: 'calculate',
      keywords: ['problema del tre', 'ripartizione semplice', 'proporzionalita'],
      prerequisites: ['grado7_relazioni_proporzionalita_inversa'],
      learningObjectives: ['Risolvere un problema del tre semplice diretto', 'Risolvere un problema del tre semplice inverso', 'Ripartire una somma in parti proporzionali']
    }
  ]
};

export default nucleoRelazioniEFunzioni;
