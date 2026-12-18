import React, { createContext, useState, useContext, useEffect, useRef } from 'react';
import { getGradeTopics } from '../data/curriculum/index.js';
import { VIEWS } from '../data/constants.js';
import { useAuthContext } from './AuthContext.jsx';
import { toProgressPayload, fromProgressPayload } from '../utils/cloudProgressMapper.js';
import {
  GUEST_SCOPE,
  userScope,
  defaultSnapshot,
  readSnapshot,
  writeSnapshot,
  removeSnapshot,
  hasProgress,
  withTodayReset
} from '../utils/progressStorage.js';
import { fetchProgress, saveProgress } from '../services/progressService.js';
import { createProgressSync } from '../services/progressSync.js';
import GuestTransferModal from '../components/GuestTransferModal.jsx';
import { createWorksheet } from '../services/worksheetService.js';
import { computeExerciseCounts } from '../utils/worksheetPlanner.js';

// Ritardo di debounce prima di salvare i progressi sul server dopo un cambiamento
const CLOUD_SYNC_DEBOUNCE_MS = 1500;
// Dopo un caricamento fallito si riprova da soli dopo questo tempo
const CLOUD_SYNC_RETRY_MS = 15000;

const todayString = () => new Date().toLocaleDateString('it-IT');

/**
 * Progressi (anche quelli del server o del browser) portati nella forma esatta dello stato:
 * stessi campi, Set al posto degli array e contatori "di oggi" azzerati se il giorno è cambiato.
 */
function toAppState(snapshot) {
  const state = fromProgressPayload(snapshot ?? defaultSnapshot());
  return { ...state, progressStats: withTodayReset(state.progressStats, todayString()) };
}

/** Stessi progressi di toAppState, nel formato del server: serve a confrontarli. */
function normalizeSnapshot(snapshot) {
  return toProgressPayload(toAppState(snapshot));
}

const emptyStudentData = () => ({ name: '', date: todayString(), grade: '' });

/**
 * Contesto principale dell'applicazione ClearMath
 * Gestisce:
 * - Vista corrente
 * - Argomenti selezionati
 * - Difficoltà globale e per argomento
 * - Schede esercizi generate
 * - Progressi separati per ospite e per ogni account (vedi progressStorage.js e progressSync.js)
 */

const AppContext = createContext();

/**
 * Provider del contesto
 */
