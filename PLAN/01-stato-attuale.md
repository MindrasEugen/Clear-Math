# Stato attuale

Ultima modifica: 2026-12-17

**Tappa in corso:** [Tappa 11 — Backend Express, Better Auth e ruoli](20-tappa-11-backend.md) (iniziata il 2026-12-17): parte locale finita e provata; mancano l'isolamento dei progressi tra account e il collegamento a Supabase. Rilettura tecnica esterna verificata: 10 combinazioni con domande ambigue e opzioni doppie nelle tabelline, da correggere nella [Tappa 23](33-tappa-23-correzioni-didattiche.md) ([audit](../audit/2026-12-17-rilettura-tecnica-esterna-audit.md)). [Tappa 04](13-tappa-04-varieta-gradi-5-13.md) in pausa dopo il Grado 5.

**Avanzamento:** 4 tappe su 24 completate; in corso o in parte: 04, 05, 06.

- Curriculum e generatori di esercizi completi per tutti i 13 gradi e i 4 nuclei (programma coperto al 100%).
- Account facoltativo con Better Auth sul nuovo server Express (cartella `server/`), ruoli studente/insegnante, età e conferma del genitore sotto i 14 anni; progressi salvati dal server. Per ora il database è il Postgres locale in Docker.
- Varietà degli enunciati fatta per i Gradi 1-5; mancano i Gradi 6-13.
- Accenti corretti nei testi degli esercizi dei Gradi 1-5; restano Gradi 6-13 e testi del curriculum.
- Nuova direzione (2026-12-17): validatore, backend con Better Auth, chat tutor Mistral, stile proprio senza Bootstrap ([02-tappe.md](02-tappe.md)).

**Salute del progetto** (check del 2026-12-17, dettaglio nell'[audit](../audit/2026-12-17-progetto-audit.md)):

| Controllo | Esito |
|---|---|
| `pnpm test` | frontend 295 test su 21 file, server 22 test su 2 file, tutti verdi |
| `pnpm lint` | 0 errori, 7 avvisi (`react-refresh/only-export-components`) |
| `pnpm build` | ok, ma un blocco JS da 1,13 MB (sopra il limite consigliato di 500 kB; era 1,27 MB prima di togliere Supabase) |
| Testi senza accenti | Gradi 1-5 a posto; Gradi 6-13 e 64 righe nel curriculum da fare |
| `pnpm audit --prod` | 4 avvisi (1 alto) su `react-router`, si chiudono solo con la versione 7; jsPDF aggiornato il 2026-12-17 |
