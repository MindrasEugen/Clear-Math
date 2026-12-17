/**
 * Test per src/services/progressSync.js (sincronizzazione dei progressi con il server).
 * Il server è finto e i timer sono finti: si controlla quando si salva e quando no.
 */

import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import { createProgressSync } from '../progressSync.js';

/** Promessa che si risolve o fallisce quando lo decide il test (server "lento") */
function deferred() {
  let resolve;
  let reject;
  const promise = new Promise((res, rej) => {
    resolve = res;
    reject = rej;
  });
  return { promise, resolve, reject };
}

/** Lascia finire le promesse già risolte */
const flush = () => vi.advanceTimersByTimeAsync(0);

function setup({ fetchImpl } = {}) {
  const pending = [];
  const calls = {
    fetchProgress: vi.fn(fetchImpl ?? (() => {
      const d = deferred();
      pending.push(d);
      return d.promise;
    })),
    saveProgress: vi.fn(() => Promise.resolve({})),
    applyServerState: vi.fn(),
    askTransfer: vi.fn(),
    statuses: []
  };
  const sync = createProgressSync({
    fetchProgress: calls.fetchProgress,
    saveProgress: calls.saveProgress,
    applyServerState: calls.applyServerState,
    askTransfer: calls.askTransfer,
    onStatus: (s) => calls.statuses.push(s),
    debounceMs: 1500,
    retryMs: 15000,
    logError: () => {}
  });
  return { sync, calls, pending };
}

