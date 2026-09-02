/**
 * Test per src/utils/cloudProgressMapper.js
 */

import { describe, it, expect } from 'vitest';
import { toCloudRow, fromCloudRow } from '../cloudProgressMapper.js';

describe('cloudProgressMapper.js', () => {
  describe('toCloudRow(appState)', () => {
    it('converte selectedTopics (Set) in array', () => {
      const row = toCloudRow({
        userId: 'u1',
        selectedGrade: 3,
        selectedTopics: new Set(['a', 'b']),
        globalDiff: 'low',
        topicDiffs: { a: 'low' },
        studentAnswers: {},
        recordedExerciseIds: new Set(),
        progressStats: null
      });
      expect(row.selected_topics).toEqual(['a', 'b']);
      expect(Array.isArray(row.selected_topics)).toBe(true);
    });

    it('converte recordedExerciseIds (Set) in array', () => {
      const row = toCloudRow({
        userId: 'u1',
        selectedGrade: 1,
        selectedTopics: new Set(),
        globalDiff: 'low',
        topicDiffs: {},
        studentAnswers: {},
        recordedExerciseIds: new Set(['ex1', 'ex2']),
        progressStats: null
      });
      expect(row.recorded_exercise_ids).toEqual(['ex1', 'ex2']);
    });

    it('include user_id, selected_grade e global_diff passati', () => {
      const row = toCloudRow({
        userId: 'user-123',
        selectedGrade: 9,
        selectedTopics: new Set(),
        globalDiff: 'high',
        topicDiffs: {},
        studentAnswers: {},
        recordedExerciseIds: new Set(),
        progressStats: null
      });
      expect(row.user_id).toBe('user-123');
      expect(row.selected_grade).toBe(9);
      expect(row.global_diff).toBe('high');
    });

    it('non include exercises ne studentData', () => {
      const row = toCloudRow({
        userId: 'u1',
        selectedGrade: 1,
        selectedTopics: new Set(),
        globalDiff: 'low',
        topicDiffs: {},
        studentAnswers: {},
        recordedExerciseIds: new Set(),
        progressStats: null,
        exercises: { topicA: [{ id: 'ex1' }] },
        studentData: { name: 'Mario' }
      });
      expect(row.exercises).toBeUndefined();
      expect(row.studentData).toBeUndefined();
    });

    it('usa un default sensato per progressStats mancante', () => {
      const row = toCloudRow({
        userId: 'u1',
        selectedGrade: 1,
        selectedTopics: new Set(),
        globalDiff: 'low',
        topicDiffs: {},
        studentAnswers: {},
        recordedExerciseIds: new Set(),
        progressStats: null
      });
      expect(row.progress_stats).toEqual({
        totalCompleted: 0,
        totalCorrect: 0,
        completedToday: 0,
        correctToday: 0,
        lastActiveDate: null
      });
    });
  });

  describe('fromCloudRow(row)', () => {
    it('restituisce null per riga null/undefined', () => {
      expect(fromCloudRow(null)).toBeNull();
      expect(fromCloudRow(undefined)).toBeNull();
    });

    it('converte selected_topics (array) in Set', () => {
      const state = fromCloudRow({ selected_topics: ['a', 'b'] });
      expect(state.selectedTopics).toBeInstanceOf(Set);
      expect(Array.from(state.selectedTopics)).toEqual(['a', 'b']);
    });

    it('converte recorded_exercise_ids (array) in Set', () => {
      const state = fromCloudRow({ recorded_exercise_ids: ['ex1'] });
      expect(state.recordedExerciseIds).toBeInstanceOf(Set);
      expect(Array.from(state.recordedExerciseIds)).toEqual(['ex1']);
    });

    it('applica default per colonne mancanti/null (riga appena creata)', () => {
      const state = fromCloudRow({
        selected_grade: null,
        selected_topics: null,
        global_diff: null,
        topic_diffs: null,
        student_answers: null,
        recorded_exercise_ids: null,
        progress_stats: null
      });
      expect(state.selectedGrade).toBe(1);
      expect(state.selectedTopics).toEqual(new Set());
      expect(state.globalDiff).toBe('low');
      expect(state.topicDiffs).toEqual({});
      expect(state.studentAnswers).toEqual({});
      expect(state.recordedExerciseIds).toEqual(new Set());
      expect(state.progressStats).toEqual({
        totalCompleted: 0,
        totalCorrect: 0,
        completedToday: 0,
        correctToday: 0,
        lastActiveDate: null
      });
    });
  });

  describe('round-trip toCloudRow -> fromCloudRow', () => {
    it('ricostruisce uno stato equivalente per un caso realistico', () => {
      const original = {
        userId: 'u1',
        selectedGrade: 6,
        selectedTopics: new Set(['grado6_numeri_frazioni', 'grado6_numeri_potenze']),
        globalDiff: 'mid',
        topicDiffs: { grado6_numeri_frazioni: 'mid', grado6_numeri_potenze: 'high' },
        studentAnswers: { ex1: '42' },
        recordedExerciseIds: new Set(['ex1']),
        progressStats: {
          totalCompleted: 10,
          totalCorrect: 8,
          completedToday: 2,
          correctToday: 2,
          lastActiveDate: '01/09/2026'
        }
      };

      const roundTripped = fromCloudRow(toCloudRow(original));

      expect(roundTripped.selectedGrade).toBe(original.selectedGrade);
      expect(roundTripped.selectedTopics).toEqual(original.selectedTopics);
      expect(roundTripped.globalDiff).toBe(original.globalDiff);
      expect(roundTripped.topicDiffs).toEqual(original.topicDiffs);
      expect(roundTripped.studentAnswers).toEqual(original.studentAnswers);
      expect(roundTripped.recordedExerciseIds).toEqual(original.recordedExerciseIds);
      expect(roundTripped.progressStats).toEqual(original.progressStats);
    });
  });
});
