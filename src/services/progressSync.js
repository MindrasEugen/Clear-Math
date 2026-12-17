/**
 * Sincronizzazione dei progressi di un utente collegato con il server.
 * È JavaScript semplice (niente React), così si prova con i test e i timer finti;
 * AppContext.jsx lo usa e gli passa i dati.
 *
 * Stati (status):
 * - 'off':     nessun utente collegato, non si salva nulla sul server;
 * - 'loading': caricamento dei progressi dal server in corso, nessun salvataggio;
 * - 'asking':  account vuoto sul server e l'ospite ha dei progressi: si aspetta la scelta
 *              dell'utente (portarli nell'account o no), nessun salvataggio;
 * - 'error':   il caricamento è fallito, nessun salvataggio (non si sovrascrive il server
 *              con dati vecchi); si riprova da soli dopo retryMs;
 * - 'ready':   caricamento finito, ogni cambiamento si salva (dopo debounceMs).
 *
 * Regola chiave: si salva SOLO in 'ready'. Così i progressi di un altro account o
 * dell'ospite non finiscono mai sul server per sbaglio.
 */

/**
 * @param {{
 *   fetchProgress: () => Promise<object|null>,
 *   saveProgress: (payload: object) => Promise<unknown>,
 *   applyServerState: (data: object) => void,  // mette nello stato i progressi del server
 *   askTransfer: () => void,                   // mostra la domanda sui progressi dell'ospite
 *   normalize?: (data: object) => object,      // stessa forma dei progressi passati a requestSave
 *   onStatus?: (status: string) => void,
 *   debounceMs?: number,
 *   retryMs?: number,
 *   logError?: (message: string, err: unknown) => void
 * }} options
 */
export function createProgressSync({
  fetchProgress,
  saveProgress,
  applyServerState,
  askTransfer,
  normalize = (data) => data,
  onStatus = () => {},
  debounceMs = 1500,
  retryMs = 15000,
  logError = (message, err) => console.error(message, err)
}) {
  let status = 'off';
  let userId = null;
  // Cambia a ogni start/stop: una risposta arrivata per un utente precedente si scarta
  let generation = 0;
  let saveTimer = null;
  let retryTimer = null;
  // Ultimi progressi uguali a quelli del server (in JSON): se non cambiano non si salva
  let lastSyncedJson = null;
  // Vero se l'ospite ha progressi da proporre all'account (deciso al login)
  let pendingGuestProgress = false;
  // Ultimi progressi ricevuti con requestSave dopo start (quelli che l'utente vede)
  let latestPayload = null;

  function setStatus(next) {
    status = next;
    onStatus(next);
  }

  function clearTimers() {
    clearTimeout(saveTimer);
    clearTimeout(retryTimer);
    saveTimer = null;
    retryTimer = null;
  }

  async function send(payload) {
    const json = JSON.stringify(payload);
    const myGeneration = generation;
    // Segnato subito: un salvataggio uguale chiesto nel frattempo non parte due volte
    lastSyncedJson = json;
    try {
      await saveProgress(payload);
    } catch (err) {
      // Al prossimo cambiamento si riprova con i dati aggiornati
      if (myGeneration === generation && lastSyncedJson === json) lastSyncedJson = null;
      logError('Errore nel salvataggio dei progressi sul server:', err);
    }
  }

  async function load() {
    const myGeneration = generation;
    setStatus('loading');
    let data;
    try {
      data = await fetchProgress();
    } catch (err) {
      if (myGeneration !== generation) return;
      logError('Errore nel caricamento dei progressi dal server:', err);
      setStatus('error');
      retryTimer = setTimeout(load, retryMs);
      return;
    }
    if (myGeneration !== generation) return;

    if (data) {
      lastSyncedJson = JSON.stringify(normalize(data));
      setStatus('ready');
      applyServerState(data);
    } else if (pendingGuestProgress) {
      setStatus('asking');
      askTransfer();
    } else {
      // Account nuovo e niente da portare: si crea subito la riga sul server
      setStatus('ready');
      if (latestPayload) await send(latestPayload);
    }
  }

  return {
    get status() {
      return status;
    },

    get userId() {
      return userId;
    },

    /**
     * Inizia per un utente appena collegato.
     * @param {string} id id dell'utente
     * @param {{ guestHasProgress: boolean }} options vero se l'ospite ha progressi da proporre
     */
    start(id, { guestHasProgress = false } = {}) {
      generation += 1;
      clearTimers();
      userId = id;
      lastSyncedJson = null;
      latestPayload = null;
      pendingGuestProgress = guestHasProgress;
      return load();
    },

    /** Logout: si ferma tutto e un caricamento ancora in corso viene ignorato. */
    stop() {
      generation += 1;
      clearTimers();
      userId = null;
      lastSyncedJson = null;
      latestPayload = null;
      pendingGuestProgress = false;
      setStatus('off');
    },

    /**
     * Risposta alla domanda sui progressi dell'ospite.
     * @param {object} [payload] progressi da salvare nell'account: quelli dell'ospite se ha
     *                           detto sì; se manca (ha detto no) quelli attuali dell'account
     */
    resolveTransfer(payload) {
      if (status !== 'asking') return Promise.resolve();
      pendingGuestProgress = false;
      setStatus('ready');
      const toSave = payload ?? latestPayload;
      return toSave ? send(toSave) : Promise.resolve();
    },

    /**
     * Da chiamare a ogni cambiamento dei progressi dell'account. Il salvataggio parte dopo
     * debounceMs, solo in 'ready' e solo se qualcosa è cambiato; negli altri stati i progressi
     * vengono solo ricordati.
     */
    requestSave(payload) {
      if (status === 'off') return;
      latestPayload = payload;
      if (status !== 'ready') return;
      clearTimeout(saveTimer);
      const json = JSON.stringify(payload);
      if (json === lastSyncedJson) {
        saveTimer = null;
        return;
      }
      saveTimer = setTimeout(() => {
        saveTimer = null;
        send(payload);
      }, debounceMs);
    }
  };
}
