# Stato attuale

Ultima modifica: 2026-12-17

**Tappa in corso:** [Tappa 04 — Varietà degli enunciati, Gradi 5-13](13-tappa-04-varieta-gradi-5-13.md) (prossimo grado: 5).

**Avanzamento:** 3 tappe su 9 completate.

- Curriculum e generatori di esercizi completi per tutti i 13 gradi e i 4 nuclei (programma coperto al 100%).
- Login opzionale con Supabase Auth e sincronizzazione dei progressi nel cloud.
- Varietà degli enunciati fatta per i Gradi 1-4; mancano i Gradi 5-13 (nessun generatore ancora diversificato).
- Accenti corretti nei testi degli esercizi dei Gradi 1-4 (commit `f4ab350`); restano Gradi 5-13 e testi del curriculum.

**Salute del progetto** (check del 2026-12-17, dettaglio nell'[audit](../audit/2026-12-17-progetto-audit.md)):

| Controllo | Esito |
|---|---|
| `pnpm test` | 233 test su 21 file, tutti verdi |
| `pnpm lint` | 0 errori, 7 avvisi (`react-refresh/only-export-components`) |
| `pnpm build` | ok, ma un blocco JS da 1,27 MB (sopra il limite consigliato di 500 kB) |
| Testi senza accenti | Gradi 1-4 a posto; 71 righe nei Gradi 5-13 e 64 nel curriculum |
| `pnpm audit --prod` | 4 avvisi (1 alto) su `react-router`, si chiudono solo con la versione 7; jsPDF aggiornato il 2026-12-17 |
