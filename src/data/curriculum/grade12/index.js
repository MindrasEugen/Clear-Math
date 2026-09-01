/**
 * Curriculum per Grado 12 - Classe Quarta Superiore
 * Struttura completa del curriculum per il dodicesimo grado scolastico
 * Basato sulle Indicazioni Nazionali MIM
 */

import { nucleoNumeri } from './numeri.js';
import { nucleoSpazioEFigure } from './spazio_e_figure.js';
import { nucleoRelazioniEFunzioni } from './relazioni_e_funzioni.js';
import { nucleoDatiEPrevisioni } from './dati_e_previsioni.js';

/**
 * Informazioni base sul Grado 12
 */
export const grade12Info = {
  grade: 12,
  name: 'Grado 12',
  schoolType: 'secondaria_secondo_grado',
  className: 'Classe Quarta Superiore',
  year: 12,
  description: 'Quarto anno della Scuola Secondaria di Secondo Grado. Numeri complessi in forma algebrica e trigonometrica (De Moivre), trigonometria applicata ai triangoli (teoremi dei seni e del coseno), rette nello spazio, solidi di rotazione, formule ed equazioni/disequazioni goniometriche, calcolo combinatorio, binomio di Newton, probabilita condizionata e Teorema di Bayes.',
  nuclei: ['numeri', 'spazio_e_figure', 'relazioni_e_funzioni', 'dati_e_previsioni'],
  prerequisites: ['grado1', 'grado2', 'grado3', 'grado4', 'grado5', 'grado6', 'grado7', 'grado8', 'grado9', 'grado10', 'grado11'],
  learningObjectives: [
    'Operare con numeri complessi in forma algebrica (somma, prodotto, coniugato, modulo)',
    'Applicare la formula di De Moivre per calcolare potenze di numeri complessi',
    'Risolvere triangoli rettangoli e triangoli qualsiasi (teoremi dei seni e del coseno)',
    'Stabilire parallelismo e perpendicolarita tra rette nello spazio',
    'Calcolare volumi e superfici dei solidi di rotazione',
    'Applicare le formule goniometriche di addizione, sottrazione e duplicazione',
    'Risolvere equazioni e disequazioni goniometriche elementari',
    'Applicare il calcolo combinatorio e il binomio di Newton',
    'Calcolare probabilita condizionate e applicare il Teorema di Bayes'
  ]
};

/**
 * Curriculum completo per Grado 12
 */
export const grade12Curriculum = {
  grade: grade12Info,
  nucleoNumeri,
  nucleoSpazioEFigure,
  nucleoRelazioniEFunzioni,
  nucleoDatiEPrevisioni,
  learningPath: [
    'grado12_numeri_complessi_algebrica',
    'grado12_numeri_complessi_trigonometrica',
    'grado12_relazioni_formule_goniometriche',
    'grado12_relazioni_equazioni_goniometriche',
    'grado12_relazioni_disequazioni_goniometriche',
    'grado12_spazio_triangoli_rettangoli',
    'grado12_spazio_teorema_seni_coseno',
    'grado12_spazio_rette_piani_spazio',
    'grado12_spazio_solidi_rotazione',
    'grado12_dati_calcolo_combinatorio',
    'grado12_dati_combinazioni_binomio',
    'grado12_dati_probabilita_condizionata'
  ],
  dependencies: {
    'grado12_numeri_complessi_algebrica': { prerequisites: ['grado11_relazioni_equazioni_logaritmiche'], requiredFor: ['grado12_numeri_complessi_trigonometrica'] },
    'grado12_numeri_complessi_trigonometrica': { prerequisites: ['grado12_numeri_complessi_algebrica', 'grado11_numeri_valori_notevoli'], requiredFor: [] },
    'grado12_relazioni_formule_goniometriche': { prerequisites: ['grado11_numeri_valori_notevoli'], requiredFor: ['grado12_relazioni_equazioni_goniometriche'] },
    'grado12_relazioni_equazioni_goniometriche': { prerequisites: ['grado12_relazioni_formule_goniometriche'], requiredFor: ['grado12_relazioni_disequazioni_goniometriche'] },
    'grado12_relazioni_disequazioni_goniometriche': { prerequisites: ['grado12_relazioni_equazioni_goniometriche'], requiredFor: [] },
    'grado12_spazio_triangoli_rettangoli': { prerequisites: ['grado11_numeri_valori_notevoli', 'grado10_spazio_pitagora_euclide'], requiredFor: ['grado12_spazio_teorema_seni_coseno'] },
    'grado12_spazio_teorema_seni_coseno': { prerequisites: ['grado12_spazio_triangoli_rettangoli'], requiredFor: [] },
    'grado12_spazio_rette_piani_spazio': { prerequisites: ['grado11_spazio_iperbole'], requiredFor: [] },
    'grado12_spazio_solidi_rotazione': { prerequisites: ['grado10_spazio_pitagora_euclide'], requiredFor: [] },
    'grado12_dati_calcolo_combinatorio': { prerequisites: ['grado11_dati_probabilita_composta'], requiredFor: ['grado12_dati_combinazioni_binomio'] },
    'grado12_dati_combinazioni_binomio': { prerequisites: ['grado12_dati_calcolo_combinatorio'], requiredFor: [] },
    'grado12_dati_probabilita_condizionata': { prerequisites: ['grado11_dati_probabilita_composta'], requiredFor: [] }
  }
};

export const grade12Topics = [
  ...nucleoNumeri.topics,
  ...nucleoSpazioEFigure.topics,
  ...nucleoRelazioniEFunzioni.topics,
  ...nucleoDatiEPrevisioni.topics
];

export const grade12TopicMap = grade12Topics.reduce((map, topic) => {
  map[topic.id] = topic;
  return map;
}, {});

export const getGrade12TopicById = (id) => grade12TopicMap[id];

export const getGrade12TopicsByNucleo = (nucleo) => grade12Topics.filter(topic => topic.nucleo === nucleo);

export const grade12Stats = {
  totalTopics: grade12Topics.length,
  topicsByNucleo: {
    numeri: nucleoNumeri.topics.length,
    spazio_e_figure: nucleoSpazioEFigure.topics.length,
    relazioni_e_funzioni: nucleoRelazioniEFunzioni.topics.length,
    dati_e_previsioni: nucleoDatiEPrevisioni.topics.length
  },
  estimatedTime: 288,
  difficultyDistribution: {
    low: grade12Topics.filter(t => t.difficulty === 'low').length,
    mid: grade12Topics.filter(t => t.difficulty === 'mid').length,
    high: grade12Topics.filter(t => t.difficulty === 'high').length
  }
};

export default grade12Curriculum;
