/** Rotta inesistente: va registrato dopo tutte le rotte. */
export function notFound(req, res) {
  res.status(404).json({ error: 'Risorsa non trovata' })
}
