/**
 * Curriculum per Grado 11 - Classe Terza Superiore
 * Struttura completa del curriculum per l'undicesimo grado scolastico
 * Basato sulle Indicazioni Nazionali MIM
 */

import { nucleoNumeri } from './numeri.js';
import { nucleoSpazioEFigure } from './spazio_e_figure.js';
import { nucleoRelazioniEFunzioni } from './relazioni_e_funzioni.js';
import { nucleoDatiEPrevisioni } from './dati_e_previsioni.js';

/**
 * Informazioni base sul Grado 11
 */
export const grade11Info = {
  grade: 11,
  name: 'Grado 11',
  schoolType: 'secondaria_secondo_grado',
  className: 'Classe Terza Superiore',
  year: 11,
  description: 'Terzo anno della Scuola Secondaria di Secondo Grado. Misura degli angoli e valori notevoli delle funzioni goniometriche, geometria analitica delle coniche (parabola, circonferenza, ellisse, iperbole), dominio di funzioni, equazioni esponenziali e logaritmiche, probabilita della somma logica ed eventi indipendenti.',
  nuclei: ['numeri', 'spazio_e_figure', 'relazioni_e_funzioni', 'dati_e_previsioni'],
  prerequisites: ['grado1', 'grado2', 'grado3', 'grado4', 'grado5', 'grado6', 'grado7', 'grado8', 'grado9', 'grado10'],
  learningObjectives: [
    'Convertire angoli tra gradi sessagesimali e radianti',
    'Ricordare e applicare i valori notevoli delle funzioni goniometriche',
    'Determinare vertice e asse di simmetria di una parabola',
    'Determinare centro e raggio di una circonferenza dalla sua equazione',
    'Determinare fuochi ed eccentricita di un\'ellisse',
    'Determinare gli asintoti di un\'iperbole',
    'Determinare il dominio di funzioni razionali fratte e irrazionali semplici',
    'Risolvere equazioni esponenziali e logaritmiche elementari',
    'Calcolare la probabilita della somma logica e di eventi indipendenti'
  ]
};

/**
 * Curriculum completo per Grado 11
 */
export const grade11Curriculum = {
  grade: grade11Info,
  nucleoNumeri,
  nucleoSpazioEFigure,
  nucleoRelazioniEFunzioni,
  nucleoDatiEPrevisioni,
  learningPath: [
    'grado11_numeri_misura_angoli',
    'grado11_numeri_valori_notevoli',
    'grado11_relazioni_dominio_funzioni',
    'grado11_relazioni_equazioni_esponenziali',
    'grado11_relazioni_equazioni_logaritmiche',
    'grado11_spazio_parabola',
    'grado11_spazio_circonferenza_analitica',
    'grado11_spazio_ellisse',
    'grado11_spazio_iperbole',
    'grado11_dati_probabilita_composta'
  ],
  dependencies: {
    'grado11_numeri_misura_angoli': { prerequisites: ['grado10_spazio_circonferenza'], requiredFor: ['grado11_numeri_valori_notevoli'] },
    'grado11_numeri_valori_notevoli': { prerequisites: ['grado11_numeri_misura_angoli'], requiredFor: [] },
    'grado11_relazioni_dominio_funzioni': { prerequisites: ['grado10_relazioni_equazioni_secondo_grado'], requiredFor: ['grado11_relazioni_equazioni_esponenziali'] },
    'grado11_relazioni_equazioni_esponenziali': { prerequisites: ['grado11_relazioni_dominio_funzioni'], requiredFor: ['grado11_relazioni_equazioni_logaritmiche'] },
    'grado11_relazioni_equazioni_logaritmiche': { prerequisites: ['grado11_relazioni_equazioni_esponenziali'], requiredFor: [] },
    'grado11_spazio_parabola': { prerequisites: ['grado10_spazio_retta_analitica', 'grado10_relazioni_equazioni_secondo_grado'], requiredFor: [] },
    'grado11_spazio_circonferenza_analitica': { prerequisites: ['grado10_spazio_retta_analitica'], requiredFor: ['grado11_spazio_ellisse'] },
    'grado11_spazio_ellisse': { prerequisites: ['grado11_spazio_circonferenza_analitica'], requiredFor: ['grado11_spazio_iperbole'] },
    'grado11_spazio_iperbole': { prerequisites: ['grado11_spazio_ellisse'], requiredFor: [] },
    'grado11_dati_probabilita_composta': { prerequisites: ['grado10_dati_probabilita_classica'], requiredFor: [] }
  }
};

export const grade11Topics = [
  ...nucleoNumeri.topics,
  ...nucleoSpazioEFigure.topics,
  ...nucleoRelazioniEFunzioni.topics,
  ...nucleoDatiEPrevisioni.topics
];

export const grade11TopicMap = grade11Topics.reduce((map, topic) => {
  map[topic.id] = topic;
  return map;
}, {});

export const getGrade11TopicById = (id) => grade11TopicMap[id];

export const getGrade11TopicsByNucleo = (nucleo) => grade11Topics.filter(topic => topic.nucleo === nucleo);

export const grade11Stats = {
  totalTopics: grade11Topics.length,
  topicsByNucleo: {
    numeri: nucleoNumeri.topics.length,
    spazio_e_figure: nucleoSpazioEFigure.topics.length,
    relazioni_e_funzioni: nucleoRelazioniEFunzioni.topics.length,
    dati_e_previsioni: nucleoDatiEPrevisioni.topics.length
  },
  estimatedTime: 240,
  difficultyDistribution: {
    low: grade11Topics.filter(t => t.difficulty === 'low').length,
    mid: grade11Topics.filter(t => t.difficulty === 'mid').length,
    high: grade11Topics.filter(t => t.difficulty === 'high').length
  }
};

export default grade11Curriculum;