describe('progressSync.js', () => {
  beforeEach(() => vi.useFakeTimers());
  afterEach(() => vi.useRealTimers());

  it('server lento: nessun salvataggio prima che il caricamento finisca', async () => {
    const { sync, calls, pending } = setup();
    sync.start('a');
    expect(sync.status).toBe('loading');

    sync.requestSave({ grade: 9 });
    await vi.advanceTimersByTimeAsync(10000);
    expect(calls.saveProgress).not.toHaveBeenCalled();

    pending[0].resolve({ grade: 4 });
    await flush();
    expect(sync.status).toBe('ready');
    expect(calls.applyServerState).toHaveBeenCalledWith({ grade: 4 });
    expect(calls.saveProgress).not.toHaveBeenCalled();
  });

  it('dati del server applicati: non si rimandano indietro uguali', async () => {
    const { sync, calls, pending } = setup();
    sync.start('a');
    pending[0].resolve({ grade: 4 });
    await flush();

    sync.requestSave({ grade: 4 });
    await vi.advanceTimersByTimeAsync(2000);
    expect(calls.saveProgress).not.toHaveBeenCalled();
  });

  it('dopo il caricamento ogni cambiamento si salva, una volta sola per raffica (debounce)', async () => {
    const { sync, calls, pending } = setup();
    sync.start('a');
    pending[0].resolve({ grade: 4 });
    await flush();

    sync.requestSave({ grade: 5 });
    await vi.advanceTimersByTimeAsync(1000);
    sync.requestSave({ grade: 6 });
    await vi.advanceTimersByTimeAsync(1499);
    expect(calls.saveProgress).not.toHaveBeenCalled();
    await vi.advanceTimersByTimeAsync(1);
    expect(calls.saveProgress).toHaveBeenCalledTimes(1);
    expect(calls.saveProgress).toHaveBeenCalledWith({ grade: 6 });
  });

  it('errore di rete al caricamento: nessun salvataggio, poi si riprova da soli', async () => {
    let attempt = 0;
    const { sync, calls } = setup({
      fetchImpl: () => {
        attempt += 1;
        return attempt === 1 ? Promise.reject(new Error('rete')) : Promise.resolve({ grade: 3 });
      }
    });
    sync.start('a');
    await flush();
    expect(sync.status).toBe('error');

    sync.requestSave({ grade: 1 });
    await vi.advanceTimersByTimeAsync(14000);
    expect(calls.saveProgress).not.toHaveBeenCalled();
    expect(calls.applyServerState).not.toHaveBeenCalled();

    await vi.advanceTimersByTimeAsync(1000);
    expect(calls.fetchProgress).toHaveBeenCalledTimes(2);
    expect(sync.status).toBe('ready');
    expect(calls.applyServerState).toHaveBeenCalledWith({ grade: 3 });
    expect(calls.saveProgress).not.toHaveBeenCalled();
  });

  it('logout durante il caricamento: la risposta arrivata dopo si ignora', async () => {
    const { sync, calls, pending } = setup();
    sync.start('a');
    sync.stop();
    pending[0].resolve({ grade: 8 });
    await flush();
    expect(calls.applyServerState).not.toHaveBeenCalled();
    expect(sync.status).toBe('off');
  });

  it('cambio di account durante il caricamento: i dati di A non arrivano a B', async () => {
    const { sync, calls, pending } = setup();
    sync.start('a');
    sync.stop();
    sync.start('b');
    pending[0].resolve({ owner: 'a' });
    await flush();
    expect(calls.applyServerState).not.toHaveBeenCalled();

    pending[1].resolve({ owner: 'b' });
    await flush();
    expect(calls.applyServerState).toHaveBeenCalledTimes(1);
    expect(calls.applyServerState).toHaveBeenCalledWith({ owner: 'b' });
  });

  it('logout con un salvataggio in attesa: non parte più', async () => {
    const { sync, calls, pending } = setup();
    sync.start('a');
    pending[0].resolve({ grade: 4 });
    await flush();
    sync.requestSave({ grade: 5 });
    sync.stop();
    await vi.advanceTimersByTimeAsync(5000);
    expect(calls.saveProgress).not.toHaveBeenCalled();

    sync.requestSave({ grade: 6 });
    await vi.advanceTimersByTimeAsync(5000);
    expect(calls.saveProgress).not.toHaveBeenCalled();
  });

  it('account vuoto e ospite senza progressi: si salvano subito i progressi attuali', async () => {
    const { sync, calls, pending } = setup();
    sync.start('b', { guestHasProgress: false });
    // Lo stato dell'account (vuoto) arriva mentre il server risponde
    sync.requestSave({ grade: 1, fresh: true });
    pending[0].resolve(null);
    await flush();
    expect(calls.askTransfer).not.toHaveBeenCalled();
    expect(sync.status).toBe('ready');
    expect(calls.saveProgress).toHaveBeenCalledWith({ grade: 1, fresh: true });
  });

  it('account vuoto e ospite con progressi: domanda, e nessun salvataggio finché non risponde', async () => {
    const { sync, calls, pending } = setup();
    sync.start('b', { guestHasProgress: true });
    pending[0].resolve(null);
    await flush();
    expect(sync.status).toBe('asking');
    expect(calls.askTransfer).toHaveBeenCalledTimes(1);

    sync.requestSave({ grade: 2 });
    await vi.advanceTimersByTimeAsync(5000);
    expect(calls.saveProgress).not.toHaveBeenCalled();

    await sync.resolveTransfer({ grade: 7, fromGuest: true });
    expect(sync.status).toBe('ready');
    expect(calls.saveProgress).toHaveBeenCalledWith({ grade: 7, fromGuest: true });

    // Lo stato aggiornato con gli stessi dati non provoca un secondo salvataggio
    sync.requestSave({ grade: 7, fromGuest: true });
    await vi.advanceTimersByTimeAsync(2000);
    expect(calls.saveProgress).toHaveBeenCalledTimes(1);
  });

  it('account con dati: la domanda non compare anche se l\'ospite ha progressi', async () => {
    const { sync, calls, pending } = setup();
    sync.start('a', { guestHasProgress: true });
    pending[0].resolve({ grade: 4 });
    await flush();
    expect(calls.askTransfer).not.toHaveBeenCalled();
    expect(sync.status).toBe('ready');
  });

  it('risposta no: si salvano i progressi attuali dell\'account, non quelli dell\'ospite', async () => {
    const { sync, calls, pending } = setup();
    sync.start('b', { guestHasProgress: true });
    sync.requestSave({ grade: 1, account: 'b' });
    pending[0].resolve(null);
    await flush();
    await sync.resolveTransfer();
    expect(calls.saveProgress).toHaveBeenCalledTimes(1);
    expect(calls.saveProgress).toHaveBeenCalledWith({ grade: 1, account: 'b' });
  });

  it('dopo il logout requestSave non ricorda nulla per l\'account successivo', async () => {
    const { sync, calls, pending } = setup();
    sync.start('a');
    sync.requestSave({ owner: 'a' });
    sync.stop();
    sync.requestSave({ owner: 'guest' });
    sync.start('b');
    pending[1].resolve(null);
    await flush();
    expect(calls.saveProgress).not.toHaveBeenCalled();
  });

  it('resolveTransfer fuori dalla domanda non fa nulla', async () => {
    const { sync, calls } = setup();
    await sync.resolveTransfer({ grade: 1 });
    expect(calls.saveProgress).not.toHaveBeenCalled();
  });

  it('salvataggio fallito: lo stesso dato si riprova al cambiamento successivo', async () => {
    const { sync, calls, pending } = setup();
    sync.start('a');
    pending[0].resolve({ grade: 4 });
    await flush();

    calls.saveProgress.mockImplementationOnce(() => Promise.reject(new Error('rete')));
    sync.requestSave({ grade: 5 });
    await vi.advanceTimersByTimeAsync(1500);
    expect(calls.saveProgress).toHaveBeenCalledTimes(1);

    sync.requestSave({ grade: 5 });
    await vi.advanceTimersByTimeAsync(1500);
    expect(calls.saveProgress).toHaveBeenCalledTimes(2);
  });

  it('normalize: il confronto avviene sulla forma dello stato, non sul JSON del server', async () => {
    const pending = [];
    const saveProgress = vi.fn(() => Promise.resolve({}));
    const sync = createProgressSync({
      fetchProgress: () => {
        const d = deferred();
        pending.push(d);
        return d.promise;
      },
      saveProgress,
      applyServerState: () => {},
      askTransfer: () => {},
      normalize: (data) => ({ grade: data.grade, extra: 'default' }),
      logError: () => {}
    });
    sync.start('a');
    pending[0].resolve({ grade: 4 });
    await flush();
    sync.requestSave({ grade: 4, extra: 'default' });
    await vi.advanceTimersByTimeAsync(2000);
    expect(saveProgress).not.toHaveBeenCalled();
  });
});
