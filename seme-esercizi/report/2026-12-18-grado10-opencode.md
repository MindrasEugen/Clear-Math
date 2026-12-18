# Report di verifica: 2026-12-18-grado10-opencode.json

Ultima modifica: 2026-12-18

- Grado 10, origine: opencode / big-pickle
- Perimetro: `git status` con solo i 13 lotti nuovi in `in-arrivo/`, nessun altro file toccato: ok.
- Esito: **da correggere** — approvati 18, da correggere 2, scartati 0 su 20.

## Controlli automatici

### Controlli automatici: 2026-12-18-grado10-opencode.json

- Grado 10, origine: opencode / big-pickle
- Esercizi: 20 (validi per il formato: 20)
- Difficoltà: {"low":4,"mid":8,"high":8}; tipo: {"aperta":14,"multipla":6}
- Argomenti coperti: 10; mancanti: nessuno
- Errori: 0; avvisi: 2

### Avvisi (da guardare a mano)

| # | Problema |
|---|---|
| 12 | la risposta "Perpendicolari" compare nella domanda: la rivela? |
| 18 | risposta "x < -2 oppure x > 2" con più forme? |

Gli avvisi "la risposta compare nella domanda" sugli esercizi approvati sono domande di confronto o di scelta in cui le alternative stanno per forza nel testo (chi ha di più, quale numero è maggiore, aperta o chiusa…): non rivelano la risposta. Le risposte "con più forme" o "lunghe" sono state controllate a mano.

## Verifica matematica

Ogni esercizio letto e ricalcolato da Claude (i calcoli con i decimali, π = 3,14, la varianza e i criteri di divisibilità anche con codice).

### Da correggere

| n | Problema e suggerimento |
|---|---|
| 17 | Argomento sbagliato: la somma di una progressione aritmetica non riguarda la relazione tra radici e coefficienti. Sostituire, per esempio, con il prodotto delle radici di un'equazione di secondo grado senza risolverla. |
| 18 | Formato: la domanda scrive "x^2 - 4" invece di x<sup>2</sup> − 4 come nel resto del lotto. |

### Scartati

Nessuno.

### Approvati

1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 19, 20.

## Secondo controllo (2026-12-18)

Su richiesta dell’utente gli esercizi da correggere li ha corretti Claude a mano (non l’agente esterno): il campo `source` resta quello del lotto, gli esercizi riscritti sono questi.

- Esercizi corretti: 17 (prodotto delle radici, 3/2), 18 (formato x<sup>2</sup>).
- Ogni esercizio corretto è stato ricalcolato (i valori nuovi anche con codice).
- Controllo automatico dopo le correzioni: errori 0; avvisi: 3. Gli avvisi rimasti sono domande di confronto o di scelta con le alternative nel testo, o falsi allarmi (G10 #18: la domanda non contiene la soluzione).
- Esito: **okay completo**, 20 esercizi approvati su 20, approvato dall’utente.

## Approvazione

Okay dell’utente il 2026-12-18: lotto spostato in `approvati/`.
