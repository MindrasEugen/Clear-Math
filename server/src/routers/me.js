import { Router } from 'express'
import { requireLogin } from '../middleware/requireLogin.js'
import { requireRole } from '../middleware/requireRole.js'

export const meRouter = Router()

// Dati dell'utente collegato: il frontend li usa per mostrare o nascondere parti dell'interfaccia.
// Il controllo vero resta sempre nelle rotte del server.
meRouter.get('/me', requireLogin, (req, res) => {
  const { id, name, email, role, age } = req.user
  res.json({ id, name, email, role, age })
})

// Prima rotta riservata agli insegnanti: verifica il ruolo (403 per gli studenti).
// Le rotte vere dell'area insegnante arrivano con la Tappa 17.
meRouter.get('/teacher/status', requireLogin, requireRole('teacher'), (req, res) => {
  res.json({ ok: true })
})
