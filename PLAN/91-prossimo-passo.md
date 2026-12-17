# Prossimo passo

Ultima modifica: 2026-12-17

**Azione successiva:** chiudere la [Tappa 11](20-tappa-11-backend.md) collegando il server allo schema `aaa1` del progetto Supabase; poi [Tappa 11.1](25-tappa-11-1-esercizi-dal-server.md).

**Cosa serve dall'utente:**
1. Creare su Supabase un utente del database dedicato a Clear-Math (come per luxur-servce: utente con `BYPASSRLS`, guida "Prisma" di Supabase) e scrivere in `server/.env`, mai in chat, l'indirizzo del session pooler (porta 5432). Poi `pnpm db:deploy` crea le tabelle nello schema `aaa1`.
2. Confermare la cancellazione della vecchia tabella `public.AAA1_user_progress` (vuota, legata a Supabase Auth).
3. Quando vuole: definire il procedimento dell'archivio degli esercizi ([Tappa 18](28-tappa-18-archivio-esercizi.md), domande aperte nel file).
4. Il file `.env` del frontend (nella cartella principale) con `VITE_SUPABASE_URL` e `VITE_SUPABASE_ANON_KEY` non serve più: si può cancellare.
