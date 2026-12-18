import { fromNodeHeaders } from 'better-auth/node'
import { auth } from '../lib/auth.js'

/**
 * Come requireLogin, ma per le rotte aperte anche agli ospiti: se c'è una sessione valida
 * mette l'utente in req.user, altrimenti lascia req.user vuoto e prosegue (niente 401).
 */
export async function optionalLogin(req, res, next) {
  const session = await auth.api.getSession({ headers: fromNodeHeaders(req.headers) })
  req.user = session?.user ?? null
  next()
}
