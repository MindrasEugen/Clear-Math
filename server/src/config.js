import 'dotenv/config'

const env = process.env

/** Legge una variabile obbligatoria: meglio fermarsi subito che partire con una configurazione a metà. */
function required(name) {
  const value = env[name]
  if (!value) throw new Error(`Variabile ${name} mancante in server/.env (vedi .env.example)`)
  return value
}

export const config = {
  port: Number(env.PORT) || 4000,
  baseUrl: env.BETTER_AUTH_URL || 'http://localhost:4000',
  // Origini del frontend ammesse da CORS e da Better Auth (protezione CSRF)
  clientOrigins: (env.CLIENT_ORIGINS || 'http://localhost:3000')
    .split(',')
    .map((origin) => origin.trim())
    .filter(Boolean),
  databaseUrl: required('DATABASE_URL'),
  databaseSchema: env.DATABASE_SCHEMA || 'public',
  authSecret: required('BETTER_AUTH_SECRET'),
  // Dietro un proxy (hosting) req.ip è l'indirizzo del proxy: TRUST_PROXY dice a Express
  // di quanti proxy fidarsi (es. 1) per leggere l'IP vero da X-Forwarded-For. Vuoto = nessun proxy.
  trustProxy: env.TRUST_PROXY ? Number(env.TRUST_PROXY) : false,
  // Richieste al minuto per indirizzo IP sulle rotte aperte agli ospiti (schede e sfide)
  rateLimit: {
    create: Number(env.RATE_LIMIT_CREATE) || 30,
    check: Number(env.RATE_LIMIT_CHECK) || 120,
  },
}
