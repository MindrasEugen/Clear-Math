# Tappa 10 — Validatore delle risposte più tollerante

Ultima modifica: 2026-12-17

## Obiettivo
Uno studente che scrive la risposta giusta in una forma normale non deve essere segnato sbagliato. Oggi il confronto è esatto: "11,5" non vale come "11.5", "9" non vale come "9 cm", "34%" non vale come "circa 34%".

Misura del problema (2026-12-17, 16.380 esercizi generati su tutti i gradi): 1802 risposte con unità di misura, 585 con il punto decimale, 119 con "circa".

## Attività
- [x] `src/utils/answerValidator.js`: virgola e punto decimale equivalenti ("11,5" = "11.5"), senza confondere la virgola che separa più valori ("46 e 11.5", "2, 3, 5")
- [x] Unità di misura facoltativa: se la risposta attesa è "numero + unità", basta il numero giusto; un'unità diversa da quella attesa resta sbagliata ("9 m" non vale "9 cm")
- [x] "circa" ignorato in tutte e due le risposte
- [x] Varianti comuni delle unità: "cm2" = "cm²" = "cm quadrati", "euro" = "€", "°C" = "gradi"
- [x] Test del validatore per ogni regola, compresi i casi che devono restare sbagliati
- [x] Controllo su tutti i gradi: per ogni esercizio generato, la risposta attesa scritta "come la scriverebbe uno studente" (virgola, senza unità) deve risultare giusta

## Come verificare
- `pnpm test` e `pnpm lint` verdi.
- Script sui 13 gradi: 0 risposte attese che non riconoscono la propria forma "da studente".
- Nel browser: un esercizio con unità e uno con decimali, risposta scritta senza unità e con la virgola → segnata giusta.

## Esito
Completata il 2026-12-17, delegata a Codex in 2 giri (il secondo per `km3` → `km³`, "2x3" = "2 x 3" e i commenti JSDoc).
- File: `src/utils/answerValidator.js` (funzioni `stripCirca`, `normalizeUnits`, `trimDecimalZeros`, `compactSymbols`, `normalizeMultiplication`, `matchesOptionalUnit`), `src/utils/__tests__/answerValidator.test.js` (da 30 a 88 test).
- `pnpm test` 299/299, `pnpm lint` 0 errori, `pnpm build` ok.
- Script sui 13 gradi (16.110 esercizi a risposta aperta): 0 risposte attese rifiutate; 0 forme "da studente" rifiutate (prima 1075); 0 risposte con un numero sbagliato accettate.
- Browser, Classe Quinta: 18 risposte scritte come uno studente (virgola, senza unità, `cm³`, `€`, "si" senza accento) tutte segnate giuste; "8 m" invece di "8 cm", "19,6" invece di "19,5", "57 cm" invece di "57 euro" segnate sbagliate.

## Decisioni prese
- Si corregge il validatore, non le risposte grado per grado: un solo punto da cambiare, e i generatori futuri ne beneficiano subito.
- Regole (2026-12-17): "circa" ignorato; unità uniformate (cm2 = cm², € = euro, litri = l); virgola decimale accettata provando la risposta sia come elenco sia come numero decimale; zeri finali dei decimali ignorati ("15.0" = "15", cambia un test esistente di proposito); spazi intorno ai simboli ignorati ("x=2" = "x = 2"); × e * come x; unità facoltativa solo se la risposta attesa è esattamente numero + una unità, e un'unità diversa resta sbagliata.
- Restano fuori i numeri con il punto delle migliaia ("13.884.000"): ambigui con i decimali ("1.500").

## Problemi aperti
- Spazio tra coefficiente e variabile non accettato: "16 x^4" è segnata sbagliata se l'attesa è "16x^4".
- Vincolo per i generatori: le risposte non usano mai il punto come separatore delle migliaia (scritto nel commento di `trimDecimalZeros`).
- "1/2" e "0.5" restano diverse (vedi [90-fuori-mvp.md](90-fuori-mvp.md)).
