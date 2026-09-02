/**
 * Nucleo: Dati e Previsioni - Grado 12
 */
export const nucleoDatiEPrevisioni = {
  id: 'dati_e_previsioni',
  name: 'Dati e Previsioni',
  description: 'Calcolo combinatorio (disposizioni, permutazioni, combinazioni, binomio di Newton) e probabilita condizionata con il Teorema di Bayes.',
  icon: 'percent',
  color: '#27AE60',
  grades: [12],
  topics: [
    {
      id: 'grado12_dati_calcolo_combinatorio',
      name: 'Calcolo combinatorio',
      nucleo: 'dati_e_previsioni',
      grade: 12,
      description: 'Fattoriale, permutazioni semplici, disposizioni semplici e con ripetizione.',
      difficulty: 'mid',
      icon: 'category',
      keywords: ['calcolo combinatorio', 'fattoriale', 'permutazioni', 'disposizioni', 'disposizioni con ripetizione'],
      prerequisites: ['grado11_dati_probabilita_composta'],
      learningObjectives: ['Calcolare il fattoriale di un numero', 'Calcolare il numero di permutazioni di n oggetti', 'Calcolare disposizioni semplici e con ripetizione']
    },
    {
      id: 'grado12_dati_combinazioni_binomio',
      name: 'Combinazioni e binomio di Newton',
      nucleo: 'dati_e_previsioni',
      grade: 12,
      description: 'Combinazioni semplici, coefficiente binomiale e sviluppo del binomio di Newton.',
      difficulty: 'high',
      icon: 'grid_4x4',
      keywords: ['combinazioni', 'coefficiente binomiale', 'binomio di Newton'],
      prerequisites: ['grado12_dati_calcolo_combinatorio'],
      learningObjectives: ['Calcolare il numero di combinazioni semplici di n oggetti a k a k', 'Calcolare un coefficiente binomiale', 'Calcolare un termine dello sviluppo del binomio di Newton']
    },
    {
      id: 'grado12_dati_probabilita_condizionata',
      name: 'Probabilita condizionata e Teorema di Bayes',
      nucleo: 'dati_e_previsioni',
      grade: 12,
      description: 'Probabilita condizionata P(A|B) e sua applicazione nel Teorema di Bayes.',
      difficulty: 'high',
      icon: 'percent',
      keywords: ['probabilita condizionata', 'Teorema di Bayes', 'evento condizionato'],
      prerequisites: ['grado11_dati_probabilita_composta'],
      learningObjectives: ['Calcolare la probabilita condizionata P(A|B)', 'Applicare il Teorema di Bayes in un problema con due urne']
    }
  ]
};

export default nucleoDatiEPrevisioni;
