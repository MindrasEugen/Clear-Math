# Stato attuale

Ultima modifica: 2026-11-15

**Tappa in corso:** [Tappa 04 — Varietà degli enunciati, Gradi 5-13](13-tappa-04-varieta-gradi-5-13.md) (prossimo grado: 5).

**Avanzamento:** 3 tappe su 9 completate.

- Curriculum e generatori di esercizi completi per tutti i 13 gradi e i 4 nuclei (programma coperto al 100%).
- Login opzionale con Supabase Auth e sincronizzazione dei progressi nel cloud.
- Varietà degli enunciati fatta per i Gradi 1-4; mancano i Gradi 5-13 (nessun generatore ancora diversificato).

**Salute del progetto** (check del 2026-11-15, dettaglio nell'[audit](../audit/2026-11-15-progetto-audit.md)):

| Controllo | Esito |
|---|---|
| `pnpm test` | 229 test su 21 file, tutti verdi |
| `pnpm lint` | 0 errori, 7 avvisi (`react-refresh/only-export-components`) |
| `pnpm build` | ok, ma un blocco JS da 1,27 MB (sopra il limite consigliato di 500 kB) |
| Testi degli esercizi | circa 180 righe con accenti mancanti ("Qual e", "unita", "probabilita", "piu") |
