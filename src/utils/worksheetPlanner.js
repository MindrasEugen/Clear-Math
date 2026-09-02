import { BASE_EXERCISE_COUNT, DIFFICULTY, getExerciseRangeForGrade } from '../data/constants';

/**
 * Calcola il numero di esercizi per ciascun argomento sulla base del total naturale
 * e del range consentito per il grado.
 *
 * Algoritmo:
 * 1. Calcola il conteggio "naturale" per ogni argomento in base alla sua difficoltà
 * 2. Se il totale è dentro il range consentito, ritorna i naturali invariati
 * 3. Altrimenti scala proporzionalmente verso il target più vicino (min o max)
 * 4. Garantisce che ogni argomento riceva almeno 1 esercizio
 * 5. Corregge lo scarto residuo dovuto all'arrotondamento
 *
 * @param {Array<string>} topicIds - Array di topic ID
 * @param {Object} topicDiffs - Oggetto {topicId: difficulty}
 * @param {string} globalDiff - Difficoltà globale di fallback
 * @param {number} grade - Numero del grado (1-13)
 * @returns {Object} Oggetto {topicId: count} con i conteggi finali
 */
export function computeExerciseCounts(topicIds, topicDiffs, globalDiff, grade) {
  // Step 1: Calcola i conteggi naturali per ogni argomento
  const naturalCounts = {};
  let total = 0;

  topicIds.forEach(topicId => {
    const diff = topicDiffs[topicId] || globalDiff || DIFFICULTY.LOW;
    const count = BASE_EXERCISE_COUNT[diff];
    naturalCounts[topicId] = count;
    total += count;
  });

  // Step 3: Recupera il range consentito
  const { min, max } = getExerciseRangeForGrade(grade);

  // Step 4: Se il totale è dentro il range, ritorna i naturali invariati
  if (total >= min && total <= max) {
    return naturalCounts;
  }

  // Step 5: Determina il target (il più vicino tra min e max)
  const target = total < min ? min : max;

  // Step 6: Scala proporzionalmente verso il target
  const scaledCounts = {};
  topicIds.forEach(topicId => {
    const scaled = Math.round((naturalCounts[topicId] / total) * target);
    // Garantisci almeno 1 esercizio per argomento
    scaledCounts[topicId] = Math.max(1, scaled);
  });

  // Step 7: Correggi lo scarto residuo dovuto all'arrotondamento
  let scaledTotal = Object.values(scaledCounts).reduce((sum, count) => sum + count, 0);
  let residue = target - scaledTotal;

  if (residue !== 0) {
    // Correggi scorrendo gli argomenti in ordine
    for (let i = 0; i < topicIds.length && residue !== 0; i++) {
      const topicId = topicIds[i];
      if (residue > 0) {
        // Aggiungi 1
        scaledCounts[topicId]++;
        residue--;
      } else if (residue < 0 && scaledCounts[topicId] > 1) {
        // Riduci di 1 (solo se non scenderebbe sotto 1)
        scaledCounts[topicId]--;
        residue++;
      }
    }
  }

  return scaledCounts;
}
