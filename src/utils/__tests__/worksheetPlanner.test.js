import { describe, it, expect } from 'vitest';
import { computeExerciseCounts } from '../worksheetPlanner';
import { DIFFICULTY } from '../../data/constants';

describe('worksheetPlanner - computeExerciseCounts', () => {
  // Test 1: Totale naturale dentro il range → conteggi invariati
  it('should return natural counts when total is within range', () => {
    // Grado 9-13: range [20, 30]
    // 4 argomenti: LOW(6) + MID(5) + HIGH(4) + LOW(6) = 21 (dentro range)
    const topicIds = ['topic1', 'topic2', 'topic3', 'topic4'];
    const topicDiffs = {
      topic1: DIFFICULTY.LOW,      // 6
      topic2: DIFFICULTY.MID,      // 5
      topic3: DIFFICULTY.HIGH,     // 4
      topic4: DIFFICULTY.LOW       // 6
    };
    const globalDiff = DIFFICULTY.LOW;
    const grade = 10; // Grado 9-13

    const result = computeExerciseCounts(topicIds, topicDiffs, globalDiff, grade);

    expect(result.topic1).toBe(6);
    expect(result.topic2).toBe(5);
    expect(result.topic3).toBe(4);
    expect(result.topic4).toBe(6);
    expect(result.topic1 + result.topic2 + result.topic3 + result.topic4).toBe(21);
  });

  // Test 2: Totale naturale SOTTO il minimo → scala verso l'alto
  it('should scale up when total is below minimum', () => {
    // Grado 13: range [20, 30]
    // 2 argomenti: LOW(6) + LOW(6) = 12 (SOTTO min 20)
    const topicIds = ['topic1', 'topic2'];
    const topicDiffs = {
      topic1: DIFFICULTY.LOW,
      topic2: DIFFICULTY.LOW
    };
    const globalDiff = DIFFICULTY.LOW;
    const grade = 13;

    const result = computeExerciseCounts(topicIds, topicDiffs, globalDiff, grade);

    const total = result.topic1 + result.topic2;
    expect(total).toBe(20); // Deve essere esattamente il minimo
    expect(result.topic1).toBeGreaterThanOrEqual(1);
    expect(result.topic2).toBeGreaterThanOrEqual(1);
  });

  // Test 3: Totale naturale SOPRA il massimo → scala verso il basso
  it('should scale down when total is above maximum', () => {
    // Grado 1-5: range [10, 15]
    // 10 argomenti: 10 * LOW(6) = 60 (SOPRA max 15)
    const topicIds = Array.from({ length: 10 }, (_, i) => `topic${i + 1}`);
    const topicDiffs = {};
    topicIds.forEach(id => {
      topicDiffs[id] = DIFFICULTY.LOW;
    });
    const globalDiff = DIFFICULTY.LOW;
    const grade = 1; // Grado 1-5

    const result = computeExerciseCounts(topicIds, topicDiffs, globalDiff, grade);

    const total = Object.values(result).reduce((sum, count) => sum + count, 0);
    expect(total).toBe(15); // Deve essere esattamente il massimo
    topicIds.forEach(id => {
      expect(result[id]).toBeGreaterThanOrEqual(1); // Nessun argomento a 0
    });
  });

  // Test 4: Un solo argomento con range alto
  it('should handle single topic with high range', () => {
    // Grado 13: range [20, 30]
    // 1 argomento: LOW(6) = 6 (SOTTO min 20)
    // Quel singolo argomento deve ricevere tutti i 20 esercizi
    const topicIds = ['topic1'];
    const topicDiffs = {
      topic1: DIFFICULTY.LOW
    };
    const globalDiff = DIFFICULTY.LOW;
    const grade = 13;

    const result = computeExerciseCounts(topicIds, topicDiffs, globalDiff, grade);

    expect(result.topic1).toBe(20); // Riceve il minimo richiesto
  });

  // Test 5: Mix di difficoltà, totale sotto minimo
  it('should preserve proportions when scaling up with mixed difficulties', () => {
    // Grado 9-13: range [20, 30]
    // 3 argomenti: LOW(6) + MID(5) + HIGH(4) = 15 (SOTTO min 20)
    // Le proporzioni dovrebbero essere mantenute nello scaling
    const topicIds = ['easy', 'medium', 'hard'];
    const topicDiffs = {
      easy: DIFFICULTY.LOW,      // 6
      medium: DIFFICULTY.MID,    // 5
      hard: DIFFICULTY.HIGH      // 4
    };
    const globalDiff = DIFFICULTY.LOW;
    const grade = 10;

    const result = computeExerciseCounts(topicIds, topicDiffs, globalDiff, grade);

    const total = result.easy + result.medium + result.hard;
    expect(total).toBe(20);
    // easy dovrebbe ricevere circa il 40% (6/15), medium ~33% (5/15), hard ~27% (4/15)
    // Dopo scaling a 20: easy ~8, medium ~7, hard ~5
    expect(result.easy).toBeGreaterThan(result.medium);
    expect(result.medium).toBeGreaterThan(result.hard);
  });

  // Test 6: Global difficulty fallback
  it('should use global difficulty when topic difficulty is not set', () => {
    // Grado 9-13: range [20, 30]
    // 2 argomenti senza difficoltà specifica, usa globalDiff HIGH
    // HIGH(4) + HIGH(4) = 8 (SOTTO min 20)
    const topicIds = ['topic1', 'topic2'];
    const topicDiffs = {}; // Nessuna difficoltà specifica
    const globalDiff = DIFFICULTY.HIGH; // Fallback
    const grade = 10;

    const result = computeExerciseCounts(topicIds, topicDiffs, globalDiff, grade);

    const total = result.topic1 + result.topic2;
    expect(total).toBe(20); // Scala fino al minimo
  });

  // Test 7: Edge case: Grado Primaria con molti argomenti
  it('should handle primary grade with many topics', () => {
    // Grado 1: range [10, 15]
    // 8 argomenti: 8 * LOW(6) = 48 (SOPRA max 15)
    const topicIds = Array.from({ length: 8 }, (_, i) => `topic${i + 1}`);
    const topicDiffs = {};
    topicIds.forEach(id => {
      topicDiffs[id] = DIFFICULTY.LOW;
    });
    const globalDiff = DIFFICULTY.LOW;
    const grade = 3; // Primaria

    const result = computeExerciseCounts(topicIds, topicDiffs, globalDiff, grade);

    const total = Object.values(result).reduce((sum, count) => sum + count, 0);
    expect(total).toBe(15); // Scala fino al massimo
    topicIds.forEach(id => {
      expect(result[id]).toBeGreaterThanOrEqual(1);
    });
  });
});
