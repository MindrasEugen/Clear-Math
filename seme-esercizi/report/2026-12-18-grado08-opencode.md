# Report di verifica: 2026-12-18-grado08-opencode.json

Ultima modifica: 2026-12-18

- Grado 8, origine: opencode / big-pickle
- Perimetro: `git status` con solo i 13 lotti nuovi in `in-arrivo/`, nessun altro file toccato: ok.
- Esito: **da correggere** — approvati 18, da correggere 2, scartati 0 su 20.

## Controlli automatici

### Controlli automatici: 2026-12-18-grado08-opencode.json

- Grado 8, origine: opencode / big-pickle
- Esercizi: 20 (validi per il formato: 20)
- Difficoltà: {"low":5,"mid":8,"high":7}; tipo: {"multipla":8,"aperta":12}
- Argomenti coperti: 14; mancanti: nessuno
- Errori: 0; avvisi: 1

### Avvisi (da guardare a mano)

| # | Problema |
|---|---|
| 18 | la risposta "Discreta" compare nella domanda: la rivela? |

Gli avvisi "la risposta compare nella domanda" sugli esercizi approvati sono domande di confronto o di scelta in cui le alternative stanno per forza nel testo (chi ha di più, quale numero è maggiore, aperta o chiusa…): non rivelano la risposta. Le risposte "con più forme" o "lunghe" sono state controllate a mano.

## Verifica matematica

Ogni esercizio letto e ricalcolato da Claude (i calcoli con i decimali, π = 3,14, la varianza e i criteri di divisibilità anche con codice).

### Da correggere

| n | Problema e suggerimento |
|---|---|
| 15 | Ambiguo: "Il doppio di un numero aumentato di 4 dà 18" si legge anche 2(x + 4) = 18, con risposta 5. Riscrivere: "Se al doppio di un numero aggiungi 4 ottieni 18. Qual è il numero?". |
| 20 | Opzioni doppie: "1/2" e "2/4" hanno lo stesso valore. Sostituire "2/4" con "3/4". |

### Scartati

Nessuno.

### Approvati

1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 16, 17, 18, 19.

## Secondo controllo (2026-12-18)

Su richiesta dell’utente gli esercizi da correggere li ha corretti Claude a mano (non l’agente esterno): il campo `source` resta quello del lotto, gli esercizi riscritti sono questi.

- Esercizi corretti: 15 (testo non ambiguo), 20 (opzione 2/4 → 3/4).
- Ogni esercizio corretto è stato ricalcolato (i valori nuovi anche con codice).
- Controllo automatico dopo le correzioni: errori 0; avvisi: 1. Gli avvisi rimasti sono domande di confronto o di scelta con le alternative nel testo, o falsi allarmi (G10 #18: la domanda non contiene la soluzione).
- Esito: **okay completo**, 20 esercizi approvati su 20, approvato dall’utente.

## Approvazione

Okay dell’utente il 2026-12-18: lotto spostato in `approvati/`.
