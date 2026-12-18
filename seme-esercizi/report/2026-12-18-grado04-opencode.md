# Report di verifica: 2026-12-18-grado04-opencode.json

Ultima modifica: 2026-12-18

- Grado 4, origine: opencode / big-pickle
- Perimetro: `git status` con solo i 13 lotti nuovi in `in-arrivo/`, nessun altro file toccato: ok.
- Esito: **da correggere** — approvati 17, da correggere 3, scartati 0 su 20.

## Controlli automatici

### Controlli automatici: 2026-12-18-grado04-opencode.json

- Grado 4, origine: opencode / big-pickle
- Esercizi: 20 (validi per il formato: 20)
- Difficoltà: {"low":6,"mid":8,"high":6}; tipo: {"aperta":10,"multipla":10}
- Argomenti coperti: 16; mancanti: nessuno
- Errori: 0; avvisi: 2

### Avvisi (da guardare a mano)

| # | Problema |
|---|---|
| 2 | la risposta "70999" compare nella domanda: la rivela? |
| 7 | la risposta "2/3" compare nella domanda: la rivela? |

Gli avvisi "la risposta compare nella domanda" sugli esercizi approvati sono domande di confronto o di scelta in cui le alternative stanno per forza nel testo (chi ha di più, quale numero è maggiore, aperta o chiusa…): non rivelano la risposta. Le risposte "con più forme" o "lunghe" sono state controllate a mano.

## Verifica matematica

Ogni esercizio letto e ricalcolato da Claude (i calcoli con i decimali, π = 3,14, la varianza e i criteri di divisibilità anche con codice).

### Da correggere

| n | Problema e suggerimento |
|---|---|
| 5 | Forma della risposta: la domanda "1/2 = ?/8" chiede il numero mancante, ma la risposta è "4/8". Chi scrive "4" viene segnato sbagliato. Cambiare la risposta in "4" oppure la domanda in "Scrivi la frazione equivalente a 1/2 con denominatore 8". |
| 12 | Argomento sbagliato: l'isoperimetria riguarda il perimetro, non il concetto di superficie (`grado4_spazio_superficie`). Sostituire con un esercizio sulla superficie (per esempio figure equiestese con quadretti) o spostare su un argomento adatto. |
| 20 | Difficoltà e argomento: "quanti esiti ha una moneta" è low, non high, e non calcola una probabilità come rapporto (`grado4_dati_probabilita_rapporto`). Chiedere un rapporto (per esempio estrazione da un sacchetto) con difficoltà adatta. |

### Scartati

Nessuno.

### Approvati

1, 2, 3, 4, 6, 7, 8, 9, 10, 11, 13, 14, 15, 16, 17, 18, 19.

## Secondo controllo (2026-12-18)

Su richiesta dell’utente gli esercizi da correggere li ha corretti Claude a mano (non l’agente esterno): il campo `source` resta quello del lotto, gli esercizi riscritti sono questi.

- Esercizi corretti: 5 (risposta 4), 12 e 20 (riscritti sull’argomento giusto).
- Ogni esercizio corretto è stato ricalcolato (i valori nuovi anche con codice).
- Controllo automatico dopo le correzioni: errori 0; avvisi: 2. Gli avvisi rimasti sono domande di confronto o di scelta con le alternative nel testo, o falsi allarmi (G10 #18: la domanda non contiene la soluzione).
- Esito: **okay completo**, 20 esercizi approvati su 20, approvato dall’utente.

## Approvazione

Okay dell’utente il 2026-12-18: lotto spostato in `approvati/`.
