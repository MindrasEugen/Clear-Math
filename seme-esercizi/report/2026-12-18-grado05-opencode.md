# Report di verifica: 2026-12-18-grado05-opencode.json

Ultima modifica: 2026-12-18

- Grado 5, origine: opencode / big-pickle
- Perimetro: `git status` con solo i 13 lotti nuovi in `in-arrivo/`, nessun altro file toccato: ok.
- Esito: **da correggere** — approvati 19, da correggere 1, scartati 0 su 20.

## Controlli automatici

### Controlli automatici: 2026-12-18-grado05-opencode.json

- Grado 5, origine: opencode / big-pickle
- Esercizi: 20 (validi per il formato: 20)
- Difficoltà: {"low":5,"mid":8,"high":7}; tipo: {"aperta":12,"multipla":8}
- Argomenti coperti: 18; mancanti: nessuno
- Errori: 0; avvisi: 0

Gli avvisi "la risposta compare nella domanda" sugli esercizi approvati sono domande di confronto o di scelta in cui le alternative stanno per forza nel testo (chi ha di più, quale numero è maggiore, aperta o chiusa…): non rivelano la risposta. Le risposte "con più forme" o "lunghe" sono state controllate a mano.

## Verifica matematica

Ogni esercizio letto e ricalcolato da Claude (i calcoli con i decimali, π = 3,14, la varianza e i criteri di divisibilità anche con codice).

### Da correggere

| n | Problema e suggerimento |
|---|---|
| 6 | Due risposte giuste: anche 126 è pari e ha somma delle cifre 9 (126 = 2 × 9 × 7), quindi è divisibile sia per 2 sia per 9. Sostituire 126 con un numero che non lo sia (per esempio 124). |

### Scartati

Nessuno.

### Approvati

1, 2, 3, 4, 5, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20.

## Secondo controllo (2026-12-18)

Su richiesta dell’utente gli esercizi da correggere li ha corretti Claude a mano (non l’agente esterno): il campo `source` resta quello del lotto, gli esercizi riscritti sono questi.

- Esercizi corretti: 6 (opzione 126 → 124).
- Ogni esercizio corretto è stato ricalcolato (i valori nuovi anche con codice).
- Controllo automatico dopo le correzioni: errori 0; avvisi: 0. Gli avvisi rimasti sono domande di confronto o di scelta con le alternative nel testo, o falsi allarmi (G10 #18: la domanda non contiene la soluzione).
- Esito: **okay completo**, 20 esercizi approvati su 20, approvato dall’utente.

## Approvazione

Okay dell’utente il 2026-12-18: lotto spostato in `approvati/`.
