/**
 * Test per src/utils/cloudProgressMapper.js (progressi scambiati con il server)
 */

import { describe, it, expect } from 'vitest';
import { toProgressPayload, fromProgressPayload } from '../cloudProgressMapper.js';

const baseState = {
  selectedGrade: 3,
  selectedTopics: new Set(['a', 'b']),
  globalDiff: 'low',
  topicDiffs: { a: 'low' },
  studentAnswers: { ex1: '12' },
  recordedExerciseIds: new Set(['ex1', 'ex2']),
  progressStats: null
};

describe('cloudProgressMapper.js', () => {
  describe('toProgressPayload(appState)', () => {
    it('converte i Set in array', () => {
      const payload = toProgressPayload(baseState);
      expect(payload.selectedTopics).toEqual(['a', 'b']);
      expect(payload.recordedExerciseIds).toEqual(['ex1', 'ex2']);
    });

    it('non manda mai un id utente né altri campi', () => {
      const payload = toProgressPayload({ ...baseState, userId: 'u1', exercises: {} });
      expect(Object.keys(payload).sort()).toEqual([
        'globalDiff', 'progressStats', 'recordedExerciseIds', 'selectedGrade',
        'selectedTopics', 'studentAnswers', 'topicDiffs'
      ]);
    });

    it('completa progressStats mancanti con i valori iniziali', () => {
      const payload = toProgressPayload(baseState);
      expect(payload.progressStats).toEqual({
        totalCompleted: 0, totalCorrect: 0, completedToday: 0, correctToday: 0, lastActiveDate: null
      });
    });
  });

  describe('fromProgressPayload(saved)', () => {
    it('restituisce null senza dati', () => {
      expect(fromProgressPayload(null)).toBeNull();
    });

    it('riconverte gli array in Set', () => {
      const state = fromProgressPayload(toProgressPayload(baseState));
      expect(state.selectedTopics).toEqual(new Set(['a', 'b']));
      expect(state.recordedExerciseIds).toEqual(new Set(['ex1', 'ex2']));
      expect(state.selectedGrade).toBe(3);
      expect(state.studentAnswers).toEqual({ ex1: '12' });
    });

    it('usa valori predefiniti per i campi mancanti', () => {
      const state = fromProgressPayload({});
      expect(state.selectedGrade).toBe(1);
      expect(state.globalDiff).toBe('low');
      expect(state.selectedTopics.size).toBe(0);
      expect(state.progressStats.totalCompleted).toBe(0);
    });
  });
});