export function AppProvider({ children }) {
  // All'avvio si parte sempre come ospite: se c'è una sessione, l'effetto più sotto
  // passa ai progressi dell'account appena Better Auth la conferma.
  const [initial] = useState(() => toAppState(readSnapshot(localStorage, GUEST_SCOPE)));

  // Vista corrente
  const [currentView, setCurrentView] = useState(VIEWS.DASHBOARD);

  // Argomenti selezionati (Set per evitare duplicati)
  const [selectedTopics, setSelectedTopics] = useState(initial.selectedTopics);

  // Grado selezionato (1-13)
  const [selectedGrade, setSelectedGradeState] = useState(initial.selectedGrade);

  // Topics del grado corrente
  const currentGradeTopics = getGradeTopics(selectedGrade);

  // Difficoltà globale
  const [globalDiff, setGlobalDiff] = useState(initial.globalDiff);

  // Difficoltà per ogni argomento (un argomento assente vale Basso)
  const [topicDiffs, setTopicDiffs] = useState(initial.topicDiffs);

  // Esercizi generati per ogni argomento
  const [exercises, setExercises] = useState({});
  const [worksheetId, setWorksheetId] = useState(null);
  const [worksheetLoading, setWorksheetLoading] = useState(false);
  const [worksheetError, setWorksheetError] = useState(null);
  const worksheetRequest = useRef(0);

  // Dati studente per la scheda
  const [studentData, setStudentData] = useState(emptyStudentData);

  // Risposte inserite dallo studente per ogni esercizio (chiave: exercise.id)
  const [studentAnswers, setStudentAnswers] = useState(initial.studentAnswers);

  // ID degli esercizi gia conteggiati nelle statistiche di progresso
  // (evita di contare piu volte lo stesso esercizio se l'utente verifica di nuovo)
  const [recordedExerciseIds, setRecordedExerciseIds] = useState(initial.recordedExerciseIds);

  // Statistiche di progresso cumulative e giornaliere
  const [progressStats, setProgressStats] = useState(initial.progressStats);

  /** Mette nello stato i progressi di un ambito (ospite, account o server). */
  const applySnapshot = (snapshot) => {
    const state = toAppState(snapshot);
    setSelectedGradeState(state.selectedGrade);
    setSelectedTopics(state.selectedTopics);
    setGlobalDiff(state.globalDiff);
    setTopicDiffs(state.topicDiffs);
    setStudentAnswers(state.studentAnswers);
    setRecordedExerciseIds(state.recordedExerciseIds);
    setProgressStats(state.progressStats);
  };

  // --- Progressi separati per ospite e per account (ADR 0005, audit 2026-12-17 punto 7) ---
  // scope dice di chi sono i progressi in memoria: 'guest' oppure 'user:<id>'.
  // Il login è facoltativo: da ospite tutto resta solo nel browser.
  const { user, authLoading } = useAuthContext();
  const [scope, setScope] = useState(GUEST_SCOPE);
  const scopeRef = useRef(GUEST_SCOPE);
  const [syncStatus, setSyncStatus] = useState('off');
  const [transferAsked, setTransferAsked] = useState(false);

  // Il sincronizzatore si crea una volta sola (i setter di React non cambiano mai)
  const [sync] = useState(() => createProgressSync({
    fetchProgress,
    saveProgress,
    applyServerState: applySnapshot,
    askTransfer: () => setTransferAsked(true),
    normalize: normalizeSnapshot,
    onStatus: setSyncStatus,
    debounceMs: CLOUD_SYNC_DEBOUNCE_MS,
    retryMs: CLOUD_SYNC_RETRY_MS
  }));

  // Login, logout o cambio di account: si passa ai progressi del nuovo ambito.
  useEffect(() => {
    if (authLoading) return;
    const nextScope = user ? userScope(user.id) : GUEST_SCOPE;
    const prevScope = scopeRef.current;
    if (nextScope === prevScope) return;

    scopeRef.current = nextScope;
    // Al logout la copia locale dell'account si cancella: su un computer condiviso
    // chi viene dopo non trova le risposte di chi c'era prima.
    if (prevScope !== GUEST_SCOPE) removeSnapshot(localStorage, prevScope);

    setTransferAsked(false);
    setScope(nextScope);
    applySnapshot(readSnapshot(localStorage, nextScope));
    setExercises({});
    setWorksheetId(null);
    worksheetRequest.current++;
    setStudentData(emptyStudentData());

    if (user) {
      sync.start(user.id, { guestHasProgress: hasProgress(readSnapshot(localStorage, GUEST_SCOPE)) });
    } else {
      sync.stop();
    }
  }, [user, authLoading, sync]);

  // A ogni cambiamento: copia nel browser (nell'ambito giusto) e, per un account,
  // salvataggio sul server. Il sincronizzatore salva solo quando il caricamento è finito.
  useEffect(() => {
    const payload = toProgressPayload({
      selectedGrade,
      selectedTopics,
      globalDiff,
      topicDiffs,
      studentAnswers,
      recordedExerciseIds,
      progressStats
    });
    writeSnapshot(localStorage, scope, payload);
    if (scope !== GUEST_SCOPE) sync.requestSave(payload);
  }, [scope, sync, selectedGrade, selectedTopics, globalDiff, topicDiffs, studentAnswers, recordedExerciseIds, progressStats]);

  // Risposta alla domanda: "portare i progressi fatti senza account in questo account?"
  const acceptGuestTransfer = () => {
    const guest = readSnapshot(localStorage, GUEST_SCOPE);
    const payload = normalizeSnapshot(guest);
    applySnapshot(guest);
    // Spostati, non copiati: un altro account non se li vede proporre di nuovo
    removeSnapshot(localStorage, GUEST_SCOPE);
    setTransferAsked(false);
    sync.resolveTransfer(payload);
  };

  const declineGuestTransfer = () => {
    setTransferAsked(false);
    sync.resolveTransfer();
  };

  // Numero totale di esercizi
  const totalExercises = Object.values(exercises).reduce(
    (sum, exList) => sum + exList.length, 0
  );
  
  // Numero di argomenti selezionati
  const selectedCount = selectedTopics.size;
  
  // Cambia vista
  const switchView = (view) => {
    setCurrentView(view);
  };
  
  // Seleziona/Deseleziona un argomento
  const toggleTopic = (topicId) => {
    const newSelected = new Set(selectedTopics);
    if (newSelected.has(topicId)) {
      newSelected.delete(topicId);
    } else {
      newSelected.add(topicId);
    }
    setSelectedTopics(newSelected);
  };
  
  // Seleziona tutti gli argomenti
  const selectAllTopics = () => {
    const all = new Set(currentGradeTopics.map(t => t.id));
    setSelectedTopics(all);
  };
  
  // Deseleziona tutti gli argomenti
  const deselectAllTopics = () => {
    setSelectedTopics(new Set());
  };
  
  // Imposta difficoltà globale
  const setGlobalDifficulty = (diff) => {
    setGlobalDiff(diff);
    // Applica anche a tutti gli argomenti
    const newDiffs = {};
    currentGradeTopics.forEach(topic => {
      newDiffs[topic.id] = diff;
    });
    setTopicDiffs(newDiffs);
  };
  
  // Imposta difficoltà per un singolo argomento
  const setTopicDifficulty = (topicId, diff) => {
    setTopicDiffs(prev => ({
      ...prev,
      [topicId]: diff
    }));
  };
  
  // Applica difficoltà globale a tutti gli argomenti SELEZIONATI
  const applyGlobalDiffToAll = () => {
    const newDiffs = { ...topicDiffs };
    selectedTopics.forEach(topicId => {
      newDiffs[topicId] = globalDiff;
    });
    setTopicDiffs(newDiffs);
  };
  
  // Imposta esercizi per un argomento
  const setTopicExercises = (topicId, exerciseList) => {
    setExercises(prev => ({
      ...prev,
      [topicId]: exerciseList
    }));
  };
  
  // Pulisce tutti gli esercizi
  const clearExercises = () => {
    setExercises({});
    setWorksheetId(null);
    worksheetRequest.current++;
  };

  const generateWorksheet = async () => {
    const request = ++worksheetRequest.current;
    const topicIds = Array.from(selectedTopics);
    const counts = computeExerciseCounts(topicIds, topicDiffs, globalDiff, selectedGrade);
    const topics = topicIds.map(topicId => ({
      topicId,
      difficulty: topicDiffs[topicId] || globalDiff || 'low',
      count: counts[topicId]
    }));
    setWorksheetLoading(true);
    setWorksheetError(null);
    try {
      const worksheet = await createWorksheet({ grade: selectedGrade, topics });
      if (request !== worksheetRequest.current) return false;
      setExercises(worksheet.exercises);
      setWorksheetId(worksheet.id);
      return true;
    } catch (error) {
      if (request === worksheetRequest.current) setWorksheetError(error.message);
      return false;
    } finally {
      setWorksheetLoading(false);
    }
  };

  // Cambia grado (con reset stato correlato)
  const setSelectedGrade = (gradeNumber) => {
    const gradeNum = parseInt(gradeNumber, 10);
    if (gradeNum < 1 || gradeNum > 13 || isNaN(gradeNum)) return;

    // Reset esercizi
    setExercises({});
    setWorksheetId(null);
    worksheetRequest.current++;
    
    // Reset argomenti selezionati
    setSelectedTopics(new Set());
    
    // Reset difficolta per argomento
    setTopicDiffs({});
    
    // Imposta nuovo grado
    setSelectedGradeState(gradeNum);
  };

  
  // Aggiorna dati studente
  const updateStudentData = (field, value) => {
    setStudentData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  // Imposta la risposta data dallo studente per un esercizio
  const setAnswer = (exerciseId, value) => {
    setStudentAnswers(prev => ({
      ...prev,
      [exerciseId]: value
    }));
  };

  // Registra i risultati di una verifica (solo esercizi non ancora conteggiati)
  // results: Array<{ exerciseId: string, correct: boolean }>
  const recordAnswerResults = (results) => {
    const today = new Date().toLocaleDateString('it-IT');
    const newIds = new Set(recordedExerciseIds);
    let newCompleted = 0;
    let newCorrect = 0;

    results.forEach(({ exerciseId, correct }) => {
      if (!newIds.has(exerciseId)) {
        newIds.add(exerciseId);
        newCompleted++;
        if (correct) newCorrect++;
      }
    });

    if (newCompleted === 0) return;

    setRecordedExerciseIds(newIds);
    setProgressStats(prev => {
      const resetToday = prev.lastActiveDate !== today;
      return {
        totalCompleted: prev.totalCompleted + newCompleted,
        totalCorrect: prev.totalCorrect + newCorrect,
        completedToday: (resetToday ? 0 : prev.completedToday) + newCompleted,
        correctToday: (resetToday ? 0 : prev.correctToday) + newCorrect,
        lastActiveDate: today
      };
    });
  };
  
  // Verifica se ci sono esercizi generati
  const hasExercises = Object.keys(exercises).length > 0;
  
  // Conta esercizi per argomento
  const exercisesByTopic = currentGradeTopics.map(topic => ({
    topicId: topic.id,
    count: exercises[topic.id] ? exercises[topic.id].length : 0
  }));
  
  const value = {
    // Stato
    currentView,
    selectedTopics,
    selectedGrade,
    currentGradeTopics,
    globalDiff,
    topicDiffs,
    exercises,
    worksheetId,
    worksheetLoading,
    worksheetError,
    studentData,
    studentAnswers,
    progressStats,
    // 'off' (ospite), 'loading', 'asking', 'error' (server non raggiungibile), 'ready'
    syncStatus,

    // Dati derivati
    totalExercises,
    selectedCount,
    hasExercises,
    exercisesByTopic,

    // Funzioni
    switchView,
    toggleTopic,
    selectAllTopics,
    deselectAllTopics,
    setGlobalDifficulty,
    setTopicDifficulty,
    applyGlobalDiffToAll,
    setTopicExercises,
    clearExercises,
    generateWorksheet,
    updateStudentData,
    setSelectedGrade,
    setAnswer,
    recordAnswerResults
  };
  
  return (
    <AppContext.Provider value={value}>
      {children}
      <GuestTransferModal
        show={transferAsked}
        onAccept={acceptGuestTransfer}
        onDecline={declineGuestTransfer}
      />
    </AppContext.Provider>
  );
}

/**
 * Hook per accedere al contesto
 */
export function useAppContext() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useAppContext deve essere usato dentro AppProvider');
  }
  return context;
}

export default AppContext;
