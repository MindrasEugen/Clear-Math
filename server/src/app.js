import express from 'express'
import cors from 'cors'
import { toNodeHandler } from 'better-auth/node'
import { auth } from './lib/auth.js'
import { config } from './config.js'
import { meRouter } from './routers/me.js'
import { progressRouter } from './routers/progress.js'
import { worksheetsRouter } from './routers/worksheets.js'
import { notFound } from './middleware/notFound.js'
import { errorHandler } from './middleware/errorHandler.js'

export const app = express()

// Serve al limite di richieste per IP quando il server sta dietro un proxy (ADR 0019)
app.set('trust proxy', config.trustProxy)

// Il frontend è un'altra origine: va ammessa esplicitamente (niente "*"),
// e con credentials il browser invia e accetta il cookie di sessione.
app.use(cors({ origin: config.clientOrigins, credentials: true }))

// Better Auth gestisce /api/auth/* (registrazione, login, logout...).
// PRIMA di express.json(): legge da solo il body, che il parser consumerebbe.
// In Express 5 il jolly deve avere un nome: *splat.
app.all('/api/auth/*splat', toNodeHandler(auth))

app.use(express.json({ limit: '256kb' }))

app.get('/api/health', (req, res) => {
  res.json({ ok: true })
})
app.use('/api', meRouter)
app.use('/api/progress', progressRouter)
app.use('/api/worksheets', worksheetsRouter)

// Dopo tutte le rotte: prima il 404, poi il gestore degli errori
app.use(notFound)
app.use(errorHandler)
