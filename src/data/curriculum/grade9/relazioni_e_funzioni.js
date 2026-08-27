/**
 * Nucleo: Relazioni e Funzioni (Equazioni e Disequazioni) - Grado 9
 */
export const nucleoRelazioniEFunzioni = {
  id: 'relazioni_e_funzioni',
  name: 'Relazioni e Funzioni',
  description: 'Equazioni fratte e classificazione (determinata/indeterminata/impossibile), disequazioni e sistemi di disequazioni di primo grado.',
  icon: 'hub',
  color: '#86d2e5',
  grades: [5, 6, 7, 8, 9, 10, 11, 12, 13],
  topics: [
    {
      id: 'grado9_relazioni_equazioni_fratte',
      name: 'Equazioni fratte',
      nucleo: 'relazioni_e_funzioni',
      grade: 9,
      description: 'Equazioni di primo grado con l\'incognita al denominatore, condizioni di esistenza.',
      difficulty: 'mid',
      icon: 'percent',
      keywords: ['equazioni fratte', 'C.E.', 'condizioni di esistenza'],
      prerequisites: ['grado9_numeri_frazioni_algebriche'],
      learningObjectives: ['Risolvere un\'equazione fratta semplice', 'Risolvere un\'equazione fratta con incognita al numeratore e denominatore', 'Riconoscere un\'equazione fratta impossibile per la C.E.']
    },
    {
      id: 'grado9_relazioni_equazioni_classificazione',
      name: 'Equazioni determinate, indeterminate, impossibili',
      nucleo: 'relazioni_e_funzioni',
      grade: 9,
      description: 'Risolvere e classificare equazioni di primo grado intere.',
      difficulty: 'mid',
      icon: 'rule',
      keywords: ['equazioni', 'determinata', 'indeterminata', 'impossibile'],
      prerequisites: ['grado8_relazioni_equazioni_principi'],
      learningObjectives: ['Risolvere un\'equazione di primo grado intera', 'Classificare un\'equazione come determinata, indeterminata o impossibile', 'Semplificare un\'equazione prima di classificarla']
    },
    {
      id: 'grado9_relazioni_disequazioni',
      name: 'Disequazioni di primo grado',
      nucleo: 'relazioni_e_funzioni',
      grade: 9,
      description: 'Risolvere disequazioni di primo grado, con attenzione all\'inversione del verso.',
      difficulty: 'mid',
      icon: 'compare_arrows',
      keywords: ['disequazioni', 'verso della disequazione'],
      prerequisites: ['grado9_relazioni_equazioni_classificazione'],
      learningObjectives: ['Risolvere una disequazione con coefficiente positivo', 'Risolvere una disequazione con coefficiente negativo', 'Risolvere una disequazione con termini su entrambi i membri']
    },
    {
      id: 'grado9_relazioni_sistemi_disequazioni',
      name: 'Sistemi di disequazioni',
      nucleo: 'relazioni_e_funzioni',
      grade: 9,
      description: 'Risolvere sistemi di disequazioni di primo grado intersecando le soluzioni.',
      difficulty: 'high',
      icon: 'join_inner',
      keywords: ['sistemi di disequazioni', 'intersezione', 'insieme soluzione'],
      prerequisites: ['grado9_relazioni_disequazioni'],
      learningObjectives: ['Intersecare le soluzioni di due disequazioni', 'Riconoscere un sistema senza soluzioni', 'Risolvere un sistema risolvendo prima le singole disequazioni']
    }
  ]
};

export default nucleoRelazioniEFunzioni;
