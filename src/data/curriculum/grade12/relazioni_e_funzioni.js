/**
 * Nucleo: Relazioni e Funzioni - Grado 12
 */
export const nucleoRelazioniEFunzioni = {
  id: 'relazioni_e_funzioni',
  name: 'Relazioni e Funzioni',
  description: 'Formule goniometriche di addizione, sottrazione e duplicazione; equazioni e disequazioni goniometriche elementari.',
  icon: 'trending_up',
  color: '#D23369',
  grades: [12],
  topics: [
    {
      id: 'grado12_relazioni_formule_goniometriche',
      name: 'Formule goniometriche',
      nucleo: 'relazioni_e_funzioni',
      grade: 12,
      description: 'Formule di duplicazione, addizione e sottrazione per seno e coseno.',
      difficulty: 'mid',
      icon: 'trending_up',
      keywords: ['formule goniometriche', 'duplicazione', 'addizione', 'sottrazione', 'seno', 'coseno'],
      prerequisites: ['grado11_numeri_valori_notevoli'],
      learningObjectives: ['Applicare le formule di duplicazione per calcolare sin(2α) e cos(2α)', 'Applicare le formule di addizione e sottrazione per calcolare sin/cos di angoli somma o differenza']
    },
    {
      id: 'grado12_relazioni_equazioni_goniometriche',
      name: 'Equazioni goniometriche elementari',
      nucleo: 'relazioni_e_funzioni',
      grade: 12,
      description: 'Risoluzione di equazioni goniometriche elementari sin(x) = v, cos(x) = v, tan(x) = v nell\'intervallo [0°, 360°).',
      difficulty: 'high',
      icon: 'calculate',
      keywords: ['equazioni goniometriche', 'seno', 'coseno', 'tangente', 'angoli associati'],
      prerequisites: ['grado12_relazioni_formule_goniometriche'],
      learningObjectives: ['Risolvere equazioni goniometriche elementari usando gli angoli associati', 'Determinare tutte le soluzioni nell\'intervallo [0°, 360°)']
    },
    {
      id: 'grado12_relazioni_disequazioni_goniometriche',
      name: 'Disequazioni goniometriche elementari',
      nucleo: 'relazioni_e_funzioni',
      grade: 12,
      description: 'Risoluzione grafica di disequazioni goniometriche elementari con seno e coseno nell\'intervallo [0°, 360°).',
      difficulty: 'high',
      icon: 'call_split',
      keywords: ['disequazioni goniometriche', 'seno', 'coseno', 'circonferenza goniometrica'],
      prerequisites: ['grado12_relazioni_equazioni_goniometriche'],
      learningObjectives: ['Risolvere disequazioni goniometriche elementari con seno e coseno', 'Rappresentare la soluzione come intervallo o unione di intervalli in [0°, 360°)']
    }
  ]
};

export default nucleoRelazioniEFunzioni;
