import { fromNodeHeaders } from 'better-auth/node'
import { auth } from '../lib/auth.js'

/**
 * Autenticazione: legge il cookie di sessione, chiede a Better Auth chi è l'utente e lo mette in req.user.
 * Senza una sessione valida risponde 401. L'utente viene riletto dal database a ogni richiesta,
 * quindi un cambio di ruolo vale subito.
 */
export async function requireLogin(req, res, next) {
  const session = await auth.api.getSession({ headers: fromNodeHeaders(req.headers) })
  if (!session) {
    return res.status(401).json({ error: 'Non autenticato' })
  }
  req.user = session.user
  next()
}
