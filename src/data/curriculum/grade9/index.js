/**
 * Curriculum per Grado 9 - Classe Prima Superiore
 * Struttura completa del curriculum per il nono grado scolastico
 * Basato sulle Indicazioni Nazionali MIM e Quadri INVALSI
 */

import { nucleoNumeri } from './numeri.js';
import { nucleoSpazioEFigure } from './spazio_e_figure.js';
import { nucleoRelazioniEFunzioni } from './relazioni_e_funzioni.js';
import { nucleoDatiEPrevisoni } from './dati_e_previsioni.js';

/**
 * Informazioni base sul Grado 9
 */
export const grade9Info = {
  grade: 9,
  name: 'Grado 9',
  schoolType: 'secondaria_secondo_grado',
  className: 'Classe Prima Superiore',
  year: 9,
  description: 'Primo anno della Scuola Secondaria di Secondo Grado. Insiemi e logica, insiemi numerici, prodotti notevoli, scomposizione di polinomi, frazioni algebriche, equazioni e disequazioni di primo grado, congruenza dei triangoli, quadrilateri, dati raggruppati e deviazione standard.',
  nuclei: ['numeri', 'spazio_e_figure', 'relazioni_e_funzioni', 'dati_e_previsioni'],
  prerequisites: ['grado1', 'grado2', 'grado3', 'grado4', 'grado5', 'grado6', 'grado7', 'grado8'],
  learningObjectives: [
    'Operare con insiemi e valutare proposizioni logiche',
    'Classificare e confrontare numeri negli insiemi N, Z, Q',
    'Applicare i prodotti notevoli e scomporre polinomi',
    'Determinare la C.E. e semplificare frazioni algebriche',
    'Risolvere e classificare equazioni di primo grado',
    'Risolvere disequazioni e sistemi di disequazioni di primo grado',
    'Applicare i criteri di congruenza dei triangoli',
    'Applicare le proprieta di rette parallele e quadrilateri',
    'Calcolare media, varianza e deviazione standard di dati raggruppati'
  ]
};

/**
 * Curriculum completo per Grado 9
 */
export const grade9Curriculum = {
  grade: grade9Info,
  nucleoNumeri,
  nucleoSpazioEFigure,
  nucleoRelazioniEFunzioni,
  nucleoDatiEPrevisoni,
  learningPath: [
    'grado9_numeri_insiemi',
    'grado9_numeri_insiemi_numerici',
    'grado9_numeri_prodotti_notevoli',
    'grado9_numeri_scomposizione',
    'grado9_numeri_frazioni_algebriche',
    'grado9_spazio_congruenza_triangoli',
    'grado9_spazio_rette_parallele',
    'grado9_spazio_quadrilateri',
    'grado9_spazio_fondamenti_geometria',
    'grado9_relazioni_equazioni_classificazione',
    'grado9_relazioni_equazioni_fratte',
    'grado9_relazioni_disequazioni',
    'grado9_relazioni_sistemi_disequazioni',
    'grado9_dati_dati_raggruppati',
    'grado9_dati_devstd_varianza'
  ],
  dependencies: {
    'grado9_numeri_prodotti_notevoli': { prerequisites: ['grado9_numeri_insiemi_numerici'], requiredFor: ['grado9_numeri_scomposizione'] },
    'grado9_numeri_scomposizione': { prerequisites: ['grado9_numeri_prodotti_notevoli'], requiredFor: ['grado9_numeri_frazioni_algebriche'] },
    'grado9_numeri_frazioni_algebriche': { prerequisites: ['grado9_numeri_scomposizione'], requiredFor: ['grado9_relazioni_equazioni_fratte'] },
    'grado9_spazio_rette_parallele': { prerequisites: ['grado9_spazio_congruenza_triangoli'], requiredFor: ['grado9_spazio_quadrilateri'] },
    'grado9_spazio_quadrilateri': { prerequisites: ['grado9_spazio_rette_parallele'], requiredFor: ['grado9_spazio_fondamenti_geometria'] },
    'grado9_relazioni_equazioni_fratte': { prerequisites: ['grado9_relazioni_equazioni_classificazione'], requiredFor: [] },
    'grado9_relazioni_disequazioni': { prerequisites: ['grado9_relazioni_equazioni_classificazione'], requiredFor: ['grado9_relazioni_sistemi_disequazioni'] },
    'grado9_relazioni_sistemi_disequazioni': { prerequisites: ['grado9_relazioni_disequazioni'], requiredFor: [] },
    'grado9_dati_devstd_varianza': { prerequisites: ['grado9_dati_dati_raggruppati'], requiredFor: [] }
  }
};

export const grade9Topics = [
  ...nucleoNumeri.topics,
  ...nucleoSpazioEFigure.topics,
  ...nucleoRelazioniEFunzioni.topics,
  ...nucleoDatiEPrevisoni.topics
];

export const grade9TopicMap = grade9Topics.reduce((map, topic) => {
  map[topic.id] = topic;
  return map;
}, {});

export const getGrade9TopicById = (id) => grade9TopicMap[id];

export const getGrade9TopicsByNucleo = (nucleo) => grade9Topics.filter(topic => topic.nucleo === nucleo);

export const grade9Stats = {
  totalTopics: grade9Topics.length,
  topicsByNucleo: {
    numeri: nucleoNumeri.topics.length,
    spazio_e_figure: nucleoSpazioEFigure.topics.length,
    relazioni_e_funzioni: nucleoRelazioniEFunzioni.topics.length,
    dati_e_previsioni: nucleoDatiEPrevisoni.topics.length
  },
  estimatedTime: 220,
  difficultyDistribution: {
    low: grade9Topics.filter(t => t.difficulty === 'low').length,
    mid: grade9Topics.filter(t => t.difficulty === 'mid').length,
    high: grade9Topics.filter(t => t.difficulty === 'high').length
  }
};

export default grade9Curriculum;
