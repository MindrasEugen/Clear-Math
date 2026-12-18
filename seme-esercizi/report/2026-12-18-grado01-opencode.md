# Report di verifica: 2026-12-18-grado01-opencode.json

Ultima modifica: 2026-12-18

- Grado 1, origine: opencode / big-pickle
- Perimetro: `git status` con solo i 13 lotti nuovi in `in-arrivo/`, nessun altro file toccato: ok.
- Esito: **da correggere** — approvati 18, da correggere 2, scartati 0 su 20.

## Controlli automatici

### Controlli automatici: 2026-12-18-grado01-opencode.json

- Grado 1, origine: opencode / big-pickle
- Esercizi: 20 (validi per il formato: 20)
- Difficoltà: {"low":7,"mid":7,"high":6}; tipo: {"aperta":8,"multipla":12}
- Argomenti coperti: 15; mancanti: grado1_numeri_valore_posizionale
- Errori: 0; avvisi: 4

### Avvisi (da guardare a mano)

| # | Problema |
|---|---|
| 3 | la risposta "Mia" compare nella domanda: la rivela? |
| 5 | la risposta "15" compare nella domanda: la rivela? |
| 12 | risposta lunga, sembra una frase: "La prima parte è vera, la seconda è falsa" |
| 16 | la risposta "Omar" compare nella domanda: la rivela? |

Gli avvisi "la risposta compare nella domanda" sugli esercizi approvati sono domande di confronto o di scelta in cui le alternative stanno per forza nel testo (chi ha di più, quale numero è maggiore, aperta o chiusa…): non rivelano la risposta. Le risposte "con più forme" o "lunghe" sono state controllate a mano.

## Verifica matematica

Ogni esercizio letto e ricalcolato da Claude (i calcoli con i decimali, π = 3,14, la varianza e i criteri di divisibilità anche con codice).

### Da correggere

| n | Problema e suggerimento |
|---|---|
| 12 | Ambiguo. Con il connettivo "e" (argomento della domanda) una frase con una parte falsa è tutta falsa: anche l'opzione "Tutta la frase è falsa" si può difendere. Inoltre la domanda "Quale frase è vera?" non corrisponde alle opzioni. Riscrivere, per esempio: "Nella frase «Un gatto ha 4 zampe e sa volare», quale parte è vera?". |
| 15 | La domanda rivela la risposta: "Il sole è in alto rispetto a te. Dove si trova?" → "Sopra" ripete "in alto". Riscrivere con una situazione da interpretare (per esempio la lampada e il tavolo). |

### Scartati

Nessuno.

### Approvati

1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 13, 14, 16, 17, 18, 19, 20.

Note che non bloccano l'approvazione:
- n 4: argomento "quantità" svolto come addizione: accettabile.
- n 19: "Quale è" → meglio "Qual è" (ritocco facoltativo).

## Secondo controllo (2026-12-18)

Su richiesta dell’utente gli esercizi da correggere li ha corretti Claude a mano (non l’agente esterno): il campo `source` resta quello del lotto, gli esercizi riscritti sono questi.

- Esercizi corretti: 12, 15 (riscritti); 19 ("Qual è", nota facoltativa).
- Ogni esercizio corretto è stato ricalcolato (i valori nuovi anche con codice).
- Controllo automatico dopo le correzioni: errori 0; avvisi: 4. Gli avvisi rimasti sono domande di confronto o di scelta con le alternative nel testo, o falsi allarmi (G10 #18: la domanda non contiene la soluzione).
- Esito: **okay completo**, 20 esercizi approvati su 20, approvato dall’utente.

## Approvazione

Okay dell’utente il 2026-12-18: lotto spostato in `approvati/`.
