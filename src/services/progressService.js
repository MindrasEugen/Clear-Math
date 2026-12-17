/**
 * Chiamate al server per i progressi dell'utente collegato (GET/PUT /api/progress).
 * credentials: 'include' fa inviare il cookie di sessione; il server sa già chi è l'utente,
 * quindi l'id non si manda mai.
 */

/** Restituisce i progressi salvati, oppure null se l'utente non ne ha ancora. */
export async function fetchProgress() {
  const response = await fetch('/api/progress', { credentials: 'include' });
  if (response.status === 404) return null;
  if (!response.ok) throw new Error(`Caricamento dei progressi non riuscito (${response.status})`);
  return response.json();
}

/** Salva i progressi (sovrascrive quelli di prima: vince l'ultimo salvataggio). */
export async function saveProgress(payload) {
  const response = await fetch('/api/progress', {
    method: 'PUT',
    credentials: 'include',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  });
  if (!response.ok) throw new Error(`Salvataggio dei progressi non riuscito (${response.status})`);
  return response.json();
}
