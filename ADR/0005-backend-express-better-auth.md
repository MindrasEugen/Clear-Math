# 0005 — Backend Express in `server/` con Better Auth, come nello stack standard

**Stato:** accettata (2026-12-17)
**Data:** 2026-12-17
**Commit:** —

## Contesto
L'app nasce senza backend, con Supabase Auth chiamato dal browser ([ADR 0001](0001-supabase-auth-senza-backend.md)). La chat tutor con Mistral ([ADR 0006](0006-chat-tutor-mistral.md)) richiede un server, perché la chiave API non può stare nel browser. L'utente vuole aggiornare il progetto alle tecnologie imparate nel corso dopo il suo inizio: è un progetto personale che crescerà, e cambierà ancora nella struttura e nelle funzionalità. Al 2026-12-17 non ci sono utenti reali, quindi cambiare sistema di login non fa perdere account. Tappa: [PLAN/20-tappa-11-backend.md](../PLAN/20-tappa-11-backend.md).

## Decisione
- Backend Node + Express in una sottocartella `server/`, con Prisma 7 su Supabase Postgres (usato solo come database); il frontend resta dov'è.
- Il progetto Supabase è condiviso con altre app: Clear-Math usa uno schema Postgres dedicato, `aaa1`, con tabelle `AAA1_clearmath_<Nome>` (anche quelle di Better Auth). Così `prisma migrate` vede solo le tabelle di Clear-Math e non può toccare quelle delle altre app.
- Login con **Better Auth** (adapter Prisma, `emailAndPassword`, `trustedOrigins`, cors come nella dispensa 46). Il controllo degli accessi sta nel backend: 401 senza sessione, 403 se l'utente non ha il permesso.
- I progressi nel cloud passano dal backend; il frontend non usa più `@supabase/supabase-js`.

Alternativa considerata: tenere Supabase Auth e verificarne il token nel backend. Costa meno (login, registrazione e recupero password oggi funzionano), ma lascia il progetto fuori dallo stack standard proprio nella parte che il corso insegna.

## Conseguenze
- Progetto allineato allo stack standard: le stesse regole e gli stessi esempi delle dispense valgono anche qui.
- Da riscrivere: pagine di login, registrazione e recupero password, `AuthContext.jsx`. Il recupero password per email va configurato a mano (con Supabase Auth era già pronto).
- La tabella `AAA1_user_progress` (legata agli utenti di Supabase Auth) si sostituisce con un model Prisma legato all'utente di Better Auth: nessun dato reale da migrare.
- L'ADR 0001 è passata a "sostituita da ADR 0005" con la Tappa 11 (2026-12-17).
- In locale si lavora su un Postgres in Docker, non su Supabase ([ADR 0011](0011-postgres-locale-in-docker.md)).
