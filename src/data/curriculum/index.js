/**
 * Curriculum Completo - Clear-Math
 * Esportazione unificata di tutti i curriculum per i gradi 1-9 (Scuola Primaria, Secondaria di Primo e Secondo Grado)
 * Basato sulle Indicazioni Nazionali MIM e Quadri INVALSI
 */

// Importa tutto da ogni grado
import * as grade1Exports from './grade1/index.js';
import * as grade2Exports from './grade2/index.js';
import * as grade3Exports from './grade3/index.js';
import * as grade4Exports from './grade4/index.js';
import * as grade5Exports from './grade5/index.js';
import * as grade6Exports from './grade6/index.js';
import * as grade7Exports from './grade7/index.js';
import * as grade8Exports from './grade8/index.js';
import * as grade10Exports from './grade10/index.js';
import * as grade9Exports from './grade9/index.js';
import * as grade11Exports from './grade11/index.js';
import * as grade12Exports from './grade12/index.js';
import * as grade13Exports from './grade13/index.js';

// Re-export di tutto per retrocompatibilità
export * from './grade1/index.js';
export * from './grade2/index.js';
export * from './grade3/index.js';
export * from './grade4/index.js';
export * from './grade5/index.js';
export * from './grade6/index.js';
export * from './grade7/index.js';
export * from './grade8/index.js';
export * from './grade9/index.js';
export * from './grade11/index.js';
export * from './grade12/index.js';
export * from './grade13/index.js';

// Estrai i nomi necessari per allGrades
const grade1Info = grade1Exports.grade1Info;
const grade1Topics = grade1Exports.grade1Topics;
const grade1Curriculum = grade1Exports.grade1Curriculum;
const grade1Stats = grade1Exports.grade1Stats;
const grade1TopicMap = grade1Exports.grade1TopicMap;

const grade2Info = grade2Exports.grade2Info;
const grade2Topics = grade2Exports.grade2Topics;
const grade2Curriculum = grade2Exports.grade2Curriculum;
const grade2Stats = grade2Exports.grade2Stats;
const grade2TopicMap = grade2Exports.grade2TopicMap;

const grade3Info = grade3Exports.grade3Info;
const grade3Topics = grade3Exports.grade3Topics;
const grade3Curriculum = grade3Exports.grade3Curriculum;
const grade3Stats = grade3Exports.grade3Stats;
const grade3TopicMap = grade3Exports.grade3TopicMap;

const grade4Info = grade4Exports.grade4Info;
const grade4Topics = grade4Exports.grade4Topics;
const grade4Curriculum = grade4Exports.grade4Curriculum;
const grade4Stats = grade4Exports.grade4Stats;
const grade4TopicMap = grade4Exports.grade4TopicMap;

const grade5Info = grade5Exports.grade5Info;
const grade5Topics = grade5Exports.grade5Topics;
const grade5Curriculum = grade5Exports.grade5Curriculum;
const grade5Stats = grade5Exports.grade5Stats;
const grade5TopicMap = grade5Exports.grade5TopicMap;

const grade6Info = grade6Exports.grade6Info;
const grade6Topics = grade6Exports.grade6Topics;
const grade6Curriculum = grade6Exports.grade6Curriculum;
const grade6Stats = grade6Exports.grade6Stats;
const grade6TopicMap = grade6Exports.grade6TopicMap;

const grade7Info = grade7Exports.grade7Info;
const grade7Topics = grade7Exports.grade7Topics;
const grade7Curriculum = grade7Exports.grade7Curriculum;
const grade7Stats = grade7Exports.grade7Stats;
const grade7TopicMap = grade7Exports.grade7TopicMap;

const grade8Info = grade8Exports.grade8Info;
const grade8Topics = grade8Exports.grade8Topics;
const grade8Curriculum = grade8Exports.grade8Curriculum;
const grade8Stats = grade8Exports.grade8Stats;
const grade8TopicMap = grade8Exports.grade8TopicMap;

const grade9Info = grade9Exports.grade9Info;
const grade9Topics = grade9Exports.grade9Topics;
const grade9Curriculum = grade9Exports.grade9Curriculum;
const grade9Stats = grade9Exports.grade9Stats;
const grade9TopicMap = grade9Exports.grade9TopicMap;
const grade10Info = grade10Exports.grade10Info;
const grade10Topics = grade10Exports.grade10Topics;
const grade10Curriculum = grade10Exports.grade10Curriculum;
const grade10Stats = grade10Exports.grade10Stats;
const grade10TopicMap = grade10Exports.grade10TopicMap;

const grade11Info = grade11Exports.grade11Info;
const grade11Topics = grade11Exports.grade11Topics;
const grade11Curriculum = grade11Exports.grade11Curriculum;
const grade11Stats = grade11Exports.grade11Stats;
const grade11TopicMap = grade11Exports.grade11TopicMap;

const grade12Info = grade12Exports.grade12Info;
const grade12Topics = grade12Exports.grade12Topics;
const grade12Curriculum = grade12Exports.grade12Curriculum;
const grade12Stats = grade12Exports.grade12Stats;
const grade12TopicMap = grade12Exports.grade12TopicMap;

