/**
 * Conversioni pure tra lo stato di AppContext (in memoria, con Set) e i progressi
 * scambiati con il server (GET/PUT /api/progress, JSON con array).
 * Isolate qui per essere testabili senza server.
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
 *   selectedGrade: number,
 *   selectedTopics: Set<string>,
 *   globalDiff: string,
 *   topicDiffs: Record<string, string>,
 *   studentAnswers: Record<string, string>,
 *   recordedExerciseIds: Set<string>,
 *   progressStats: object
 * }} appState
 */
export function toProgressPayload(appState) {
  return {
    selectedGrade: appState.selectedGrade,
    selectedTopics: Array.from(appState.selectedTopics ?? []),
    globalDiff: appState.globalDiff,
    topicDiffs: appState.topicDiffs ?? {},
    studentAnswers: appState.studentAnswers ?? {},
    recordedExerciseIds: Array.from(appState.recordedExerciseIds ?? []),
    progressStats: { ...DEFAULT_PROGRESS_STATS, ...appState.progressStats }
  };
}

/**
 * @param {object} saved Progressi restituiti dal server
 */
export function fromProgressPayload(saved) {
  if (!saved) return null;
  return {
    selectedGrade: saved.selectedGrade ?? 1,
    selectedTopics: new Set(saved.selectedTopics ?? []),
    globalDiff: saved.globalDiff ?? 'low',
    topicDiffs: saved.topicDiffs ?? {},
    studentAnswers: saved.studentAnswers ?? {},
    recordedExerciseIds: new Set(saved.recordedExerciseIds ?? []),
    progressStats: { ...DEFAULT_PROGRESS_STATS, ...saved.progressStats }
  };
}
