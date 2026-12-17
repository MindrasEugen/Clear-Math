# Audit — collegamento del server a Supabase (azioni in sospeso)

**Data:** 2026-12-17

## Giudizio generale
Il server della [Tappa 11](../PLAN/20-tappa-11-backend.md) funziona in locale (Postgres in Docker, [ADR 0011](../ADR/0011-postgres-locale-in-docker.md)). Su Supabase la vecchia tabella `public.AAA1_user_progress` e la sua funzione sono state tolte (commit `033ca2d`), e non resta nessun oggetto "AAA1". Lo schema `aaa1` e l'utente del database dedicato **non esistono ancora**: per questo le tabelle di Clear-Math non sono su Supabase. Finché non si sceglie l'hosting del server non c'è un danno concreto, perché l'app usa il database locale; la Tappa 11 resta però "in corso". L'utente ha deciso (2026-12-17) di occuparsene in un secondo momento: questo report raccoglie i passi da fare, in ordine.

## Riepilogo

| # | Riga / file | Criticità | Problema in breve |
|---|---|---|---|
| 1 | Supabase, progetto `cinema-vicino-app` | Media | Manca l'utente del database `aaa1_clearmath` e lo schema `aaa1` (lo prepara Claude, senza password) |
| 2 | Supabase, SQL Editor | Media | Manca la password dell'utente `aaa1_clearmath` (la imposta solo lo sviluppatore) |
| 3 | `server/.env` | Media | Manca l'indirizzo di Supabase con la password (lo scrive solo lo sviluppatore) |
| 4 | `server/` | Media | Tabelle non ancora create su Supabase (`pnpm db:deploy`, lo lancia Claude) |
| 5 | `.env` nella cartella principale | Bassa | Contiene ancora `VITE_SUPABASE_URL` e `VITE_SUPABASE_ANON_KEY`, non più usate |

## 1. Utente del database e schema dedicati
**Riga / file:** Supabase, progetto `cinema-vicino-app` (ref `wjswqerpvwockfbgjggy`)
**Criticità:** Media
**Problema:** il progetto è condiviso con altre app (Slot, Koma, Q.U.I.Z. Maker, luxur-servce, cinema). Clear-Math deve entrare con un utente suo, che vede solo le proprie tabelle.
**Suggerimento:** lo prepara Claude, dopo il via dello sviluppatore, come per luxur-servce (ADR 0030 di quel progetto): utente `aaa1_clearmath` **senza password**, senza permessi speciali (niente `BYPASSRLS`, niente creazione di database o utenti), proprietario del solo schema `aaa1`, `search_path = aaa1`; schema non usabile dalle chiavi pubbliche di Supabase (`anon`, `authenticated`).

## 2. Password dell'utente
**Riga / file:** Supabase → SQL Editor
**Criticità:** Media
**Problema:** la password non deve mai passare dalla chat, quindi la imposta solo lo sviluppatore.
**Suggerimento (azione dello sviluppatore):**
1. Generare una password di sole lettere e numeri (così non va codificata dentro l'indirizzo):
   `node -e "console.log(require('crypto').randomBytes(24).toString('hex'))"`
2. Nell'SQL Editor di Supabase lanciare:
   ```sql
   alter role aaa1_clearmath with password 'LA-TUA-PASSWORD';
   ```
3. Salvare la password anche nel password manager.

## 3. Indirizzo di Supabase in `server/.env`
**Riga / file:** `server/.env` (escluso da git)
**Criticità:** Media
**Problema:** il server deve sapere dove applicare le migrazioni su Supabase, senza toccare `DATABASE_URL` e `DIRECT_URL`, che restano quelli del database locale (lo script `scripts/local-db.js` blocca `db:migrate` se non sono locali).
**Suggerimento:** Claude aggiunge a `server/.env.example` una riga di esempio già compilata (pooler in modalità session, porta 5432, utente `aaa1_clearmath.wjswqerpvwockfbgjggy`) e un comando che la usa solo per `migrate deploy`. **Azione dello sviluppatore:** copiare la riga in `server/.env` e sostituire solo la password.

## 4. Creazione delle tabelle su Supabase
**Riga / file:** `server/prisma/migrations/` (3 migrazioni)
**Criticità:** Media
**Problema:** le tabelle `AAA1_clearmath_User`, `Session`, `Account`, `Verification`, `Progress` esistono solo nel database locale.
**Suggerimento:** Claude lancia `prisma migrate deploy` verso Supabase (non cancella nulla e non usa lo shadow database) e verifica: 5 tabelle nello schema `aaa1`, RLS attiva su tutte e su `_prisma_migrations`, nessun oggetto toccato fuori da `aaa1`, avvisi di sicurezza di Supabase invariati per le altre app. Poi chiude la Tappa 11 nel piano.

## 5. Variabili vecchie nel `.env` del frontend
**Riga / file:** `.env` nella cartella principale (escluso da git)
**Criticità:** Bassa
**Problema:** il frontend non legge più nessuna variabile; le due righe di Supabase sono solo un residuo (la chiave `anon` è pubblica, quindi non è un rischio).
**Suggerimento (azione dello sviluppatore):** cancellare il file, oppure le due righe.
