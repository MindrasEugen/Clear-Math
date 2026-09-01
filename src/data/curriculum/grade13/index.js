/**
 * Curriculum per Grado 13 - Classe Quinta Superiore
 * Struttura completa del curriculum per il tredicesimo (e ultimo) grado scolastico
 * Basato sulle Indicazioni Nazionali MIM
 *
 * A differenza degli altri gradi, il programma ministeriale del Grado 13
 * (Analisi Matematica) e interamente mappato sul nucleo Relazioni e Funzioni:
 * non esistono topic per Numeri, Spazio e Figure, Dati e Previsioni in questo grado.
 */

import { nucleoRelazioniEFunzioni } from './relazioni_e_funzioni.js';

/**
 * Informazioni base sul Grado 13
 */
export const grade13Info = {
  grade: 13,
  name: 'Grado 13',
  schoolType: 'secondaria_secondo_grado',
  className: 'Classe Quinta Superiore',
  year: 13,
  description: 'Quinto e ultimo anno della Scuola Secondaria di Secondo Grado. Analisi Matematica: limiti e continuita, calcolo differenziale (derivate, studio di funzione), calcolo integrale (integrali indefiniti e definiti), equazioni differenziali.',
  nuclei: ['relazioni_e_funzioni'],
  prerequisites: ['grado1', 'grado2', 'grado3', 'grado4', 'grado5', 'grado6', 'grado7', 'grado8', 'grado9', 'grado10', 'grado11', 'grado12'],
  learningObjectives: [
    'Calcolare limiti di funzioni, incluse forme indeterminate e limiti notevoli',
    'Determinare gli asintoti di una funzione razionale',
    'Calcolare derivate applicando le regole fondamentali di derivazione',
    'Studiare il segno della derivata prima e seconda per determinare massimi, minimi, concavita e flessi',
    'Calcolare integrali indefiniti e definiti e applicarli al calcolo di aree',
    'Risolvere equazioni differenziali del primo e del secondo ordine'
  ]
};

/**
 * Curriculum completo per Grado 13
 */
export const grade13Curriculum = {
  grade: grade13Info,
  nucleoRelazioniEFunzioni,
  learningPath: [
    'grado13_relazioni_limiti_algebra',
    'grado13_relazioni_limiti_notevoli',
    'grado13_relazioni_continuita_asintoti',
    'grado13_relazioni_derivate_fondamentali',
    'grado13_relazioni_studio_funzione',
    'grado13_relazioni_concavita_flessi',
    'grado13_relazioni_integrali_indefiniti',
    'grado13_relazioni_integrali_definiti',
    'grado13_relazioni_equazioni_differenziali'
  ],
  dependencies: {
    'grado13_relazioni_limiti_algebra': { prerequisites: ['grado11_relazioni_dominio_funzioni'], requiredFor: ['grado13_relazioni_limiti_notevoli', 'grado13_relazioni_continuita_asintoti', 'grado13_relazioni_derivate_fondamentali'] },
    'grado13_relazioni_limiti_notevoli': { prerequisites: ['grado13_relazioni_limiti_algebra'], requiredFor: [] },
    'grado13_relazioni_continuita_asintoti': { prerequisites: ['grado13_relazioni_limiti_algebra'], requiredFor: [] },
    'grado13_relazioni_derivate_fondamentali': { prerequisites: ['grado13_relazioni_limiti_algebra'], requiredFor: ['grado13_relazioni_studio_funzione', 'grado13_relazioni_integrali_indefiniti'] },
    'grado13_relazioni_studio_funzione': { prerequisites: ['grado13_relazioni_derivate_fondamentali'], requiredFor: ['grado13_relazioni_concavita_flessi'] },
    'grado13_relazioni_concavita_flessi': { prerequisites: ['grado13_relazioni_studio_funzione'], requiredFor: [] },
    'grado13_relazioni_integrali_indefiniti': { prerequisites: ['grado13_relazioni_derivate_fondamentali'], requiredFor: ['grado13_relazioni_integrali_definiti', 'grado13_relazioni_equazioni_differenziali'] },
    'grado13_relazioni_integrali_definiti': { prerequisites: ['grado13_relazioni_integrali_indefiniti'], requiredFor: [] },
    'grado13_relazioni_equazioni_differenziali': { prerequisites: ['grado13_relazioni_integrali_indefiniti', 'grado10_relazioni_equazioni_secondo_grado'], requiredFor: [] }
  }
};

export const grade13Topics = [
  ...nucleoRelazioniEFunzioni.topics
];

export const grade13TopicMap = grade13Topics.reduce((map, topic) => {
  map[topic.id] = topic;
  return map;
}, {});

export const getGrade13TopicById = (id) => grade13TopicMap[id];

export const getGrade13TopicsByNucleo = (nucleo) => grade13Topics.filter(topic => topic.nucleo === nucleo);

export const grade13Stats = {
  totalTopics: grade13Topics.length,
  topicsByNucleo: {
    numeri: 0,
    spazio_e_figure: 0,
    relazioni_e_funzioni: nucleoRelazioniEFunzioni.topics.length,
    dati_e_previsioni: 0
  },
  estimatedTime: 216,
  difficultyDistribution: {
    low: grade13Topics.filter(t => t.difficulty === 'low').length,
    mid: grade13Topics.filter(t => t.difficulty === 'mid').length,
    high: grade13Topics.filter(t => t.difficulty === 'high').length
  }
};

export default grade13Curriculum;
