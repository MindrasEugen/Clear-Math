# Report di verifica: 2026-12-18-grado09-opencode.json

Ultima modifica: 2026-12-18

- Grado 9, origine: opencode / big-pickle
- Perimetro: `git status` con solo i 13 lotti nuovi in `in-arrivo/`, nessun altro file toccato: ok.
- Esito: **da correggere** — approvati 15, da correggere 5, scartati 0 su 20.

## Controlli automatici

### Controlli automatici: 2026-12-18-grado09-opencode.json

- Grado 9, origine: opencode / big-pickle
- Esercizi: 20 (validi per il formato: 20)
- Difficoltà: {"low":4,"mid":8,"high":8}; tipo: {"aperta":11,"multipla":9}
- Argomenti coperti: 15; mancanti: nessuno
- Errori: 0; avvisi: 0

Gli avvisi "la risposta compare nella domanda" sugli esercizi approvati sono domande di confronto o di scelta in cui le alternative stanno per forza nel testo (chi ha di più, quale numero è maggiore, aperta o chiusa…): non rivelano la risposta. Le risposte "con più forme" o "lunghe" sono state controllate a mano.

## Verifica matematica

Ogni esercizio letto e ricalcolato da Claude (i calcoli con i decimali, π = 3,14, la varianza e i criteri di divisibilità anche con codice).

### Da correggere

| n | Problema e suggerimento |
|---|---|
| 2 | Due risposte giuste: l'opzione "{1, 2, 2, 3, 4}" è lo stesso insieme della risposta (in un insieme gli elementi ripetuti contano una volta). Sostituirla, per esempio con "{1, 2, 3}". |
| 10 | Passaggi sbagliati: parlano di angoli corrispondenti tra rette parallele, mentre la domanda è su un triangolo isoscele (passaggi giusti: (180° − 40°) ÷ 2 = 70°). Inoltre l'argomento `grado9_spazio_rette_parallele` chiede rette parallele e trasversale: meglio un esercizio su quello. |
| 14 | Argomento sbagliato: il teorema di Pitagora non riguarda la classificazione delle equazioni (`grado9_relazioni_equazioni_classificazione`). Sostituire con un'equazione da classificare (determinata, indeterminata, impossibile). |
| 19 | Argomento sbagliato: arrotondare √20 non è varianza o deviazione standard (`grado9_dati_devstd_varianza`). Sostituire, per esempio, con la deviazione standard di un insieme di valori con risultato esatto. |
| 20 | Ambiguo: l'opzione "4" è la varianza campionaria (divisione per n − 1) degli stessi dati. Aggiungere nella domanda "dividendo per il numero dei valori" oppure sostituire l'opzione 4. |

### Scartati

Nessuno.

### Approvati

1, 3, 4, 5, 6, 7, 8, 9, 11, 12, 13, 15, 16, 17, 18.

## Secondo controllo (2026-12-18)

Su richiesta dell’utente gli esercizi da correggere li ha corretti Claude a mano (non l’agente esterno): il campo `source` resta quello del lotto, gli esercizi riscritti sono questi.

- Esercizi corretti: 2 (opzione {1, 2, 3}), 10 (angoli coniugati interni, 115°), 14 (equazione indeterminata), 19 (varianza di 1, 5, 7, 11 = 13), 20 (definizione della varianza nel testo).
- Ogni esercizio corretto è stato ricalcolato (i valori nuovi anche con codice).
- Controllo automatico dopo le correzioni: errori 0; avvisi: 0. Gli avvisi rimasti sono domande di confronto o di scelta con le alternative nel testo, o falsi allarmi (G10 #18: la domanda non contiene la soluzione).
- Esito: **okay completo**, 20 esercizi approvati su 20, approvato dall’utente.

## Approvazione

Okay dell’utente il 2026-12-18: lotto spostato in `approvati/`.
