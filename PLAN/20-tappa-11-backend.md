# Tappa 11 — Backend Express e progressi salvati dal server

Ultima modifica: 2026-12-17

## Obiettivo
Aggiungere un backend (cartella `server/`) con lo stack standard: Node + Express, Prisma 7 su Supabase Postgres. Login con Better Auth al posto di Supabase Auth. Il backend diventa il solo punto che legge e scrive i progressi nel cloud, e prepara il terreno per la chat della [Tappa 12](21-tappa-12-chat-tutor.md).

## Attività
- [ ] Con l'utente: dettagli di connessione Supabase (stringa del pooler per l'app, connessione diretta per le migrazioni, shadow database). Stesso progetto Supabase di oggi (deciso il 2026-12-17)
- [ ] Schema Postgres dedicato `aaa1`, tabelle `AAA1_clearmath_<Nome>` con `@@map` (deciso il 2026-12-17): il progetto è condiviso con altre app
- [ ] A fine tappa: tolta la vecchia tabella `public.AAA1_user_progress` (vuota)
- [ ] `server/` con il suo `package.json` (`"type": "module"`, `node --watch`), cartelle `routers/`, `middleware/`, `services/`, `models/`; `import 'dotenv/config'` per primo; `.env` nel `.gitignore`
- [ ] Prisma 7: `schema.prisma` con `provider = "postgresql"`, `prisma.config.ts`, `prisma-client.js` con l'adapter Postgres; ciclo `validate` → `migrate dev` → `generate`
- [ ] Better Auth come nella dispensa 46: adapter Prisma (`postgresql`), `emailAndPassword`, `trustedOrigins`, cors con credenziali; tabelle di Better Auth create con la migrazione
- [ ] Model `Progress` legato all'utente di Better Auth (sostituisce la tabella `AAA1_user_progress`: nessun utente reale, niente da migrare)
- [ ] Middleware che legge la sessione di Better Auth: 401 senza sessione (vedi [ADR 0005](../ADR/0005-backend-express-better-auth.md))
- [ ] Ruolo dell'utente (`student` / `teacher`) ed età nel model dell'utente; registrazione con le domande su età e ruolo; middleware `requireRole` (403) ([ADR 0008](../ADR/0008-ruoli-studente-insegnante.md))
- [ ] Sotto i 14 anni: alla registrazione compare un messaggio chiaro che serve la conferma di un genitore, con una casella obbligatoria che il genitore spunta ("Sono il genitore o il tutore e acconsento"); il server rifiuta la registrazione senza conferma (400) e salva la data della conferma
- [ ] Frontend: login, registrazione e logout con il client di Better Auth; `AuthContext.jsx` riscritto con il ruolo; `@supabase/supabase-js` rimosso
- [ ] Recupero password: da decidere se in questa tappa (serve l'invio di email) o più avanti
- [ ] Rotte `GET /api/progress` e `PUT /api/progress`: ogni query filtrata per l'utente della sessione; errori con `next(err)`, 404 e gestore degli errori in fondo
- [ ] cors con l'origine del frontend; proxy `/api` in `vite.config.js` per lo sviluppo
- [ ] Frontend: `src/services/progressService.js` con `loading`, `try/catch` e `response.ok`; `AppContext.jsx` usa il servizio invece di chiamare Supabase direttamente (il context tiene solo lo stato)
- [ ] RLS attiva sulle tabelle come difesa in più (il controllo vero resta nel backend)
- [ ] Test del server: senza sessione → 401; con la sessione di un utente → vede solo i suoi progressi

## Come verificare
- `pnpm exec prisma validate` ok; `pnpm test` nel server e nel frontend verdi; `pnpm lint` 0 errori.
- Nel browser, con login: risolvo un esercizio, ricarico da un altro browser con lo stesso account → progressi uguali.
- Senza login l'app funziona come oggi (progressi solo in `localStorage`).
- Registrazione, login e logout nel browser; dopo il logout `/api/progress` risponde 401.
- Un utente studente che chiama una rotta riservata agli insegnanti riceve 403.
- Registrazione con età 12: messaggio e casella visibili; senza la casella la registrazione viene rifiutata anche chiamando l'API direttamente.
- `curl` senza cookie di sessione su `/api/progress` → 401.

## Esito
Da fare.

## Decisioni prese
- Backend nella sottocartella `server/`, frontend dove sta oggi: nessuno spostamento dei file esistenti.
- Login con Better Auth invece di Supabase Auth, per allineare il progetto allo stack del corso; possibile perché non ci sono utenti reali ([ADR 0005](../ADR/0005-backend-express-better-auth.md)).
- Lavoro fatto da Claude, non delegato: introduce un pezzo nuovo nell'architettura.

## Problemi aperti
- Hosting del backend da scegliere prima del primo rilascio.
- Utenti sotto i 14 anni (deciso il 2026-12-17): messaggio e conferma del genitore con una casella. È una dichiarazione, non una verifica: se servirà di più, conferma via email del genitore.
- Il ruolo insegnante è dichiarato e non verificato ([ADR 0008](../ADR/0008-ruoli-studente-insegnante.md)).
