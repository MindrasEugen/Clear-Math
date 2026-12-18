# Report di verifica: 2026-12-18-grado12-opencode.json

Ultima modifica: 2026-12-18

- Grado 12, origine: opencode / big-pickle
- Perimetro: `git status` con solo i 13 lotti nuovi in `in-arrivo/`, nessun altro file toccato: ok.
- Esito: **da correggere** — approvati 17, da correggere 3, scartati 0 su 20.

## Controlli automatici

### Controlli automatici: 2026-12-18-grado12-opencode.json

- Grado 12, origine: opencode / big-pickle
- Esercizi: 20 (validi per il formato: 20)
- Difficoltà: {"low":5,"mid":7,"high":8}; tipo: {"aperta":11,"multipla":9}
- Argomenti coperti: 11; mancanti: grado12_dati_combinazioni_binomio
- Errori: 0; avvisi: 0

Gli avvisi "la risposta compare nella domanda" sugli esercizi approvati sono domande di confronto o di scelta in cui le alternative stanno per forza nel testo (chi ha di più, quale numero è maggiore, aperta o chiusa…): non rivelano la risposta. Le risposte "con più forme" o "lunghe" sono state controllate a mano.

## Verifica matematica

Ogni esercizio letto e ricalcolato da Claude (i calcoli con i decimali, π = 3,14, la varianza e i criteri di divisibilità anche con codice).

### Da correggere

| n | Problema e suggerimento |
|---|---|
| 8 | Argomento sbagliato: l'asse maggiore di un'ellisse non riguarda il teorema dei seni o del coseno. Sostituire con un esercizio sul teorema dei seni. |
| 15 | Passaggi e difficoltà: la domanda dice che cos 90° è noto e i passaggi non usano la formula di addizione, quindi l'esercizio non è high. Passaggi giusti: cos 60° · cos 30° − sin 60° · sin 30° = √3/4 − √3/4 = 0; meglio un angolo non notevole come somma (per esempio cos 75° = cos(45° + 30°)). |
| 20 | Frazione non ridotta: "3/9" va ai minimi termini, "1/3" (anche l'opzione 4/10 → 2/5). |

### Scartati

Nessuno.

### Approvati

1, 2, 3, 4, 5, 6, 7, 9, 10, 11, 12, 13, 14, 16, 17, 18, 19.

## Secondo controllo (2026-12-18)

Su richiesta dell’utente gli esercizi da correggere li ha corretti Claude a mano (non l’agente esterno): il campo `source` resta quello del lotto, gli esercizi riscritti sono questi.

- Esercizi corretti: 8 (teorema dei seni, 16 cm), 15 (cos 75° con la formula di addizione), 20 (risposta 1/3).
- Ogni esercizio corretto è stato ricalcolato (i valori nuovi anche con codice).
- Controllo automatico dopo le correzioni: errori 0; avvisi: 0. Gli avvisi rimasti sono domande di confronto o di scelta con le alternative nel testo, o falsi allarmi (G10 #18: la domanda non contiene la soluzione).
- Esito: **okay completo**, 20 esercizi approvati su 20, approvato dall’utente.

## Approvazione

Okay dell’utente il 2026-12-18: lotto spostato in `approvati/`.
