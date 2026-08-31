/**
 * Curriculum per Grado 10 - Classe Seconda Superiore
 * Struttura completa del curriculum per il decimo grado scolastico
 * Basato sulle Indicazioni Nazionali MIM
 */

import { nucleoNumeri } from './numeri.js';
import { nucleoSpazioEFigure } from './spazio_e_figure.js';
import { nucleoRelazioniEFunzioni } from './relazioni_e_funzioni.js';
import { nucleoDatiEPrevisioni } from './dati_e_previsioni.js';

/**
 * Informazioni base sul Grado 10
 */
export const grade10Info = {
  grade: 10,
  name: 'Grado 10',
  schoolType: 'secondaria_secondo_grado',
  className: 'Classe Seconda Superiore',
  year: 10,
  description: 'Secondo anno della Scuola Secondaria di Secondo Grado. Sistemi di equazioni lineari, radicali aritmetici, equazioni e disequazioni di secondo grado, equazioni biquadratiche, angoli al centro e alla circonferenza, Teorema di Pitagora e Euclide, geometria analitica della retta, probabilita classica.',
  nuclei: ['numeri', 'spazio_e_figure', 'relazioni_e_funzioni', 'dati_e_previsioni'],
  prerequisites: ['grado1', 'grado2', 'grado3', 'grado4', 'grado5', 'grado6', 'grado7', 'grado8', 'grado9'],
  learningObjectives: [
    'Risolvere sistemi di equazioni lineari in due incognite',
    'Operare con radicali aritmetici e razionalizzare',
    'Risolvere equazioni di secondo grado e comprendere la natura delle radici',
    'Applicare la relazione tra radici e coefficienti (Vieta)',
    'Risolvere disequazioni di secondo grado e equazioni biquadratiche',
    'Applicare il Teorema di Pitagora e i Teoremi di Euclide',
    'Operare in geometria analitica della retta',
    'Calcolare probabilita di eventi classici'
  ]
};

/**
 * Curriculum completo per Grado 10
 */
export const grade10Curriculum = {
  grade: grade10Info,
  nucleoNumeri,
  nucleoSpazioEFigure,
  nucleoRelazioniEFunzioni,
  nucleoDatiEPrevisioni,
  learningPath: [
    'grado10_numeri_sistemi_equazioni',
    'grado10_numeri_radicali',
    'grado10_relazioni_equazioni_secondo_grado',
    'grado10_relazioni_relazione_radici_coefficienti',
    'grado10_relazioni_disequazioni_secondo_grado',
    'grado10_relazioni_equazioni_biquadratiche',
    'grado10_spazio_circonferenza',
    'grado10_spazio_pitagora_euclide',
    'grado10_spazio_retta_analitica',
    'grado10_dati_probabilita_classica'
  ],
  dependencies: {
    'grado10_numeri_radicali': { prerequisites: ['grado9_numeri_insiemi_numerici'], requiredFor: [] },
    'grado10_numeri_sistemi_equazioni': { prerequisites: ['grado9_relazioni_equazioni_classificazione'], requiredFor: [] },
    'grado10_relazioni_equazioni_secondo_grado': { prerequisites: ['grado9_relazioni_equazioni_classificazione'], requiredFor: ['grado10_relazioni_relazione_radici_coefficienti', 'grado10_relazioni_disequazioni_secondo_grado', 'grado10_relazioni_equazioni_biquadratiche'] },
    'grado10_relazioni_relazione_radici_coefficienti': { prerequisites: ['grado10_relazioni_equazioni_secondo_grado'], requiredFor: [] },
    'grado10_relazioni_disequazioni_secondo_grado': { prerequisites: ['grado10_relazioni_equazioni_secondo_grado'], requiredFor: [] },
    'grado10_relazioni_equazioni_biquadratiche': { prerequisites: ['grado10_relazioni_equazioni_secondo_grado'], requiredFor: [] },
    'grado10_spazio_pitagora_euclide': { prerequisites: ['grado9_spazio_congruenza_triangoli'], requiredFor: [] },
    'grado10_spazio_circonferenza': { prerequisites: ['grado9_spazio_congruenza_triangoli'], requiredFor: [] },
    'grado10_spazio_retta_analitica': { prerequisites: ['grado9_numeri_insiemi_numerici'], requiredFor: [] },
    'grado10_dati_probabilita_classica': { prerequisites: ['grado9_dati_dati_raggruppati'], requiredFor: [] }
  }
};

export const grade10Topics = [
  ...nucleoNumeri.topics,
  ...nucleoSpazioEFigure.topics,
  ...nucleoRelazioniEFunzioni.topics,
  ...nucleoDatiEPrevisioni.topics
];

export const grade10TopicMap = grade10Topics.reduce((map, topic) => {
  map[topic.id] = topic;
  return map;
}, {});

export const getGrade10TopicById = (id) => grade10TopicMap[id];

export const getGrade10TopicsByNucleo = (nucleo) => grade10Topics.filter(topic => topic.nucleo === nucleo);

export const grade10Stats = {
  totalTopics: grade10Topics.length,
  topicsByNucleo: {
    numeri: nucleoNumeri.topics.length,
    spazio_e_figure: nucleoSpazioEFigure.topics.length,
    relazioni_e_funzioni: nucleoRelazioniEFunzioni.topics.length,
    dati_e_previsioni: nucleoDatiEPrevisioni.topics.length
  },
  estimatedTime: 240,
  difficultyDistribution: {
    low: grade10Topics.filter(t => t.difficulty === 'low').length,
    mid: grade10Topics.filter(t => t.difficulty === 'mid').length,
    high: grade10Topics.filter(t => t.difficulty === 'high').length
  }
};

export default grade10Curriculum;
