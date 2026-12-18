# Report di verifica: 2026-12-18-grado06-opencode.json

Ultima modifica: 2026-12-18

- Grado 6, origine: opencode / big-pickle
- Perimetro: `git status` con solo i 13 lotti nuovi in `in-arrivo/`, nessun altro file toccato: ok.
- Esito: **okay completo (in attesa dell'okay dell'utente)** — approvati 20, da correggere 0, scartati 0 su 20.

## Controlli automatici

### Controlli automatici: 2026-12-18-grado06-opencode.json

- Grado 6, origine: opencode / big-pickle
- Esercizi: 20 (validi per il formato: 20)
- Difficoltà: {"low":5,"mid":7,"high":8}; tipo: {"aperta":12,"multipla":8}
- Argomenti coperti: 16; mancanti: nessuno
- Errori: 0; avvisi: 2

### Avvisi (da guardare a mano)

| # | Problema |
|---|---|
| 15 | la risposta "Pallavolo" compare nella domanda: la rivela? |
| 17 | la risposta "4" compare nella domanda: la rivela? |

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
- n 1: argomento "insiemi numerici" svolto come addizione di decimali: accettabile ma debole.

## Approvazione

Okay dell’utente il 2026-12-18: lotto spostato in `approvati/`.

## Correzione dopo l’approvazione (2026-12-18)

Il nuovo controllo delle opzioni con lo stesso valore ha trovato nell’esercizio 5 le opzioni "4/10" e "2/5" (stesso valore, sfuggito alla verifica a mano). Con l’okay dell’utente "2/5" è diventato "4/5" (errore tipico: 3/5 + 1/5 senza portare allo stesso denominatore). Ricontrollo: 0 errori; resta l’avviso su "4/10", distrattore voluto (somma dei numeratori con denominatore 10).
