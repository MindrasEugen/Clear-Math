# Tappa 10 — Validatore delle risposte più tollerante

Ultima modifica: 2026-12-17

## Obiettivo
Uno studente che scrive la risposta giusta in una forma normale non deve essere segnato sbagliato. Oggi il confronto è esatto: "11,5" non vale come "11.5", "9" non vale come "9 cm", "34%" non vale come "circa 34%".

Misura del problema (2026-12-17, 16.380 esercizi generati su tutti i gradi): 1802 risposte con unità di misura, 585 con il punto decimale, 119 con "circa".

## Attività
- [ ] `src/utils/answerValidator.js`: virgola e punto decimale equivalenti ("11,5" = "11.5"), senza confondere la virgola che separa più valori ("46 e 11.5", "2, 3, 5")
- [ ] Unità di misura facoltativa: se la risposta attesa è "numero + unità", basta il numero giusto; un'unità diversa da quella attesa resta sbagliata ("9 m" non vale "9 cm")
- [ ] "circa" ignorato in tutte e due le risposte
- [ ] Varianti comuni delle unità: "cm2" = "cm²" = "cm quadrati", "euro" = "€", "°C" = "gradi"
- [ ] Test del validatore per ogni regola, compresi i casi che devono restare sbagliati
- [ ] Controllo su tutti i gradi: per ogni esercizio generato, la risposta attesa scritta "come la scriverebbe uno studente" (virgola, senza unità) deve risultare giusta

## Come verificare
- `pnpm test` e `pnpm lint` verdi.
- Script sui 13 gradi: 0 risposte attese che non riconoscono la propria forma "da studente".
- Nel browser: un esercizio con unità e uno con decimali, risposta scritta senza unità e con la virgola → segnata giusta.

## Esito
Da fare.

## Decisioni prese
- Si corregge il validatore, non le risposte grado per grado: un solo punto da cambiare, e i generatori futuri ne beneficiano subito.

## Problemi aperti
- "1/2" e "0.5" restano diverse (vedi [90-fuori-mvp.md](90-fuori-mvp.md)).
