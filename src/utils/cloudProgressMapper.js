/**
 * Conversioni pure tra lo stato di AppContext (in memoria, con Set) e la riga
 * Postgres di "AAA1_user_progress" (JSON-serializzabile, con array).
 * Isolate qui per essere testabili senza mockare il client Supabase.
 */

const DEFAULT_PROGRESS_STATS = {
  totalCompleted: 0,
  totalCorrect: 0,
  completedToday: 0,
  correctToday: 0,
  lastActiveDate: null
};

/**
 * @param {{
 *   userId: string,
 *   selectedGrade: number,
 *   selectedTopics: Set<string>,
 *   globalDiff: string,
 *   topicDiffs: Record<string, string>,
 *   studentAnswers: Record<string, string>,
 *   recordedExerciseIds: Set<string>,
 *   progressStats: object
 * }} appState
 */
export function toCloudRow(appState) {
  return {
    user_id: appState.userId,
    selected_grade: appState.selectedGrade,
    selected_topics: Array.from(appState.selectedTopics ?? []),
    global_diff: appState.globalDiff,
    topic_diffs: appState.topicDiffs ?? {},
    student_answers: appState.studentAnswers ?? {},
    recorded_exercise_ids: Array.from(appState.recordedExerciseIds ?? []),
    progress_stats: appState.progressStats ?? DEFAULT_PROGRESS_STATS
  };
}

/**
 * @param {object} row Riga letta da "AAA1_user_progress"
 */
export function fromCloudRow(row) {
  if (!row) return null;
  return {
    selectedGrade: row.selected_grade ?? 1,
    selectedTopics: new Set(row.selected_topics ?? []),
    globalDiff: row.global_diff ?? 'low',
    topicDiffs: row.topic_diffs ?? {},
    studentAnswers: row.student_answers ?? {},
    recordedExerciseIds: new Set(row.recorded_exercise_ids ?? []),
    progressStats: row.progress_stats ?? DEFAULT_PROGRESS_STATS
  };
}
