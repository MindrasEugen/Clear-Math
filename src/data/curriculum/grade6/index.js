/**
 * Curriculum per Grado 6 - Classe Prima Media
 * Struttura completa del curriculum per il sesto grado scolastico
 * Basato sulle Indicazioni Nazionali MIM e Quadri INVALSI
 */

import { nucleoNumeri } from './numeri.js';
import { nucleoSpazioEFigure } from './spazio_e_figure.js';
import { nucleoRelazioniEFunzioni } from './relazioni_e_funzioni.js';
import { nucleoDatiEPrevisoni } from './dati_e_previsioni.js';

/**
 * Informazioni base sul Grado 6
 */
export const grade6Info = {
  grade: 6,
  name: 'Grado 6',
  schoolType: 'secondaria_primo_grado',
  className: 'Classe Prima Media',
  year: 6,
  description: 'Primo anno della Scuola Secondaria di Primo Grado. Insiemi numerici, espressioni, numeri primi, M.C.D. e m.c.m., frazioni, enti geometrici, angoli, poligoni, piano cartesiano e statistica descrittiva.',
  nuclei: ['numeri', 'spazio_e_figure', 'relazioni_e_funzioni', 'dati_e_previsioni'],
  prerequisites: ['grado1', 'grado2', 'grado3', 'grado4', 'grado5'],
  learningObjectives: [
    'Classificare numeri negli insiemi N e Q+',
    'Risolvere espressioni con le quattro operazioni e le parentesi',
    'Calcolare M.C.D. e m.c.m. tra numeri',
    'Operare con le frazioni',
    'Riconoscere enti geometrici, angoli e proprieta dei poligoni',
    'Utilizzare il piano cartesiano nel primo quadrante',
    'Calcolare frequenze e indici di posizione statistici'
  ]
};

/**
 * Curriculum completo per Grado 6
 */
export const grade6Curriculum = {
  grade: grade6Info,
  nucleoNumeri,
  nucleoSpazioEFigure,
  nucleoRelazioniEFunzioni,
  nucleoDatiEPrevisoni,
  learningPath: [
    'grado6_numeri_insiemi_numerici',
    'grado6_numeri_espressioni',
    'grado6_numeri_teoria_numeri',
    'grado6_numeri_frazioni',
    'grado6_numeri_potenze',
    'grado6_spazio_enti_geometrici',
    'grado6_spazio_segmenti',
    'grado6_spazio_angoli',
    'grado6_spazio_poligoni',
    'grado6_spazio_triangoli',
    'grado6_relazioni_coordinate',
    'grado6_relazioni_problemi',
    'grado6_relazioni_misure',
    'grado6_dati_statistica_descrittiva',
    'grado6_dati_indici_posizione',
    'grado6_dati_rappresentazioni_grafiche'
  ],
  dependencies: {
    'grado6_numeri_espressioni': { prerequisites: ['grado6_numeri_insiemi_numerici'], requiredFor: ['grado6_numeri_potenze'] },
    'grado6_numeri_teoria_numeri': { prerequisites: ['grado6_numeri_insiemi_numerici'], requiredFor: ['grado6_numeri_frazioni'] },
    'grado6_numeri_frazioni': { prerequisites: ['grado6_numeri_teoria_numeri'], requiredFor: ['grado6_relazioni_problemi'] },
    'grado6_numeri_potenze': { prerequisites: ['grado6_numeri_espressioni'], requiredFor: [] },
    'grado6_spazio_segmenti': { prerequisites: ['grado6_spazio_enti_geometrici'], requiredFor: [] },
    'grado6_spazio_angoli': { prerequisites: ['grado6_spazio_enti_geometrici'], requiredFor: ['grado6_spazio_poligoni'] },
    'grado6_spazio_poligoni': { prerequisites: ['grado6_spazio_angoli'], requiredFor: ['grado6_spazio_triangoli'] },
    'grado6_spazio_triangoli': { prerequisites: ['grado6_spazio_poligoni'], requiredFor: [] },
    'grado6_relazioni_coordinate': { prerequisites: ['grado6_numeri_insiemi_numerici'], requiredFor: [] },
    'grado6_relazioni_problemi': { prerequisites: ['grado6_numeri_frazioni'], requiredFor: [] },
    'grado6_dati_indici_posizione': { prerequisites: ['grado6_dati_statistica_descrittiva'], requiredFor: ['grado6_dati_rappresentazioni_grafiche'] },
    'grado6_dati_rappresentazioni_grafiche': { prerequisites: ['grado6_dati_indici_posizione'], requiredFor: [] }
  }
};

export const grade6Topics = [
  ...nucleoNumeri.topics,
  ...nucleoSpazioEFigure.topics,
  ...nucleoRelazioniEFunzioni.topics,
  ...nucleoDatiEPrevisoni.topics
];

export const grade6TopicMap = grade6Topics.reduce((map, topic) => {
  map[topic.id] = topic;
  return map;
}, {});

export const getGrade6TopicById = (id) => grade6TopicMap[id];

export const getGrade6TopicsByNucleo = (nucleo) => grade6Topics.filter(topic => topic.nucleo === nucleo);

export const grade6Stats = {
  totalTopics: grade6Topics.length,
  topicsByNucleo: {
    numeri: nucleoNumeri.topics.length,
    spazio_e_figure: nucleoSpazioEFigure.topics.length,
    relazioni_e_funzioni: nucleoRelazioniEFunzioni.topics.length,
    dati_e_previsioni: nucleoDatiEPrevisoni.topics.length
  },
  estimatedTime: 220,
  difficultyDistribution: {
    low: grade6Topics.filter(t => t.difficulty === 'low').length,
    mid: grade6Topics.filter(t => t.difficulty === 'mid').length,
    high: grade6Topics.filter(t => t.difficulty === 'high').length
  }
};

export default grade6Curriculum;
