/**
 * Gestore degli errori, con 4 parametri: Express 5 inoltra qui anche gli errori degli handler async.
 * Il dettaglio va solo nel terminale: al client un messaggio generico.
 */
// eslint-disable-next-line no-unused-vars
export function errorHandler(err, req, res, next) {
  if (err.type === 'entity.too.large') {
    return res.status(413).json({ error: 'Dati troppo grandi' })
  }
  if (err.type === 'entity.parse.failed') {
    return res.status(400).json({ error: 'JSON non valido' })
  }
  console.error(err)
  res.status(500).json({ error: 'Errore interno' })
}
