# 0011 — Postgres locale in Docker per sviluppo e test, Supabase solo con `migrate deploy`

**Stato:** accettata
**Data:** 2026-12-17
**Commit:** —

## Contesto
Il backend ([ADR 0005](0005-backend-express-better-auth.md)) usa Prisma 7. Il progetto Supabase è condiviso con altre app (Slot, Koma, Q.U.I.Z. Maker, luxur-servce, cinema). `prisma migrate dev` ha bisogno di un database temporaneo ("shadow") e, se trova differenze, può proporre di svuotare il database; anche i test automatici scrivono e cancellano dati. Fare tutto questo sul database condiviso è rischioso. Tappa: [PLAN/20-tappa-11-backend.md](../PLAN/20-tappa-11-backend.md).

## Decisione
Scelta dell'utente (2026-12-17), come già in luxur-servce:
- **Postgres 17 in Docker** sul PC (`server/docker-compose.yml`, porta 54331), con due database: `clearmath_dev` per lo sviluppo e `clearmath_test` per i test. Lo script `docker/init-db.sh` crea un utente `prisma` con `BYPASSRLS`, come quello di Supabase.
- Stesso schema `aaa1` e stesso prefisso `AAA1_clearmath_` anche in locale: un solo insieme di migrazioni per locale e Supabase.
- Le migrazioni nuove nascono solo in locale (`pnpm db:migrate`, che si rifiuta di partire se l'indirizzo non è locale: `scripts/local-db.js`); su Supabase si applicano con `pnpm db:deploy` (`prisma migrate deploy`, che non cancella nulla e non usa lo shadow database).
- I test usano sempre `TEST_DATABASE_URL` (`vitest.config.js`), con un controllo che l'indirizzo sia locale.

## Conseguenze
- Nessun rischio per le tabelle delle altre app durante lo sviluppo e i test.
- Serve Docker Desktop acceso per il server e per i suoi test.
- Le migrazioni scritte a mano (per esempio la RLS) devono funzionare anche nello shadow database, dove `_prisma_migrations` non esiste: per questo la terza migrazione controlla con `to_regclass`.
