# Tappa 08 — Test dedicati per i gradi scoperti

Ultima modifica: 2026-11-15

## Obiettivo
Oggi tutti i gradi passano dal test generale del dispatcher (`index.test.js`, che controlla la forma degli esercizi), ma solo i Gradi 1, 4, 7 (nucleo Numeri) e 10-13 hanno test che controllano la correttezza matematica delle risposte.

## Attività
- [ ] Test di correttezza per i Gradi 2, 3, 5, 6, 8, 9
- [ ] Test sui nuclei non coperti dei Gradi 1, 4, 7 (Spazio e figure, Relazioni e funzioni, Dati e previsioni)

## Come verificare
- `pnpm test` verde.
- `pnpm exec vitest run --coverage` → copertura di `src/utils/` in aumento rispetto a oggi.

## Esito
Da fare.

## Decisioni prese
Nessuna ancora.

## Problemi aperti
Nessuno.
