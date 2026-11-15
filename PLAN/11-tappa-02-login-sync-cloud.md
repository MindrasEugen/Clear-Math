# Tappa 02 — Login opzionale e sync cloud

Ultima modifica: 2026-11-15

## Obiettivo
Permettere a chi vuole di registrarsi e ritrovare i progressi su più dispositivi, senza togliere nulla a chi usa l'app senza account.

## Attività
- [x] Supabase Auth (email e password), pagine Login, Signup e Reset password
- [x] Tabella `AAA1_user_progress` con Row Level Security (`supabase/schema/AAA1_user_progress.sql`)
- [x] Sync dei progressi con salvataggio ritardato (1500 ms), "ultimo salvataggio vince"
- [x] Test di `cloudProgressMapper`

## Come verificare
- Senza `.env`: l'app parte e funziona solo con `localStorage`.
- Con `.env` (vedi `.env.example`): registrarsi, confermare l'email, fare login, risolvere esercizi, rifare login da un altro browser e ritrovare i progressi.

## Esito
Completata il 2026-09-02 (commit `5519176`).

## Decisioni prese
- Supabase Auth invece di Better Auth: vedi [ADR 0001](../ADR/0001-supabase-auth-senza-backend.md).
- Progressi locali + sync cloud "ultimo salvataggio vince": vedi [ADR 0002](../ADR/0002-progressi-locali-e-sync-cloud.md).
- "Confirm email" resta attivo (scelta dell'utente).

## Problemi aperti
Nessuno.
