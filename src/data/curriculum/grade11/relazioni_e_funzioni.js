/**
 * Nucleo: Relazioni e Funzioni - Grado 11
 */
export const nucleoRelazioniEFunzioni = {
  id: 'relazioni_e_funzioni',
  name: 'Relazioni e Funzioni',
  description: 'Concetto di funzione e dominio, equazioni esponenziali ed equazioni logaritmiche elementari.',
  icon: 'trending_up',
  color: '#D23369',
  grades: [11],
  topics: [
    {
      id: 'grado11_relazioni_dominio_funzioni',
      name: 'Dominio di una funzione',
      nucleo: 'relazioni_e_funzioni',
      grade: 11,
      description: 'Concetto di funzione: determinazione del dominio di funzioni razionali fratte e irrazionali semplici.',
      difficulty: 'mid',
      icon: 'trending_up',
      keywords: ['funzione', 'dominio', 'codominio', 'funzione razionale fratta', 'funzione irrazionale'],
      prerequisites: ['grado10_relazioni_equazioni_secondo_grado'],
      learningObjectives: ['Determinare il dominio di una funzione razionale fratta', 'Determinare il dominio di una funzione irrazionale con radice quadrata']
    },
    {
      id: 'grado11_relazioni_equazioni_esponenziali',
      name: 'Equazioni esponenziali',
      nucleo: 'relazioni_e_funzioni',
      grade: 11,
      description: 'Equazioni esponenziali elementari risolte riconducendo i due membri alla stessa base.',
      difficulty: 'mid',
      icon: 'calculate',
      keywords: ['equazioni esponenziali', 'funzione esponenziale', 'stessa base', 'potenze'],
      prerequisites: ['grado11_relazioni_dominio_funzioni'],
      learningObjectives: ['Risolvere equazioni esponenziali riconducendo entrambi i membri alla stessa base', 'Applicare il principio di uguaglianza degli esponenti a basi uguali']
    },
    {
      id: 'grado11_relazioni_equazioni_logaritmiche',
      name: 'Equazioni logaritmiche',
      nucleo: 'relazioni_e_funzioni',
      grade: 11,
      description: 'Definizione di logaritmo ed equazioni logaritmiche elementari del tipo log_a(x) = n.',
      difficulty: 'high',
      icon: 'calculate',
      keywords: ['logaritmo', 'equazioni logaritmiche', 'funzione logaritmica', 'base del logaritmo'],
      prerequisites: ['grado11_relazioni_equazioni_esponenziali'],
      learningObjectives: ['Applicare la definizione di logaritmo per risolvere equazioni logaritmiche elementari', 'Risolvere equazioni logaritmiche con argomento lineare']
    }
  ]
};

export default nucleoRelazioniEFunzioni;
