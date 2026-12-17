// Controllo prima dei comandi di sviluppo che possono cancellare dati (`prisma migrate dev`).
//
//   node scripts/local-db.js      (usato da pnpm db:migrate prima di Prisma)
//
// Si ferma se DATABASE_URL o DIRECT_URL non puntano al Postgres locale in Docker: `migrate dev` può
// proporre di svuotare il database, e su Supabase ci sono anche le tabelle di altre app.
import 'dotenv/config'

const LOCAL_HOSTS = new Set(['localhost', '127.0.0.1', '::1', '[::1]'])

function checkLocal(name) {
  const url = process.env[name]
  if (!url) {
    console.error(`${name} manca in server/.env`)
    process.exit(1)
  }
  const { hostname, port, pathname } = new URL(url)
  if (!LOCAL_HOSTS.has(hostname)) {
    console.error(`${name} non punta al database locale (${hostname}): comando solo per lo sviluppo.`)
    process.exit(1)
  }
  // Host, porta e nome del database: mai utente o password nel terminale
  return `${hostname}:${port || 5432}${pathname}`
}

const app = checkLocal('DATABASE_URL')
const cli = checkLocal('DIRECT_URL')
if (app !== cli) {
  console.error(`DATABASE_URL (${app}) e DIRECT_URL (${cli}) puntano a database diversi.`)
  process.exit(1)
}
console.log(`Database locale: ${app}`)
