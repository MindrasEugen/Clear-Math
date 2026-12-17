# Tappa 11 — Backend Express e progressi salvati dal server

Ultima modifica: 2026-12-17

## Obiettivo
Aggiungere un backend (cartella `server/`) con lo stack standard: Node + Express, Prisma 7 su Supabase Postgres. Login con Better Auth al posto di Supabase Auth. Il backend diventa il solo punto che legge e scrive i progressi nel cloud, e prepara il terreno per la chat della [Tappa 12](21-tappa-12-chat-tutor.md).

## Attività
- [ ] Con l'utente: utente del database dedicato su Supabase e indirizzo del pooler scritti dall'utente in `server/.env` (mai in chat); `pnpm db:deploy` crea le tabelle in `aaa1`. Stesso progetto Supabase di oggi (deciso il 2026-12-17)
- [x] Postgres locale in Docker per sviluppo, migrazioni e test (porta 54331, database `clearmath_dev` e `clearmath_test`), come in luxur-servce; su Supabase le migrazioni si applicano con `prisma migrate deploy` (deciso il 2026-12-17)
- [x] Schema Postgres dedicato `aaa1`, tabelle `AAA1_clearmath_<Nome>` con `@@map` (deciso il 2026-12-17): il progetto è condiviso con altre app
- [x] A fine tappa: tolta la vecchia tabella `public.AAA1_user_progress` (vuota) con la sua funzione `AAA1_set_updated_at`, e la cartella `supabase/schema/` (2026-12-17, con il via dell'utente)
- [x] `server/` con il suo `package.json` (`"type": "module"`, `node --watch`), cartelle `routers/`, `middleware/`, `services/`, `models/`; `import 'dotenv/config'` per primo; `.env` nel `.gitignore`
- [x] Prisma 7: `schema.prisma` con `provider = "postgresql"`, `prisma.config.js`, `src/lib/prisma.js` con l'adapter Postgres; ciclo `validate` → `migrate dev` → `generate`
- [x] Better Auth come nella dispensa 46: adapter Prisma (`postgresql`), `emailAndPassword`, `trustedOrigins`, cors con credenziali; tabelle di Better Auth create con la migrazione
- [x] Model `Progress` legato all'utente di Better Auth (sostituisce la tabella `AAA1_user_progress`: nessun utente reale, niente da migrare)
- [x] Middleware che legge la sessione di Better Auth: 401 senza sessione (vedi [ADR 0005](../ADR/0005-backend-express-better-auth.md))
- [x] Ruolo dell'utente (`student` / `teacher`) ed età nel model dell'utente; registrazione con le domande su età e ruolo; middleware `requireRole` (403) ([ADR 0008](../ADR/0008-ruoli-studente-insegnante.md))
- [x] Sotto i 14 anni: alla registrazione compare un messaggio chiaro che serve la conferma di un genitore, con una casella obbligatoria che il genitore spunta ("Sono il genitore o il tutore e acconsento"); il server rifiuta la registrazione senza conferma (400) e salva la conferma (la data è quella di creazione dell'utente: la conferma si dà solo alla registrazione)
- [x] Frontend: login, registrazione e logout con il client di Better Auth; `AuthContext.jsx` riscritto con il ruolo; `@supabase/supabase-js` rimosso
- [x] Recupero password: deciso di rimandarlo (serve un servizio per inviare email); tolta la pagina di reset
- [x] Rotte `GET /api/progress` e `PUT /api/progress`: ogni query filtrata per l'utente della sessione; errori con `next(err)`, 404 e gestore degli errori in fondo
- [x] cors con l'origine del frontend; proxy `/api` in `vite.config.js` per lo sviluppo
- [x] Frontend: `src/services/progressService.js` con `loading`, `try/catch` e `response.ok`; `AppContext.jsx` usa il servizio invece di chiamare Supabase direttamente (il context tiene solo lo stato)
- [x] RLS attiva sulle tabelle come difesa in più (il controllo vero resta nel backend)
- [x] Test del server: senza sessione → 401; con la sessione di un utente → vede solo i suoi progressi
- [ ] Isolamento dei progressi tra account ([audit](../audit/2026-12-17-rilettura-tecnica-esterna-audit.md), punto 7): stato dell'ospite separato da quello degli utenti (chiavi del browser legate all'utente), nessun salvataggio finché il caricamento dal server non è finito (oggi `hydratingRef` non viene letto), dati dell'ospite trasferiti a un account solo con una scelta esplicita

## Come verificare
- `pnpm exec prisma validate` ok; `pnpm test` nel server e nel frontend verdi; `pnpm lint` 0 errori.
- Nel browser, con login: risolvo un esercizio, ricarico da un altro browser con lo stesso account → progressi uguali.
- Senza login l'app funziona come oggi (progressi solo in `localStorage`).
- Registrazione, login e logout nel browser; dopo il logout `/api/progress` risponde 401.
- Un utente studente che chiama una rotta riservata agli insegnanti riceve 403.
- Registrazione con età 12: messaggio e casella visibili; senza la casella la registrazione viene rifiutata anche chiamando l'API direttamente.
- `curl` senza cookie di sessione su `/api/progress` → 401.
- Isolamento tra account: accesso A → salvataggio → logout → accesso B sullo stesso browser: B non riceve i dati di A; server lento (risposta ritardata) → nessun salvataggio prima del caricamento; errore di rete al primo caricamento → nessuna perdita di dati.

## Esito
**Parte locale completata il 2026-12-17** (manca il collegamento a Supabase, vedi Problemi aperti).

Verifiche eseguite:
- `prisma validate` ok; 3 migrazioni applicate a `clearmath_dev` (Docker): tabelle `AAA1_clearmath_User`, `Session`, `Account`, `Verification`, `Progress` nello schema `aaa1`, RLS attiva su tutte e 6 (compresa `_prisma_migrations`).
- Server: 22 test verdi (`server/test/auth.test.js`, `progress.test.js`), sul database separato `clearmath_test`: 401 senza sessione, 403 studente su rotta insegnante, ruolo "admin" rifiutato, insegnante minorenne rifiutato, sotto i 14 anni senza conferma → 400 (anche con `"true"` come testo), ruolo ed età non modificabili con `/update-user`, origine estranea → 403, ognuno vede solo i propri progressi, `userId` nel body rifiutato, cancellazione a cascata.
- Frontend: 295 test verdi, lint 0 errori (7 avvisi di prima), build ok (bundle da 1,27 a 1,13 MB).
- Browser (Vite sulla porta 3001 e server sulla 4000): registrazione con età 10 → messaggio e casella; senza casella rifiutata; con casella creata e collegata ("Bimbo Prova · Studente"); `/api/teacher/status` → 403; difficoltà cambiata → salvata sul server; logout → `/api/progress` 401; memoria del browser svuotata e nuovo accesso → grado e difficoltà tornano dal server.

File creati: `server/` (package.json, pnpm-workspace.yaml, docker-compose.yml, docker/init-db.sh, .env.example, prisma.config.js, prisma/schema.prisma e migrazioni, scripts/local-db.js, src/config.js, src/app.js, src/index.js, src/lib/auth.js, src/lib/prisma.js, src/middleware/*, src/routers/me.js, src/routers/progress.js, src/services/progressService.js, test/*, eslint.config.js, vitest.config.js), `src/services/authClient.js`, `src/services/progressService.js`.
File modificati: `src/context/AuthContext.jsx` (riscritto), `src/context/AppContext.jsx`, `src/pages/SignupPage.jsx` (nome, ruolo, età, conferma del genitore), `src/pages/LoginPage.jsx`, `src/components/Header.jsx` (nome e ruolo), `src/App.jsx`, `src/utils/cloudProgressMapper.js` e il suo test, `vite.config.js` (proxy `/api`), `eslint.config.js`, `.gitignore`, `.env.example`, `package.json` (via `@supabase/supabase-js`, dentro `better-auth`), `README.md`.
File tolti: `src/services/supabaseClient.js`, `src/pages/ResetPasswordPage.jsx`.

## Decisioni prese
- Backend nella sottocartella `server/`, frontend dove sta oggi: nessuno spostamento dei file esistenti.
- Login con Better Auth invece di Supabase Auth, per allineare il progetto allo stack del corso; possibile perché non ci sono utenti reali ([ADR 0005](../ADR/0005-backend-express-better-auth.md)).
- Lavoro fatto da Claude, non delegato: introduce un pezzo nuovo nell'architettura.
- Postgres locale in Docker per sviluppo e test, Supabase solo con `migrate deploy` (scelta dell'utente, [ADR 0011](../ADR/0011-postgres-locale-in-docker.md)).
- Regole della registrazione: ruolo ed età controllati dal server in un hook di Better Auth, non modificabili dopo; insegnante solo da 18 anni; recupero password rimandato ([ADR 0012](../ADR/0012-regole-della-registrazione.md)).
- Nei test il controllo dell'origine di Better Auth resta acceso (`disableOriginCheck: false`): da solo si spegnerebbe con `NODE_ENV=test` e i test non proverebbero la protezione vera.
- Cancellazione su Supabase fatta solo dopo un controllo: 0 righe, nessuna vista o chiave esterna collegata, funzione `AAA1_set_updated_at` usata solo dal trigger della tabella. `drop` senza `CASCADE`, per fermarsi se qualcosa di imprevisto ne dipendeva. Dopo: nessun oggetto "AAA1" rimasto, tabelle delle altre app intatte.
- Dati di prova del browser: account "Bimbo Prova" solo nel database locale `clearmath_dev`.

## Problemi aperti
- **Progressi non isolati tra account** (trovato nella rilettura esterna, [audit](../audit/2026-12-17-rilettura-tecnica-esterna-audit.md)): un utente B senza progressi riceve quelli lasciati nel browser dall'utente A; con il server lento lo stato locale può sovrascrivere quello salvato. Logica portata dalla versione con Supabase senza correggerla. La tappa non si chiude senza questa correzione.
- **Supabase non ancora collegato**: serve un utente del database dedicato e l'indirizzo del pooler in `server/.env` (azione dell'utente), poi `pnpm db:deploy`. Finché non c'è, la tappa resta in corso.
- Recupero della password assente: chi la dimentica non può rientrare ([ADR 0012](../ADR/0012-regole-della-registrazione.md)).
- Limite dei tentativi di login: Better Auth lo attiva da solo solo in produzione e in memoria; da rivedere quando si sceglie l'hosting.
- Hosting del backend da scegliere prima del primo rilascio.
- Utenti sotto i 14 anni (deciso il 2026-12-17): messaggio e conferma del genitore con una casella. È una dichiarazione, non una verifica: se servirà di più, conferma via email del genitore.
- Il ruolo insegnante è dichiarato e non verificato ([ADR 0008](../ADR/0008-ruoli-studente-insegnante.md)).
