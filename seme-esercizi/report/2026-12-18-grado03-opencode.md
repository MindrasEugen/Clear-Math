# Report di verifica: 2026-12-18-grado03-opencode.json

Ultima modifica: 2026-12-18

- Grado 3, origine: opencode / big-pickle
- Perimetro: `git status` con solo i 13 lotti nuovi in `in-arrivo/`, nessun altro file toccato: ok.
- Esito: **okay completo (in attesa dell'okay dell'utente)** — approvati 20, da correggere 0, scartati 0 su 20.

## Controlli automatici

### Controlli automatici: 2026-12-18-grado03-opencode.json

- Grado 3, origine: opencode / big-pickle
- Esercizi: 20 (validi per il formato: 20)
- Difficoltà: {"low":6,"mid":8,"high":6}; tipo: {"aperta":9,"multipla":11}
- Argomenti coperti: 16; mancanti: nessuno
- Errori: 0; avvisi: 3

### Avvisi (da guardare a mano)

| # | Problema |
|---|---|
| 2 | la risposta "580" compare nella domanda: la rivela? |
| 15 | la risposta "3" compare nella domanda: la rivela? |
| 20 | la risposta "Un numero da 1 a 6" compare nella domanda: la rivela? |

Gli avvisi "la risposta compare nella domanda" sugli esercizi approvati sono domande di confronto o di scelta in cui le alternative stanno per forza nel testo (chi ha di più, quale numero è maggiore, aperta o chiusa…): non rivelano la risposta. Le risposte "con più forme" o "lunghe" sono state controllate a mano.

## Verifica matematica

Ogni esercizio letto e ricalcolato da Claude (i calcoli con i decimali, π = 3,14, la varianza e i criteri di divisibilità anche con codice).

### Da correggere

Nessuno.

### Scartati

Nessuno.

### Approvati

1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20.

Note che non bloccano l'approvazione:
- n 2: l'opzione 558 non è tra i numeri della domanda: distrattore strano ma innocuo.

## Approvazione

Okay dell’utente il 2026-12-18: lotto spostato in `approvati/`.
