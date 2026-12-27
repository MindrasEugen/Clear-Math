/**
 * Costruzione unica degli esercizi e calcolo della loro identità (Tappa 19, ADR 0013).
 *
 * Prima ogni file dei generatori aveva la sua copia di makeExercise, con piccole differenze
 * (tempo stimato, punti, tipo predefinito). Ora c'è una sola funzione, e ogni file ne crea la
 * sua versione con createExerciseFactory, dichiarando solo le differenze.
 *
 * Identità di un esercizio, tre livelli distinti:
 * - templateKey (+ templateVersion, family): il modello didattico, cioè la variante del generatore;
 * - instanceFingerprint: l'istanza matematica, impronta di templateKey + params (i numeri e le
 *   scelte che definiscono l'esercizio). Due esercizi con la stessa impronta sono lo stesso
 *   esercizio, anche se il testo è stato corretto nel frattempo;
 * - contentHash: la versione del testo presentato (domanda, opzioni, risposta), HTML compreso.
 *   Una correzione di un accento cambia solo questo.
 *
 * L'identità resta nel server (dentro metadata, che non arriva al browser: vedi publicExercise.js).
 * L'id dell'esercizio in una scheda resta un UUID casuale (worksheetService.js): due esercizi uguali
 * nella stessa scheda devono avere risposte separate (ADR 0022).
 */
import { createHash } from 'node:crypto';
import { randomInt } from './random.js';
import { DIFFICULTY } from '../data/constants.js';

/**
 * Trasforma un valore in testo JSON "canonico": le chiavi degli oggetti in ordine alfabetico,
 * così lo stesso contenuto dà sempre lo stesso testo (e quindi la stessa impronta).
 * Gli array restano nell'ordine dato: se l'ordine non conta, va ordinato prima.
 *
 * @param {unknown} value numeri, stringhe, booleani, null, array e oggetti semplici
 * @returns {string}
 */
export function canonicalJson(value) {
  if (value === null || typeof value === 'string' || typeof value === 'boolean') {
    return JSON.stringify(value);
  }
  if (typeof value === 'number') {
    // NaN e Infinity in JSON diventerebbero null: due esercizi diversi avrebbero la stessa impronta
    if (!Number.isFinite(value)) throw new Error(`Numero non valido nei parametri: ${value}`);
    return JSON.stringify(value);
  }
  if (Array.isArray(value)) {
    return `[${value.map(canonicalJson).join(',')}]`;
  }
  if (typeof value === 'object') {
    const keys = Object.keys(value).filter((key) => value[key] !== undefined).sort();
    return `{${keys.map((key) => `${JSON.stringify(key)}:${canonicalJson(value[key])}`).join(',')}}`;
  }
  throw new Error(`Valore non ammesso nei parametri: ${typeof value}`);
}

/**
 * Impronta SHA-256 (64 caratteri esadecimali) di un testo.
 * @param {string} text
 * @returns {string}
 */
export function sha256(text) {
  return createHash('sha256').update(text, 'utf8').digest('hex');
}

/**
 * Impronta dell'istanza matematica: dipende solo dal modello e dai suoi parametri.
 * @param {string} templateKey
 * @param {object} params
 * @returns {string}
 */
export function instanceFingerprintOf(templateKey, params) {
  return sha256(canonicalJson({ templateKey, params }));
}

/**
 * Impronta del testo presentato. Le opzioni sono ordinate per testo: il loro ordine a schermo
 * viene dal mescolamento e non cambia il contenuto.
 *
 * @param {{ question: string, answer: object, options?: Array<{ label: unknown, correct?: boolean }> }} content
 * @returns {string}
 */
export function contentHashOf({ question, answer, options }) {
  const sortedOptions = Array.isArray(options)
    ? options
        .map((option) => ({ label: String(option.label), correct: Boolean(option.correct) }))
        .sort((a, b) => (a.label < b.label ? -1 : a.label > b.label ? 1 : Number(a.correct) - Number(b.correct)))
    : null;
  return sha256(canonicalJson({ question, answer, options: sortedOptions }));
}

