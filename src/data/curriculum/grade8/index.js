/**
 * Curriculum per Grado 8 - Classe Terza Media
 * Struttura completa del curriculum per l'ottavo grado scolastico
 * Basato sulle Indicazioni Nazionali MIM e Quadri INVALSI
 */

import { nucleoNumeri } from './numeri.js';
import { nucleoSpazioEFigure } from './spazio_e_figure.js';
import { nucleoRelazioniEFunzioni } from './relazioni_e_funzioni.js';
import { nucleoDatiEPrevisoni } from './dati_e_previsioni.js';

/**
 * Informazioni base sul Grado 8
 */
export const grade8Info = {
  grade: 8,
  name: 'Grado 8',
  schoolType: 'secondaria_primo_grado',
  className: 'Classe Terza Media',
  year: 8,
  description: 'Terzo e ultimo anno della Scuola Secondaria di Primo Grado. Numeri relativi, potenze con esponente relativo, calcolo letterale (monomi, polinomi, prodotti notevoli), circonferenza e cerchio, solidi di rotazione e poliedri, equazioni di primo grado, geometria analitica, probabilita composta e condizionata.',
  nuclei: ['numeri', 'spazio_e_figure', 'relazioni_e_funzioni', 'dati_e_previsioni'],
  prerequisites: ['grado1', 'grado2', 'grado3', 'grado4', 'grado5', 'grado6', 'grado7'],
  learningObjectives: [
    'Operare con i numeri relativi e le potenze con esponente relativo',
    'Eseguire operazioni con monomi e polinomi, applicare i prodotti notevoli',
    'Calcolare lunghezze, aree e volumi di circonferenza, cerchio e solidi',
    'Risolvere equazioni di primo grado e problemi applicati',
    'Utilizzare la geometria analitica nel piano cartesiano',
    'Calcolare probabilita composte e condizionate',
    'Interpretare criticamente dati statistici'
  ]
};

/**
 * Curriculum completo per Grado 8
 */
export const grade8Curriculum = {
  grade: grade8Info,
  nucleoNumeri,
  nucleoSpazioEFigure,
  nucleoRelazioniEFunzioni,
  nucleoDatiEPrevisoni,
  learningPath: [
    'grado8_numeri_relativi',
    'grado8_numeri_potenze_relative',
    'grado8_numeri_monomi',
    'grado8_numeri_polinomi',
    'grado8_spazio_circonferenza_cerchio',
    'grado8_spazio_archi_settori',
    'grado8_spazio_solidi_rotazione',
    'grado8_spazio_poliedri_volume',
    'grado8_relazioni_equazioni_principi',
    'grado8_relazioni_equazioni_problemi',
    'grado8_relazioni_geometria_analitica',
    'grado8_dati_variabili',
    'grado8_dati_probabilita_composta',
    'grado8_dati_interpretazione_critica'
  ],
  dependencies: {
    'grado8_numeri_potenze_relative': { prerequisites: ['grado8_numeri_relativi'], requiredFor: ['grado8_numeri_monomi'] },
    'grado8_numeri_monomi': { prerequisites: ['grado8_numeri_potenze_relative'], requiredFor: ['grado8_numeri_polinomi'] },
    'grado8_numeri_polinomi': { prerequisites: ['grado8_numeri_monomi'], requiredFor: [] },
    'grado8_spazio_archi_settori': { prerequisites: ['grado8_spazio_circonferenza_cerchio'], requiredFor: [] },
    'grado8_spazio_solidi_rotazione': { prerequisites: ['grado8_spazio_circonferenza_cerchio'], requiredFor: [] },
    'grado8_spazio_poliedri_volume': { prerequisites: ['grado8_spazio_solidi_rotazione'], requiredFor: [] },
    'grado8_relazioni_equazioni_problemi': { prerequisites: ['grado8_relazioni_equazioni_principi'], requiredFor: [] },
    'grado8_relazioni_geometria_analitica': { prerequisites: ['grado8_relazioni_equazioni_principi'], requiredFor: [] },
    'grado8_dati_probabilita_composta': { prerequisites: ['grado8_dati_variabili'], requiredFor: [] },
    'grado8_dati_interpretazione_critica': { prerequisites: ['grado8_dati_variabili'], requiredFor: [] }
  }
};

export const grade8Topics = [
  ...nucleoNumeri.topics,
  ...nucleoSpazioEFigure.topics,
  ...nucleoRelazioniEFunzioni.topics,
  ...nucleoDatiEPrevisoni.topics
];

export const grade8TopicMap = grade8Topics.reduce((map, topic) => {
  map[topic.id] = topic;
  return map;
}, {});

export const getGrade8TopicById = (id) => grade8TopicMap[id];

export const getGrade8TopicsByNucleo = (nucleo) => grade8Topics.filter(topic => topic.nucleo === nucleo);

export const grade8Stats = {
  totalTopics: grade8Topics.length,
  topicsByNucleo: {
    numeri: nucleoNumeri.topics.length,
    spazio_e_figure: nucleoSpazioEFigure.topics.length,
    relazioni_e_funzioni: nucleoRelazioniEFunzioni.topics.length,
    dati_e_previsioni: nucleoDatiEPrevisoni.topics.length
  },
  estimatedTime: 220,
  difficultyDistribution: {
    low: grade8Topics.filter(t => t.difficulty === 'low').length,
    mid: grade8Topics.filter(t => t.difficulty === 'mid').length,
    high: grade8Topics.filter(t => t.difficulty === 'high').length
  }
};

export default grade8Curriculum;
