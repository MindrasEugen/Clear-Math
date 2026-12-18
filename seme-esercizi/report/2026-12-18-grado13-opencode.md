# Report di verifica: 2026-12-18-grado13-opencode.json

Ultima modifica: 2026-12-18

- Grado 13, origine: opencode / big-pickle
- Perimetro: `git status` con solo i 13 lotti nuovi in `in-arrivo/`, nessun altro file toccato: ok.
- Esito: **da correggere** — approvati 18, da correggere 2, scartati 0 su 20.

## Controlli automatici

### Controlli automatici: 2026-12-18-grado13-opencode.json

- Grado 13, origine: opencode / big-pickle
- Esercizi: 20 (validi per il formato: 20)
- Difficoltà: {"low":4,"mid":9,"high":7}; tipo: {"aperta":12,"multipla":8}
- Argomenti coperti: 9; mancanti: nessuno
- Errori: 0; avvisi: 1

### Avvisi (da guardare a mano)

| # | Problema |
|---|---|
| 14 | la risposta "Minimo" compare nella domanda: la rivela? |

Gli avvisi "la risposta compare nella domanda" sugli esercizi approvati sono domande di confronto o di scelta in cui le alternative stanno per forza nel testo (chi ha di più, quale numero è maggiore, aperta o chiusa…): non rivelano la risposta. Le risposte "con più forme" o "lunghe" sono state controllate a mano.

## Verifica matematica

Ogni esercizio letto e ricalcolato da Claude (i calcoli con i decimali, π = 3,14, la varianza e i criteri di divisibilità anche con codice).

### Da correggere

| n | Problema e suggerimento |
|---|---|
| 3 | Passaggi sbagliati: per x → 1 la forma è 0/0, non ∞/∞, e il rapporto dei coefficienti non c'entra (la risposta 2 è giusta per caso: (x − 1)(x + 1)/(x − 1) = x + 1 → 2). Formato: "x^2" e "->" invece di x<sup>2</sup> e "per x → 1". È anche quasi uguale al #2: meglio un limite diverso. |
| 14 | Formato: "x^2 - 4x + 3" invece di x<sup>2</sup> − 4x + 3. |

### Scartati

Nessuno.

### Approvati

1, 2, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 15, 16, 17, 18, 19, 20.

Note che non bloccano l'approvazione:
- n 9: segnato high ma è un calcolo diretto.

## Secondo controllo (2026-12-18)

Su richiesta dell’utente gli esercizi da correggere li ha corretti Claude a mano (non l’agente esterno): il campo `source` resta quello del lotto, gli esercizi riscritti sono questi.

- Esercizi corretti: 3 (nuovo limite 0/0, −1/4), 14 (formato x<sup>2</sup>).
- Ogni esercizio corretto è stato ricalcolato (i valori nuovi anche con codice).
- Controllo automatico dopo le correzioni: errori 0; avvisi: 1. Gli avvisi rimasti sono domande di confronto o di scelta con le alternative nel testo, o falsi allarmi (G10 #18: la domanda non contiene la soluzione).
- Esito: **okay completo**, 20 esercizi approvati su 20, approvato dall’utente.

## Approvazione

Okay dell’utente il 2026-12-18: lotto spostato in `approvati/`.
