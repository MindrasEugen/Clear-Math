/**
 * Test per src/utils/progressStorage.js (progressi nel browser separati per ospite e account)
 */

import { describe, it, expect, beforeEach } from 'vitest';
import {
  GUEST_SCOPE,
  userScope,
  defaultSnapshot,
  readSnapshot,
  writeSnapshot,
  removeSnapshot,
  hasProgress,
  withTodayReset
} from '../progressStorage.js';

/** localStorage finto, in memoria */
function createStorage() {
  const data = new Map();
  return {
    getItem: (key) => (data.has(key) ? data.get(key) : null),
    setItem: (key, value) => data.set(key, String(value)),
    removeItem: (key) => data.delete(key),
    keys: () => [...data.keys()]
  };
}

const snapshotOf = (overrides) => ({ ...defaultSnapshot(), ...overrides });

describe('progressStorage.js', () => {
  let storage;
  beforeEach(() => {
    storage = createStorage();
  });

  it('browser vuoto: nessun progresso né per l\'ospite né per un account', () => {
    expect(readSnapshot(storage, GUEST_SCOPE)).toBeNull();
    expect(readSnapshot(storage, userScope('a'))).toBeNull();
  });

  it('l\'ospite usa le chiavi di sempre (i progressi già salvati restano validi)', () => {
    storage.setItem('selectedGrade', '4');
    storage.setItem('progressStats', JSON.stringify({ totalCompleted: 7, lastActiveDate: 'x' }));
    storage.setItem('studentAnswers', JSON.stringify({ ex1: '12' }));

    const snapshot = readSnapshot(storage, GUEST_SCOPE);
    expect(snapshot.selectedGrade).toBe(4);
    expect(snapshot.progressStats.totalCompleted).toBe(7);
    expect(snapshot.progressStats.totalCorrect).toBe(0);
    expect(snapshot.studentAnswers).toEqual({ ex1: '12' });
    expect(snapshot.selectedTopics).toEqual([]);
  });

  it('scrittura e lettura dell\'ospite tornano uguali', () => {
    const snapshot = snapshotOf({ selectedGrade: 5, selectedTopics: ['t1'], topicDiffs: { t1: 'high' } });
    writeSnapshot(storage, GUEST_SCOPE, snapshot);
    expect(readSnapshot(storage, GUEST_SCOPE)).toEqual(snapshot);
  });

  it('due account e l\'ospite non si vedono a vicenda', () => {
    writeSnapshot(storage, GUEST_SCOPE, snapshotOf({ selectedGrade: 2 }));
    writeSnapshot(storage, userScope('a'), snapshotOf({ selectedGrade: 7 }));

    expect(readSnapshot(storage, userScope('b'))).toBeNull();
    expect(readSnapshot(storage, userScope('a')).selectedGrade).toBe(7);
    expect(readSnapshot(storage, GUEST_SCOPE).selectedGrade).toBe(2);
  });

  it('cancellare un account non tocca l\'ospite né gli altri account', () => {
    writeSnapshot(storage, GUEST_SCOPE, snapshotOf({ selectedGrade: 2 }));
    writeSnapshot(storage, userScope('a'), snapshotOf({ selectedGrade: 7 }));
    writeSnapshot(storage, userScope('b'), snapshotOf({ selectedGrade: 9 }));

    removeSnapshot(storage, userScope('a'));
    expect(readSnapshot(storage, userScope('a'))).toBeNull();
    expect(readSnapshot(storage, userScope('b')).selectedGrade).toBe(9);
    expect(readSnapshot(storage, GUEST_SCOPE).selectedGrade).toBe(2);
  });

  it('cancellare l\'ospite toglie tutte le sue chiavi e lascia gli account', () => {
    writeSnapshot(storage, GUEST_SCOPE, snapshotOf({ selectedGrade: 2 }));
    writeSnapshot(storage, userScope('a'), snapshotOf({ selectedGrade: 7 }));
    removeSnapshot(storage, GUEST_SCOPE);
    expect(readSnapshot(storage, GUEST_SCOPE)).toBeNull();
    expect(storage.keys()).toEqual(['clearmath:user:a']);
  });

  it('JSON rovinato nel browser: si ignora senza errori', () => {
    storage.setItem('studentAnswers', '{rotto');
    storage.setItem('clearmath:user:a', '{rotto');
    expect(readSnapshot(storage, GUEST_SCOPE).studentAnswers).toEqual({});
    expect(readSnapshot(storage, userScope('a'))).toBeNull();
  });

  describe('hasProgress', () => {
    it('falso per nessun dato o solo grado e difficoltà', () => {
      expect(hasProgress(null)).toBe(false);
      expect(hasProgress(snapshotOf({ selectedGrade: 6, globalDiff: 'high' }))).toBe(false);
    });

    it('vero con esercizi conteggiati o risposte scritte', () => {
      expect(hasProgress(snapshotOf({ recordedExerciseIds: ['e1'] }))).toBe(true);
      expect(hasProgress(snapshotOf({ studentAnswers: { e1: '3' } }))).toBe(true);
      const stats = { ...defaultSnapshot().progressStats, totalCompleted: 1 };
      expect(hasProgress(snapshotOf({ progressStats: stats }))).toBe(true);
    });
  });

  describe('withTodayReset', () => {
    const stats = { totalCompleted: 5, totalCorrect: 4, completedToday: 3, correctToday: 2, lastActiveDate: '17/12/2026' };

    it('stesso giorno: invariato', () => {
      expect(withTodayReset(stats, '17/12/2026')).toBe(stats);
    });

    it('giorno nuovo: azzera solo i contatori di oggi', () => {
      expect(withTodayReset(stats, '18/12/2026')).toEqual({
        totalCompleted: 5, totalCorrect: 4, completedToday: 0, correctToday: 0, lastActiveDate: '18/12/2026'
      });
    });
  });
});
