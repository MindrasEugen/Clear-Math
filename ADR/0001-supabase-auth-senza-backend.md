# 0001 — Supabase Auth dal frontend, senza backend Express

**Stato:** sostituita da [ADR 0005](0005-backend-express-better-auth.md) (2026-12-17)
**Data:** 2026-09-02
**Commit:** `5519176`

## Contesto
Clear-Math è un'app solo frontend (React + Vite): tutti gli esercizi sono generati nel browser. Lo stack standard dei progetti prevede Better Auth su un backend Express, ma qui un backend non esiste e servirebbe solo per il login e per salvare i progressi.

## Decisione
Login opzionale con **Supabase Auth** (email e password) chiamato direttamente dal frontend con `@supabase/supabase-js`. La sicurezza dei dati è data dalla Row Level Security sulla tabella `AAA1_user_progress` (ogni utente vede solo la propria riga, tramite `auth.uid()`). Nel frontend c'è solo la chiave pubblica (anon key) in `VITE_SUPABASE_ANON_KEY`.

Tappa collegata: [PLAN/11-tappa-02-login-sync-cloud.md](../PLAN/11-tappa-02-login-sync-cloud.md).

## Conseguenze
- Nessun server da scrivere, ospitare e mantenere.
- Tutto il controllo degli accessi dipende dalle policy RLS: una policy sbagliata espone i dati. Le policy vanno riviste a ogni nuova tabella.
- Diverge dallo stack standard (Better Auth + backend). Se in futuro arriva l'integrazione AI a pagamento (vedi [PLAN/90-fuori-mvp.md](../PLAN/90-fuori-mvp.md)) servirà comunque un backend per la chiave API: andrà rivalutata questa scelta con un nuovo ADR.
