/**
 * Nucleo: Relazioni e Funzioni - Grado 13
 *
 * Il programma ministeriale del quinto anno delle superiori e quasi interamente
 * dedicato all'Analisi Matematica (limiti, derivate, integrali, equazioni
 * differenziali), che la mappatura del progetto colloca interamente nel nucleo
 * Relazioni e Funzioni: per il Grado 13 non esistono topic negli altri 3 nuclei.
 */
export const nucleoRelazioniEFunzioni = {
  id: 'relazioni_e_funzioni',
  name: 'Relazioni e Funzioni',
  description: 'Limiti e continuita, calcolo differenziale, calcolo integrale, equazioni differenziali.',
  icon: 'trending_up',
  color: '#D23369',
  grades: [13],
  topics: [
    {
      id: 'grado13_relazioni_limiti_algebra',
      name: 'Calcolo dei limiti',
      nucleo: 'relazioni_e_funzioni',
      grade: 13,
      description: 'Limiti per sostituzione diretta, forme indeterminate 0/0 risolte per fattorizzazione, forme ∞/∞ di funzioni razionali.',
      difficulty: 'mid',
      icon: 'calculate',
      keywords: ['limiti', 'forme indeterminate', '0/0', 'infinito su infinito', 'fattorizzazione', 'funzioni razionali'],
      prerequisites: ['grado11_relazioni_dominio_funzioni'],
      learningObjectives: ['Calcolare limiti per sostituzione diretta', 'Risolvere forme indeterminate 0/0 tramite fattorizzazione', 'Calcolare limiti all\'infinito di funzioni razionali confrontando i gradi']
    },
    {
      id: 'grado13_relazioni_limiti_notevoli',
      name: 'Limiti notevoli',
      nucleo: 'relazioni_e_funzioni',
      grade: 13,
      description: 'Limite notevole di sin(x)/x, delle sue generalizzazioni, e del numero di Nepero (1+1/x)^x = e.',
      difficulty: 'high',
      icon: 'calculate',
      keywords: ['limiti notevoli', 'seno x su x', 'numero di Nepero', 'e', 'coseno'],
      prerequisites: ['grado13_relazioni_limiti_algebra'],
      learningObjectives: ['Applicare il limite notevole sin(x)/x = 1 e le sue generalizzazioni', 'Applicare il limite notevole (1-cos x)/x²', 'Applicare il limite notevole che definisce il numero e']
    },
    {
      id: 'grado13_relazioni_continuita_asintoti',
      name: 'Continuita e asintoti',
      nucleo: 'relazioni_e_funzioni',
      grade: 13,
      description: 'Asintoti verticali, orizzontali e obliqui di funzioni razionali, dedotti dallo studio dei limiti.',
      difficulty: 'high',
      icon: 'trending_up',
      keywords: ['asintoti', 'asintoto verticale', 'asintoto orizzontale', 'asintoto obliquo', 'continuita'],
      prerequisites: ['grado13_relazioni_limiti_algebra'],
      learningObjectives: ['Determinare gli asintoti verticali di una funzione razionale', 'Determinare l\'asintoto orizzontale confrontando i gradi di numeratore e denominatore', 'Determinare l\'asintoto obliquo tramite la divisione polinomiale']
    },
    {
      id: 'grado13_relazioni_derivate_fondamentali',
      name: 'Derivate fondamentali',
      nucleo: 'relazioni_e_funzioni',
      grade: 13,
      description: 'Derivata di un polinomio, regola del prodotto, regola della catena per funzioni composte.',
      difficulty: 'mid',
      icon: 'calculate',
      keywords: ['derivate', 'regola del prodotto', 'regola della catena', 'funzione composta', 'rapporto incrementale'],
      prerequisites: ['grado13_relazioni_limiti_algebra'],
      learningObjectives: ['Calcolare la derivata di un polinomio', 'Applicare la regola di derivazione del prodotto', 'Applicare la regola della catena per una funzione composta (ax+b)^n']
    },
    {
      id: 'grado13_relazioni_studio_funzione',
      name: 'Segno della derivata prima',
      nucleo: 'relazioni_e_funzioni',
      grade: 13,
      description: 'Punti stazionari, massimi e minimi relativi determinati tramite lo studio del segno di f\'(x).',
      difficulty: 'high',
      icon: 'trending_up',
      keywords: ['massimi', 'minimi', 'punti stazionari', 'derivata prima', 'crescenza', 'decrescenza'],
      prerequisites: ['grado13_relazioni_derivate_fondamentali'],
      learningObjectives: ['Determinare i punti stazionari di una funzione', 'Stabilire se un punto stazionario e un massimo o un minimo relativo studiando il segno di f\'(x)']
    },
    {
      id: 'grado13_relazioni_concavita_flessi',
      name: 'Segno della derivata seconda',
      nucleo: 'relazioni_e_funzioni',
      grade: 13,
      description: 'Concavita, convessita e punti di flesso determinati tramite lo studio del segno di f\'\'(x).',
      difficulty: 'high',
      icon: 'trending_up',
      keywords: ['concavita', 'convessita', 'punti di flesso', 'derivata seconda'],
      prerequisites: ['grado13_relazioni_studio_funzione'],
      learningObjectives: ['Determinare i punti di flesso di una funzione', 'Stabilire la concavita di una funzione studiando il segno di f\'\'(x)']
    },
    {
      id: 'grado13_relazioni_integrali_indefiniti',
      name: 'Integrali indefiniti',
      nucleo: 'relazioni_e_funzioni',
      grade: 13,
      description: 'Integrali indefiniti immediati di potenze e polinomi, integrazione per sostituzione lineare semplice.',
      difficulty: 'mid',
      icon: 'calculate',
      keywords: ['integrali indefiniti', 'primitiva', 'integrali immediati', 'sostituzione', 'linearita'],
      prerequisites: ['grado13_relazioni_derivate_fondamentali'],
      learningObjectives: ['Calcolare l\'integrale indefinito di una potenza', 'Calcolare l\'integrale indefinito di un polinomio usando la linearita', 'Calcolare un integrale indefinito per sostituzione lineare']
    },
    {
      id: 'grado13_relazioni_integrali_definiti',
      name: 'Integrale definito',
      nucleo: 'relazioni_e_funzioni',
      grade: 13,
      description: 'Integrale definito, Teorema Fondamentale del Calcolo Integrale (Torricelli-Barrow), calcolo di aree.',
      difficulty: 'high',
      icon: 'trending_up',
      keywords: ['integrale definito', 'Teorema Fondamentale', 'Torricelli-Barrow', 'area', 'trapezoide'],
      prerequisites: ['grado13_relazioni_integrali_indefiniti'],
      learningObjectives: ['Calcolare un integrale definito applicando il Teorema Fondamentale del Calcolo Integrale', 'Calcolare l\'area di una regione di piano delimitata da una parabola e dall\'asse x']
    },
    {
      id: 'grado13_relazioni_equazioni_differenziali',
      name: 'Equazioni differenziali',
      nucleo: 'relazioni_e_funzioni',
      grade: 13,
      description: 'Equazioni differenziali del primo ordine a variabili separabili ed equazioni lineari del secondo ordine omogenee a coefficienti costanti.',
      difficulty: 'high',
      icon: 'calculate',
      keywords: ['equazioni differenziali', 'variabili separabili', 'equazione caratteristica', 'soluzione generale'],
      prerequisites: ['grado13_relazioni_integrali_indefiniti', 'grado10_relazioni_equazioni_secondo_grado'],
      learningObjectives: ['Risolvere un\'equazione differenziale del primo ordine a variabili separabili', 'Risolvere un\'equazione differenziale lineare del secondo ordine omogenea a coefficienti costanti tramite l\'equazione caratteristica']
    }
  ]
};

export default nucleoRelazioniEFunzioni;
