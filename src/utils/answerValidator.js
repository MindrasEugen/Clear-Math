/**
 * Validazione delle risposte inserite dallo studente
 * Confronto "best effort" tra risposta inserita e risposta attesa dal generatore
 */

/**
 * Normalizza una stringa per il confronto: minuscolo, senza accenti,
 * apostrofi tipografici uniformati, spazi ridotti, trim.
 *
 * Gli accenti vengono ignorati perché "unità" e "unita" devono valere
 * entrambe: lo studente può scriverle in tutti e due i modi, e alcune
 * risposte attese dei generatori sono scritte senza accento.
 *
 * @param {string} value
 * @returns {string}
 */
function normalize(value) {
  return String(value ?? '')
    // NFD separa la lettera dal suo accento (à → a + accento), poi togliamo
    // l'accento SOLO se segue una lettera: anche simboli come ≠ o ∉ si
    // scompongono (= + barra), e senza questo limite ≠ diventerebbe =.
    // NFC alla fine ricompone i simboli rimasti.
    .normalize('NFD')
    .replace(/([a-z])[̀-ͯ]+/gi, '$1')
    .normalize('NFC')
    // la tastiera del telefono spesso inserisce ’ al posto di '
    .replace(/[‘’]/g, "'")
    .toLowerCase()
    .trim()
    .replace(/\s+/g, ' ')
    .replace(/,\s*/g, ', ');
}

/**
 * Verifica se la risposta inserita dallo studente corrisponde alla risposta attesa
 * dell'esercizio. Il confronto e normalizzato (case-insensitive, spazi ridotti)
 * ma esatto sul contenuto, coerentemente con il formato di `exercise.answer.value`.
 *
 * @param {string} userAnswer - Risposta inserita dallo studente
 * @param {Object} exercise - Esercizio con struttura { answer: { value } }
 * @returns {boolean}
 */
export function isAnswerCorrect(userAnswer, exercise) {
  if (!userAnswer || !String(userAnswer).trim()) return false;
  if (!exercise || !exercise.answer || exercise.answer.value === null || exercise.answer.value === undefined) {
    return false;
  }
  return normalize(userAnswer) === normalize(exercise.answer.value);
}

export default { isAnswerCorrect };