const grade13Info = grade13Exports.grade13Info;
const grade13Topics = grade13Exports.grade13Topics;
const grade13Curriculum = grade13Exports.grade13Curriculum;
const grade13Stats = grade13Exports.grade13Stats;
const grade13TopicMap = grade13Exports.grade13TopicMap;

/**
 * Mappa di tutti i gradi disponibili
 */
export const allGrades = {
  1: {
    info: grade1Info,
    topics: grade1Topics,
    curriculum: grade1Curriculum,
    stats: grade1Stats,
    topicMap: grade1TopicMap
  },
  2: {
    info: grade2Info,
    topics: grade2Topics,
    curriculum: grade2Curriculum,
    stats: grade2Stats,
    topicMap: grade2TopicMap
  },
  3: {
    info: grade3Info,
    topics: grade3Topics,
    curriculum: grade3Curriculum,
    stats: grade3Stats,
    topicMap: grade3TopicMap
  },
  4: {
    info: grade4Info,
    topics: grade4Topics,
    curriculum: grade4Curriculum,
    stats: grade4Stats,
    topicMap: grade4TopicMap
  },
  5: {
    info: grade5Info,
    topics: grade5Topics,
    curriculum: grade5Curriculum,
    stats: grade5Stats,
    topicMap: grade5TopicMap
  },
  6: {
    info: grade6Info,
    topics: grade6Topics,
    curriculum: grade6Curriculum,
    stats: grade6Stats,
    topicMap: grade6TopicMap
  },
  7: {
    info: grade7Info,
    topics: grade7Topics,
    curriculum: grade7Curriculum,
    stats: grade7Stats,
    topicMap: grade7TopicMap
  },
  8: {
    info: grade8Info,
    topics: grade8Topics,
    curriculum: grade8Curriculum,
    stats: grade8Stats,
    topicMap: grade8TopicMap
  },
  9: {
    info: grade9Info,
    topics: grade9Topics,
    curriculum: grade9Curriculum,
    stats: grade9Stats,
    topicMap: grade9TopicMap
  },
  10: {
    info: grade10Info,
    topics: grade10Topics,
    curriculum: grade10Curriculum,
    stats: grade10Stats,
    topicMap: grade10TopicMap
  },
  11: {
    info: grade11Info,
    topics: grade11Topics,
    curriculum: grade11Curriculum,
    stats: grade11Stats,
    topicMap: grade11TopicMap
  },
  12: {
    info: grade12Info,
    topics: grade12Topics,
    curriculum: grade12Curriculum,
    stats: grade12Stats,
    topicMap: grade12TopicMap
  },
  13: {
    info: grade13Info,
    topics: grade13Topics,
    curriculum: grade13Curriculum,
    stats: grade13Stats,
    topicMap: grade13TopicMap
  }
};

/**
 * Ottieni informazioni su un grado specifico
 * @param {number} gradeNumber - Numero del grado (1-9)
 * @returns {Object} Informazioni complete sul grado
 */
export const getGradeInfo = (gradeNumber) => {
  const grade = allGrades[gradeNumber];
  if (!grade) {
    console.warn(`Grado ${gradeNumber} non trovato. Gradi disponibili: 1-13`);
    return null;
  }
  return grade;
};

/**
 * Ottieni tutti gli argomenti di un grado specifico
 * @param {number} gradeNumber - Numero del grado
 * @returns {Array} Array di argomenti
 */
export const getGradeTopics = (gradeNumber) => {
  const grade = getGradeInfo(gradeNumber);
  return grade ? grade.topics : [];
};

/**
 * Ottieni un argomento specifico per ID
 * @param {string} topicId - ID dell'argomento
 * @returns {Object|null} Argomento o null se non trovato
 */
export const getAnyTopicById = (topicId) => {
  for (const gradeNumber of Object.keys(allGrades)) {
    const grade = allGrades[gradeNumber];
    const topic = grade.topicMap[topicId];
    if (topic) return topic;
  }
  console.warn(`Argomento ${topicId} non trovato in nessun grado`);
  return null;
};

/**
 * Ottieni statistiche per tutti i gradi
 * @returns {Object} Statistiche aggregare
 */
export const getAllGradesStats = () => {
  const totalTopics = Object.values(allGrades).reduce((sum, grade) => sum + grade.stats.totalTopics, 0);
  const totalTime = Object.values(allGrades).reduce((sum, grade) => sum + grade.stats.estimatedTime, 0);
  
  return {
    grades: Object.keys(allGrades).length,
    totalTopics,
    totalTime,
    topicsByGrade: Object.fromEntries(
      Object.entries(allGrades).map(([grade, data]) => [grade, data.stats.totalTopics])
    )
  };
};

/**
 * Nuclei fondanti comuni
 */
export const NUCLEI = ['numeri', 'spazio_e_figure', 'relazioni_e_funzioni', 'dati_e_previsioni'];

export default allGrades;
