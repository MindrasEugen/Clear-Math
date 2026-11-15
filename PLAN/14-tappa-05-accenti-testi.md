# Tappa 05 — Accenti nei testi degli esercizi

Ultima modifica: 2026-11-15

## Obiettivo
Correggere i testi visibili allo studente scritti senza accenti (es. "Qual e la probabilita", "cifra delle unita", "piu", "e cosi via").

## Attività
- [ ] Elenco completo delle righe da correggere (circa 180 trovate con una ricerca parziale; la "e" usata come verbo non è contata)
- [ ] Correzione Gradi 1-4 (i testi aggiunti nella Tappa 03 sono la parte più grande)
- [ ] Correzione Gradi 5-13 (insieme alla Tappa 04, grado per grado, oppure prima in un giro unico)
- [ ] Controllare che le risposte attese non cambino (si toccano solo domande e suggerimenti)

## Come verificare
- `grep -nE "\b(Qual e|unita|perche|piu|citta|cosi|probabilita)\b" src/utils/exerciseGenerators/grade*/*.js` → nessun risultato dentro le stringhe.
- `pnpm test` verde; il PDF esportato resta leggibile (le lettere accentate sono nel set Latin-1, supportato da jsPDF).

## Esito
Da fare.

## Decisioni prese
Nessuna ancora.

## Problemi aperti
- La "e" verbo ("La probabilità di A e 1/3") non si trova con una ricerca automatica: serve una lettura riga per riga.
- Le risposte attese che contengono parole (es. "3 migliaia") non vanno toccate senza controllare il validatore.
