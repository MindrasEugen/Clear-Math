# Stato attuale

Ultima modifica: 2026-12-17

**Tappa in corso:** nessuna; [Tappa 10](19-tappa-10-validatore.md) completata il 2026-12-17. Prossima: [Tappa 11](20-tappa-11-backend.md), da rivedere con i ruoli studente/insegnante. [Tappa 04](13-tappa-04-varieta-gradi-5-13.md) in pausa dopo il Grado 5.

**Avanzamento:** 4 tappe su 15 completate; in corso o in parte: 04, 05, 06.

- Curriculum e generatori di esercizi completi per tutti i 13 gradi e i 4 nuclei (programma coperto al 100%).
- Login opzionale con Supabase Auth e sincronizzazione dei progressi nel cloud.
- Varietà degli enunciati fatta per i Gradi 1-5; mancano i Gradi 6-13.
- Accenti corretti nei testi degli esercizi dei Gradi 1-5; restano Gradi 6-13 e testi del curriculum.
- Nuova direzione (2026-12-17): validatore, backend con Better Auth, chat tutor Mistral, stile proprio senza Bootstrap ([02-tappe.md](02-tappe.md)).

**Salute del progetto** (check del 2026-12-17, dettaglio nell'[audit](../audit/2026-12-17-progetto-audit.md)):

| Controllo | Esito |
|---|---|
| `pnpm test` | 299 test su 21 file, tutti verdi |
| `pnpm lint` | 0 errori, 7 avvisi (`react-refresh/only-export-components`) |
| `pnpm build` | ok, ma un blocco JS da 1,27 MB (sopra il limite consigliato di 500 kB) |
| Testi senza accenti | Gradi 1-5 a posto; Gradi 6-13 e 64 righe nel curriculum da fare |
| `pnpm audit --prod` | 4 avvisi (1 alto) su `react-router`, si chiudono solo con la versione 7; jsPDF aggiornato il 2026-12-17 |
