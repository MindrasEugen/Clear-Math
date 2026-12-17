/**
 * Validazione delle risposte inserite dallo studente
 * Confronto "best effort" tra risposta inserita e risposta attesa dal generatore
 */

/** Rimuove "circa", che indica un'approssimazione. */
function stripCirca(value) {
  return value.replace(/\bcirca\s+/g, '');
}

/** Uniforma le unità nei contesti numerici, senza cambiare nomi come x2 o F2. */
function normalizeUnits(value) {
  return value
    .replace(/(\d\s*)(km|cm|dm|mm|m)([23])\b/g,
      (_, prefix, unit, power) => `${prefix}${unit}${power === '2' ? '²' : '³'}`)
    .replace(/€\s*(\d+(?:[.,]\d+)?)/g, '$1 euro')
    .replace(/\s*€/g, ' euro')
    .replace(/\blitr[io]\b/g, 'l')
    // Uno spazio facoltativo tra numero e unità non cambia la misura.
    .replace(/(\d)\s*(mm|cm|dm|km|m)([²³])/g, '$1 $2$3')
    .replace(/(\d)\s*(mm|cm|dm|km|m|hg|kg|mg|g|ml|cl|dl|l|euro|%|°c|°)(?![a-z²³\d])/g, '$1 $2')
    .replace(/(\d)\s*(ore|minuti|min|secondi|giorni|pagine|milioni)\b/g, '$1 $2');
}

/**
 * Rimuove gli zeri decimali finali, conservando quelli iniziali.
 * Le risposte attese dei generatori non usano mai il punto come separatore delle migliaia
 * (scrivono 2000, non 2.000): un numero come 6.375 è sempre un decimale.
 * Se un generatore scrivesse 2.000, questa funzione lo leggerebbe come 2.
 */
function trimDecimalZeros(value) {
  return value.replace(/\d+\.\d+/g, (number) => number.replace(/0+$/, '').replace(/\.$/, ''));
}

/** Rimuove gli spazi intorno ai simboli matematici. */
function compactSymbols(value) {
  return value.replace(/\s*([=<>≤≥≠+±():/^·-])\s*/g, '$1');
}

/** Uniforma i segni di moltiplicazione tra cifre alla x dei generatori. */
function normalizeMultiplication(value) {
  return value.replace(/(?<=\d)\s*[×*x]\s*(?=\d)/g, ' x ');
}

/**
 * Normalizza una stringa per il confronto, nell'ordine: accenti e apostrofi,
 * maiuscole e spazi, "circa", unità, eventuale virgola decimale, spazi dopo
 * le virgole, zeri decimali finali, spazi intorno ai simboli e moltiplicazioni.
 * Gli accenti sono ignorati perché i generatori possono ometterli.
 *
 * @param {string} value
 * @param {boolean} decimalComma
 * @returns {string}
 */
function normalize(value, decimalComma = false) {
  let result = String(value ?? '')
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
    .replace(/\s+/g, ' ');

  result = stripCirca(result);
  result = normalizeUnits(result);
  // La seconda interpretazione conserva le virgole degli elenchi e converte solo quelle fra cifre.
  if (decimalComma) result = result.replace(/(?<=\d),(?=\d)/g, '.');
  result = result.replace(/,\s*/g, ', ');
  result = trimDecimalZeros(result);
  result = compactSymbols(result);
  result = normalizeMultiplication(result);
  return result.trim();
}

/** Consente di omettere l'unità solo quando l'atteso contiene un numero e una sola unità. */
function matchesOptionalUnit(actual, expected) {
  const units = 'mm|cm|dm|m|km|mm²|cm²|dm²|m²|km²|mm³|cm³|dm³|m³|km³';
  const otherUnits = 'g|hg|kg|mg|l|ml|cl|dl|euro|%|°|°c|ore|minuti|min|secondi|giorni|pagine|milioni';
  const match = expected.match(new RegExp(`^(-?\\d+(?:\\.\\d+)?)\\s*(?:${units}|${otherUnits})$`));
  return match !== null && actual === match[1];
}

/** Confronta gli elenchi di soluzioni come insiemi con ripetizioni. */
function matchesSolutions(actual, expected) {
  const expectedParts = expected.split(',').map(part => normalize(part));
  if (expectedParts.length < 2 || !expectedParts.every(part => /^[a-z]=[^=,\s]+$/.test(part))) {
    return false;
  }
  const actualParts = actual.split(',').map(part => normalize(part));
  if (actualParts.length !== expectedParts.length) return false;
  actualParts.sort();
  expectedParts.sort();
  return actualParts.every((part, index) => part === expectedParts[index]);
}

/**
 * Verifica se la risposta inserita dallo studente corrisponde alla risposta attesa
 * dell'esercizio. Il confronto è normalizzato e tollera la virgola decimale,
 * l'omissione dell'unità, "circa" e gli spazi intorno ai simboli.
 * Un'unità diversa da quella attesa resta sbagliata.
 *
 * @param {string} userAnswer - Risposta inserita dallo studente
 * @param {Object} exercise - Esercizio con struttura { answer: { value } }
 * @returns {boolean}
 */
export function isAnswerCorrect(userAnswer, exercise) {
  if (!userAnswer || !String(userAnswer).trim()) return false;
  if (!exercise || !exercise.answer || exercise.answer.value === null
    || exercise.answer.value === undefined) {
    return false;
  }
  const expected = normalize(exercise.answer.value);
  const interpretations = [normalize(userAnswer), normalize(userAnswer, true)];
  return interpretations.some((actual) => actual === expected
    || matchesOptionalUnit(actual, expected)
    || matchesSolutions(actual, expected));
}

export default { isAnswerCorrect };