/**
 * Crea la funzione makeExercise di un file dei generatori.
 *
 * @param {object} [defaults] le differenze tra i file, prima scritte in ogni copia
 * @param {number} [defaults.estimatedTime=3] minuti stimati
 * @param {[number, number, number]} [defaults.points=[2, 3, 4]] punti per difficoltà bassa, media, alta
 * @param {string} [defaults.type='aperta'] tipo predefinito dell'esercizio
 * @returns {(topicId: string, i: number, fields: object) => object}
 */
export function createExerciseFactory({ estimatedTime = 3, points = [2, 3, 4], type: defaultType = 'aperta' } = {}) {
  /**
   * @param {string} topicId
   * @param {number} i posizione nell'elenco generato
   * @param {object} fields
   * @param {string} fields.question
   * @param {unknown} fields.answer valore della risposta
   * @param {string} fields.difficulty
   * @param {string[]} [fields.hints]
   * @param {string} [fields.type] tipo dell'esercizio; con le opzioni diventa sempre 'multipla'
   * @param {string} [fields.answerType='string'] tipo della risposta; con le opzioni 'multiple_choice'
   * @param {Array<{ id: unknown, label: unknown, correct: boolean }>} [fields.options] scelte multiple
   * @param {string} fields.generator nome della funzione che ha generato l'esercizio
   * @param {number} [fields.estimatedTime] minuti stimati, se diversi da quelli del file
   * @param {[number, number, number]} [fields.points] punti per difficoltà, se diversi da quelli del file
   * @param {{ key: string, version?: number, family?: string, params?: object }} [fields.template]
   *   identità della variante (Tappa 19); senza params l'esercizio non ha impronta d'istanza
   */
  return function makeExercise(topicId, i, {
    question,
    answer,
    difficulty,
    hints,
    type = defaultType,
    answerType = 'string',
    options,
    generator,
    estimatedTime: exerciseTime = estimatedTime,
    points: exercisePoints = points,
    template
  }) {
    const hasOptions = Array.isArray(options);
    const exercise = {
      id: `exercise_${topicId}_${i}_${Date.now()}`,
      topicId,
      type: hasOptions ? 'multipla' : type,
      question,
      answer: { type: hasOptions ? 'multiple_choice' : answerType, value: answer },
      difficulty,
      points: difficulty === DIFFICULTY.LOW
        ? exercisePoints[0]
        : difficulty === DIFFICULTY.MID ? exercisePoints[1] : exercisePoints[2],
      estimatedTime: exerciseTime,
      hints: hints || [],
      solution: `La risposta corretta è: ${answer}`,
      metadata: {
        author: 'ClearMath Generator',
        createdAt: new Date().toISOString(),
        generator,
        // Numero casuale come nelle copie di prima: tenerlo lascia identica la sequenza del seme
        seed: randomInt(1000, 9999),
        ...identityOf(template, { question, answer: { value: answer }, options })
      }
    };
    if (hasOptions) exercise.options = options;
    return exercise;
  };
}

/**
 * Campi d'identità da mettere in metadata.
 * @param {{ key: string, version?: number, family?: string, params?: object } | undefined} template
 * @param {{ question: string, answer: object, options?: Array }} content
 */
export function identityOf(template, content) {
  const identity = {
    templateKey: null,
    templateVersion: null,
    family: null,
    params: null,
    instanceFingerprint: null,
    contentHash: contentHashOf(content)
  };
  if (!template) return identity;
  if (typeof template.key !== 'string' || template.key === '') {
    throw new Error('Il template di un esercizio deve avere una key');
  }
  identity.templateKey = template.key;
  identity.templateVersion = template.version ?? 1;
  identity.family = template.family ?? null;
  if (template.params !== undefined) {
    identity.params = template.params;
    identity.instanceFingerprint = instanceFingerprintOf(template.key, template.params);
  }
  return identity;
}
