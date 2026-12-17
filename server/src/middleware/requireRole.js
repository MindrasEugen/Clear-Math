/**
 * Autorizzazione per ruolo (ADR 0008). Va usato DOPO requireLogin, che mette req.user:
 * non autenticato → 401 (requireLogin), autenticato ma con il ruolo sbagliato → 403.
 */
export function requireRole(...roles) {
  return (req, res, next) => {
    if (!roles.includes(req.user?.role)) {
      return res.status(403).json({ error: 'Permesso negato' })
    }
    next()
  }
}
