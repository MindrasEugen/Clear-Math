# Report di verifica: 2026-12-18-grado02-opencode.json

Ultima modifica: 2026-12-18

- Grado 2, origine: opencode / big-pickle
- Perimetro: `git status` con solo i 13 lotti nuovi in `in-arrivo/`, nessun altro file toccato: ok.
- Esito: **da correggere** — approvati 19, da correggere 1, scartati 0 su 20.

## Controlli automatici

### Controlli automatici: 2026-12-18-grado02-opencode.json

- Grado 2, origine: opencode / big-pickle
- Esercizi: 20 (validi per il formato: 20)
- Difficoltà: {"low":6,"mid":8,"high":6}; tipo: {"aperta":10,"multipla":10}
- Argomenti coperti: 16; mancanti: grado2_relazioni_tabelle, grado2_relazioni_problemi
- Errori: 0; avvisi: 4

### Avvisi (da guardare a mano)

| # | Problema |
|---|---|
| 12 | la risposta "Chiusa" compare nella domanda: la rivela? |
| 13 | la risposta "interna" compare nella domanda: la rivela? |
| 19 | la risposta "Sofia" compare nella domanda: la rivela? |
| 20 | la risposta "Rossa" compare nella domanda: la rivela? |

Gli avvisi "la risposta compare nella domanda" sugli esercizi approvati sono domande di confronto o di scelta in cui le alternative stanno per forza nel testo (chi ha di più, quale numero è maggiore, aperta o chiusa…): non rivelano la risposta. Le risposte "con più forme" o "lunghe" sono state controllate a mano.

## Verifica matematica

Ogni esercizio letto e ricalcolato da Claude (i calcoli con i decimali, π = 3,14, la varianza e i criteri di divisibilità anche con codice).

### Da correggere

| n | Problema e suggerimento |
|---|---|
| 13 | La domanda rivela la risposta: "La pecora è dentro la linea chiusa" → "interna". Meglio una scelta multipla con una situazione da riconoscere, oppure chiedere quale animale sta nella regione esterna. |

### Scartati

Nessuno.

### Approvati

1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 14, 15, 16, 17, 18, 19, 20.

## Secondo controllo (2026-12-18)

Su richiesta dell’utente gli esercizi da correggere li ha corretti Claude a mano (non l’agente esterno): il campo `source` resta quello del lotto, gli esercizi riscritti sono questi.

- Esercizi corretti: 13 (riscritto come scelta multipla).
- Ogni esercizio corretto è stato ricalcolato (i valori nuovi anche con codice).
- Controllo automatico dopo le correzioni: errori 0; avvisi: 4. Gli avvisi rimasti sono domande di confronto o di scelta con le alternative nel testo, o falsi allarmi (G10 #18: la domanda non contiene la soluzione).
- Esito: **okay completo**, 20 esercizi approvati su 20, approvato dall’utente.

## Approvazione

Okay dell’utente il 2026-12-18: lotto spostato in `approvati/`.
