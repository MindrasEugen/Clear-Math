/**
 * Generatore pseudo-random Linear Congruential Generator (LCG)
 * Usato per generare esercizi ripetibili
 */

let randomSeed = 1;

/**
 * Genera un numero casuale tra min e max (inclusi)
 *
 * Nota: il range e ricavato scalando l'intero a 32 bit generato (usando i bit
 * piu significativi), non con l'operatore modulo. I bit meno significativi di
 * un LCG hanno periodi molto piu corti di quelli piu significativi: usarli
 * direttamente con `% range` (specialmente per range piccoli e potenze di 2,
 * frequenti nei generatori di esercizi) puo far collassare la sequenza in
 * cicli cortissimi (es. solo 2 valori alternati), indipendentemente dal seed.
 */
export function randomInt(min, max) {
  randomSeed = (randomSeed * 1664525 + 1013904223) >>> 0;
  const range = max - min + 1;
  return min + Math.floor((randomSeed / 4294967296) * range);
}

/**
 * Resetta il seed con un valore basato sul tempo corrente
 */
export function resetRandomSeed() {
  randomSeed = (Date.now() * Math.random() * 99999) >>> 0 || 1;
}

/**
 * Imposta manualmente il seed
 */
export function setRandomSeed(seed) {
  randomSeed = seed;
}

/**
 * Genera un numero float casuale tra 0 e 1
 */
export function randomFloat() {
  return randomInt(0, 10000) / 10000;
}

/**
 * Sceglie un elemento casuale da un array
 */
export function randomChoice(array) {
  if (array.length === 0) return null;
  return array[randomInt(0, array.length - 1)];
}

/**
 * Mescola un array (shuffle)
 */
export function shuffleArray(array) {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = randomInt(0, i);
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

/**
 * Genera un ID univoco
 */
export function generateId(prefix = 'ex') {
  return `${prefix}-${Date.now()}-${randomInt(0, 9999)}`;
}
