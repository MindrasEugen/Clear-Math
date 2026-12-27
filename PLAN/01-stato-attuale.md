# Stato attuale

Ultima modifica: 2026-12-27

**Tappa in corso:** [Tappa 19 — Identità stabile degli esercizi](29-tappa-19-identita-esercizi.md), iniziata il 2026-12-27: parti 19.1 (strumenti comuni) e 19.2 (Grado 5 pilota: 108 varianti con identità) completate (famiglie approvate dall'utente); prossima la 19.3, gli altri gradi. [Tappa 11.1](25-tappa-11-1-esercizi-dal-server.md) completata il 2026-12-18: gli esercizi nascono nel server e il browser non riceve più le risposte. [Tappa 23](33-tappa-23-correzioni-didattiche.md) completata il 2026-12-18. [Tappa 11](20-tappa-11-backend.md) completata il 2026-12-18 in locale; collegamento a Supabase rimandato dall'utente (per ora Postgres in Docker). [Tappa 04](13-tappa-04-varieta-gradi-5-13.md) in pausa dopo il Grado 5.

**Avanzamento:** 7 tappe su 24 completate; in corso o in parte: 04, 05, 06, 13, 19, 22 (primi 13 lotti del seme verificati il 2026-12-18: tutti approvati, 11 dopo le correzioni di Claude).

- Curriculum e generatori di esercizi completi per tutti i 13 gradi e i 4 nuclei (programma coperto al 100%).
- Account facoltativo con Better Auth sul nuovo server Express (cartella `server/`), ruoli studente/insegnante, età e conferma del genitore sotto i 14 anni; progressi salvati dal server e separati tra ospite e account. Esercizi generati e controllati dal server (anche per gli ospiti), con le schede nel database. Per ora il database è il Postgres locale in Docker (Supabase rimandato).
- Varietà degli enunciati fatta per i Gradi 1-5; mancano i Gradi 6-13.
- Accenti corretti nei testi degli esercizi dei Gradi 1-5; restano Gradi 6-13 e testi del curriculum.
- Nuova direzione (2026-12-17): validatore, backend con Better Auth, chat tutor Mistral, stile proprio senza Bootstrap ([02-tappe.md](02-tappe.md)).

**Salute del progetto** (check del 2026-12-17, dettaglio nell'[audit](../audit/2026-12-17-progetto-audit.md)):

| Controllo | Esito |
|---|---|
| `pnpm test` | frontend 45 test su 5 file, server 393 test su 30 file (generatori, validatore, identità degli esercizi e controlli dei lotti del seme nel server), tutti verdi (2026-12-27) |
| `pnpm lint` | 0 errori, 7 avvisi (`react-refresh/only-export-components`) |
| `pnpm build` | ok, ma un blocco JS da 839 kB (sopra il limite consigliato di 500 kB; era 1,13 MB prima di spostare i generatori nel server) |
| Testi senza accenti | Gradi 1-5 a posto; Gradi 6-13 e 64 righe nel curriculum da fare |
| `pnpm audit --prod` | 4 avvisi (1 alto) su `react-router`, si chiudono solo con la versione 7; jsPDF aggiornato il 2026-12-17 |
