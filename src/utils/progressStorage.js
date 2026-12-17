/**
 * Progressi salvati nel browser (localStorage), separati per "ambito":
 * - 'guest': chi usa l'app senza account. Usa le chiavi di sempre (selectedGrade,
 *   progressStats, ...), così i progressi già salvati dagli ospiti restano validi.
 * - 'user:<id>': copia locale dei progressi di un account, in una sola chiave
 *   (clearmath:user:<id>). Serve a mostrare subito i dati mentre arrivano dal server;
 *   la versione vera resta quella del server. Viene cancellata al logout.
 *
 * I dati sono nel formato del server (array al posto dei Set, vedi cloudProgressMapper.js).
 * Lo storage si passa come parametro per poter provare il modulo senza browser.
 */

export const GUEST_SCOPE = 'guest';

const GUEST_KEYS = [
  'selectedGrade',
  'selectedTopics',
  'globalDiff',
  'topicDiffs',
  'studentAnswers',
  'recordedExerciseIds',
  'progressStats'
];

/** Ambito di un utente collegato. */
export function userScope(userId) {
  return `user:${userId}`;
}

function userKey(scope) {
  return `clearmath:${scope}`;
}

function parseJson(text) {
  if (text === null || text === undefined) return undefined;
  try {
    return JSON.parse(text);
  } catch {
    return undefined;
  }
}

/** Progressi iniziali di chi non ha ancora fatto nulla. */
export function defaultSnapshot() {
  return {
    selectedGrade: 1,
    selectedTopics: [],
    globalDiff: 'low',
    topicDiffs: {},
    studentAnswers: {},
    recordedExerciseIds: [],
    progressStats: {
      totalCompleted: 0,
      totalCorrect: 0,
      completedToday: 0,
      correctToday: 0,
      lastActiveDate: null
    }
  };
}

/**
 * Legge i progressi di un ambito.
 * @returns {object|null} i progressi, oppure null se nel browser non c'è nulla
 */
export function readSnapshot(storage, scope) {
  if (scope !== GUEST_SCOPE) {
    const saved = parseJson(storage.getItem(userKey(scope)));
    return saved && typeof saved === 'object' ? { ...defaultSnapshot(), ...saved } : null;
  }

  const found = GUEST_KEYS.some((key) => storage.getItem(key) !== null);
  if (!found) return null;

  const snapshot = defaultSnapshot();
  const grade = parseInt(storage.getItem('selectedGrade'), 10);
  if (!Number.isNaN(grade)) snapshot.selectedGrade = grade;
  const globalDiff = storage.getItem('globalDiff');
  if (globalDiff) snapshot.globalDiff = globalDiff;
  for (const key of ['selectedTopics', 'topicDiffs', 'studentAnswers', 'recordedExerciseIds']) {
    const value = parseJson(storage.getItem(key));
    if (value !== undefined && value !== null) snapshot[key] = value;
  }
  const stats = parseJson(storage.getItem('progressStats'));
  if (stats && typeof stats === 'object') {
    snapshot.progressStats = { ...snapshot.progressStats, ...stats };
  }
  return snapshot;
}

/** Scrive i progressi di un ambito. */
export function writeSnapshot(storage, scope, snapshot) {
  if (scope !== GUEST_SCOPE) {
    storage.setItem(userKey(scope), JSON.stringify(snapshot));
    return;
  }
  storage.setItem('selectedGrade', String(snapshot.selectedGrade));
  storage.setItem('globalDiff', snapshot.globalDiff);
  for (const key of ['selectedTopics', 'topicDiffs', 'studentAnswers', 'recordedExerciseIds', 'progressStats']) {
    storage.setItem(key, JSON.stringify(snapshot[key]));
  }
}

/** Cancella i progressi di un ambito dal browser. */
export function removeSnapshot(storage, scope) {
  if (scope !== GUEST_SCOPE) {
    storage.removeItem(userKey(scope));
    return;
  }
  GUEST_KEYS.forEach((key) => storage.removeItem(key));
}

/**
 * Vero se ci sono progressi che vale la pena portare in un account:
 * esercizi conteggiati o risposte scritte. Grado e difficoltà da soli non bastano.
 */
export function hasProgress(snapshot) {
  if (!snapshot) return false;
  return (snapshot.progressStats?.totalCompleted ?? 0) > 0
    || (snapshot.recordedExerciseIds?.length ?? 0) > 0
    || Object.keys(snapshot.studentAnswers ?? {}).length > 0;
}

/** Azzera i contatori "di oggi" se l'ultimo giorno di attività non è oggi. */
export function withTodayReset(stats, today) {
  if (stats.lastActiveDate === today) return stats;
  return { ...stats, completedToday: 0, correctToday: 0, lastActiveDate: today };
}
