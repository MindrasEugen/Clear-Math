/**
 * Curriculum per Grado 7 - Classe Seconda Media
 * Struttura completa del curriculum per il settimo grado scolastico
 * Basato sulle Indicazioni Nazionali MIM e Quadri INVALSI
 */

import { nucleoNumeri } from './numeri.js';
import { nucleoSpazioEFigure } from './spazio_e_figure.js';
import { nucleoRelazioniEFunzioni } from './relazioni_e_funzioni.js';
import { nucleoDatiEPrevisoni } from './dati_e_previsioni.js';

/**
 * Informazioni base sul Grado 7
 */
export const grade7Info = {
  grade: 7,
  name: 'Grado 7',
  schoolType: 'secondaria_primo_grado',
  className: 'Classe Seconda Media',
  year: 7,
  description: 'Secondo anno della Scuola Secondaria di Primo Grado. Frazioni generatrici, radicali, proporzioni, equiestensione, Teorema di Pitagora, similitudine, proporzionalita diretta e inversa, problema del tre e probabilita classica.',
  nuclei: ['numeri', 'spazio_e_figure', 'relazioni_e_funzioni', 'dati_e_previsioni'],
  prerequisites: ['grado1', 'grado2', 'grado3', 'grado4', 'grado5', 'grado6'],
  learningObjectives: [
    'Trovare la frazione generatrice di un numero decimale',
    'Calcolare e semplificare radici quadrate e radicali',
    'Risolvere proporzioni e applicare le loro proprieta',
    'Calcolare aree di poligoni ed equivalenze',
    'Applicare il Teorema di Pitagora',
    'Riconoscere similitudine tra figure e applicare Talete ed Euclide',
    'Risolvere problemi di proporzionalita diretta e inversa',
    'Calcolare probabilita classiche di eventi'
  ]
};

/**
 * Curriculum completo per Grado 7
 */
export const grade7Curriculum = {
  grade: grade7Info,
  nucleoNumeri,
  nucleoSpazioEFigure,
  nucleoRelazioniEFunzioni,
  nucleoDatiEPrevisoni,
  learningPath: [
    'grado7_numeri_decimali_frazioni',
    'grado7_numeri_radici',
    'grado7_numeri_proporzioni',
    'grado7_spazio_equiestensione',
    'grado7_spazio_pitagora',
    'grado7_spazio_similitudine',
    'grado7_relazioni_proporzionalita_diretta',
    'grado7_relazioni_proporzionalita_inversa',
    'grado7_relazioni_problemi_tre',
    'grado7_dati_eventi_spazio_campionario',
    'grado7_dati_probabilita_classica',
    'grado7_dati_eventi_composti'
  ],
  dependencies: {
    'grado7_numeri_radici': { prerequisites: ['grado7_numeri_decimali_frazioni'], requiredFor: ['grado7_spazio_pitagora'] },
    'grado7_numeri_proporzioni': { prerequisites: ['grado7_numeri_decimali_frazioni'], requiredFor: ['grado7_spazio_similitudine', 'grado7_relazioni_proporzionalita_diretta'] },
    'grado7_spazio_pitagora': { prerequisites: ['grado7_spazio_equiestensione', 'grado7_numeri_radici'], requiredFor: ['grado7_spazio_similitudine'] },
    'grado7_spazio_similitudine': { prerequisites: ['grado7_spazio_pitagora', 'grado7_numeri_proporzioni'], requiredFor: [] },
    'grado7_relazioni_proporzionalita_inversa': { prerequisites: ['grado7_relazioni_proporzionalita_diretta'], requiredFor: ['grado7_relazioni_problemi_tre'] },
    'grado7_relazioni_problemi_tre': { prerequisites: ['grado7_relazioni_proporzionalita_inversa'], requiredFor: [] },
    'grado7_dati_probabilita_classica': { prerequisites: ['grado7_dati_eventi_spazio_campionario'], requiredFor: ['grado7_dati_eventi_composti'] },
    'grado7_dati_eventi_composti': { prerequisites: ['grado7_dati_probabilita_classica'], requiredFor: [] }
  }
};

export const grade7Topics = [
  ...nucleoNumeri.topics,
  ...nucleoSpazioEFigure.topics,
  ...nucleoRelazioniEFunzioni.topics,
  ...nucleoDatiEPrevisoni.topics
];

export const grade7TopicMap = grade7Topics.reduce((map, topic) => {
  map[topic.id] = topic;
  return map;
}, {});

export const getGrade7TopicById = (id) => grade7TopicMap[id];

export const getGrade7TopicsByNucleo = (nucleo) => grade7Topics.filter(topic => topic.nucleo === nucleo);

export const grade7Stats = {
  totalTopics: grade7Topics.length,
  topicsByNucleo: {
    numeri: nucleoNumeri.topics.length,
    spazio_e_figure: nucleoSpazioEFigure.topics.length,
    relazioni_e_funzioni: nucleoRelazioniEFunzioni.topics.length,
    dati_e_previsioni: nucleoDatiEPrevisoni.topics.length
  },
  estimatedTime: 220,
  difficultyDistribution: {
    low: grade7Topics.filter(t => t.difficulty === 'low').length,
    mid: grade7Topics.filter(t => t.difficulty === 'mid').length,
    high: grade7Topics.filter(t => t.difficulty === 'high').length
  }
};

export default grade7Curriculum;
