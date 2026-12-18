/**
 * Limite di richieste per indirizzo IP, tenuto in memoria (finestra fissa).
 * Serve alle rotte aperte anche agli ospiti (schede e sfide): senza login non c'è altro
 * modo per fermare chi ne chiede migliaia.
 *
 * Limite noto: la memoria è del singolo processo. Con più istanze del server o dopo un
 * riavvio i conteggi ripartono; quando si sceglie l'hosting va rivisto (e dietro un proxy
 * serve app.set('trust proxy', ...) perché req.ip sia l'indirizzo vero).
 *
 * @param {{ windowMs: number, max: number, now?: () => number }} options
 */
export function createRateLimit({ windowMs, max, now = Date.now }) {
  const hits = new Map()

  return function rateLimit(req, res, next) {
    const time = now()
    const key = req.ip ?? 'sconosciuto'
    let entry = hits.get(key)
    if (!entry || time - entry.start >= windowMs) {
      entry = { start: time, count: 0 }
      hits.set(key, entry)
    }
    entry.count += 1

    // Pulizia ogni tanto, così la mappa non cresce senza fine
    if (hits.size > 10000) {
      for (const [ip, value] of hits) {
        if (time - value.start >= windowMs) hits.delete(ip)
      }
    }

    if (entry.count > max) {
      res.set('Retry-After', String(Math.ceil((entry.start + windowMs - time) / 1000)))
      return res.status(429).json({ error: 'Troppe richieste: aspetta un momento e riprova.' })
    }
    next()
  }
}
