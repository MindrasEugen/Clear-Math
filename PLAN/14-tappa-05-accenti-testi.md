# Tappa 05 — Accenti nei testi degli esercizi

Ultima modifica: 2026-11-15

## Obiettivo
Correggere i testi visibili allo studente scritti senza accenti (es. "Qual e la probabilita", "cifra delle unita", "piu", "e cosi via"), senza rompere la verifica delle risposte.

## Attività
Ordine scelto: prima il validatore, poi i testi.
- [x] **Validatore che ignora gli accenti** (`src/utils/answerValidator.js`): "unità" e "unita" valgono entrambe. Prima uno studente che scriveva giustamente "4 unità" veniva segnato sbagliato, perché la risposta attesa era "4 unita".
- [x] Test del validatore: accenti nelle due direzioni, apostrofo tipografico, simboli matematici che non devono confondersi (≠ con =, ∉ con ∈)
- [x] Fotografia delle risposte dei Gradi 1-4 con seed fisso (7920 esercizi), per il confronto prima/dopo
- [ ] Correzione dei testi dei Gradi 1-4 (delegata a Codex): circa 200 parole note + circa 100 "e" da valutare una per una (congiunzione o verbo "è")
- [ ] Controllo prima/dopo: con il seed fisso devono cambiare solo gli accenti, mai numeri, struttura o coerenza tra risposta e opzioni
- [ ] Gradi 5-13: insieme alla [Tappa 04](13-tappa-04-varieta-gradi-5-13.md), grado per grado

## Come verificare
- `pnpm test` e `pnpm lint` verdi.
- `grep -nE "\b(Qual e|unita|perche|piu|citta|cosi|probabilita|meta|quantita|c'e)\b" src/utils/exerciseGenerators/grade[1-4]/*.js` → nessun risultato dentro le stringhe.
- Confronto della fotografia prima/dopo: togliendo gli accenti, i due risultati devono essere identici.
- Nessun BOM e nessun carattere corrotto ("Ã", "�") nei file modificati.

## Esito
In corso.

## Decisioni prese
- Il validatore toglie gli accenti solo dalle lettere: anche simboli come ≠ si scompongono in Unicode (NFD), e toglierne il segno trasformerebbe ≠ in =. Uniforma anche l'apostrofo tipografico (’), che la tastiera del telefono inserisce spesso.

## Problemi aperti
- Sui Gradi 6 e 8 alcuni generatori mescolano gli elementi con `Math.random()` invece che con il generatore con seed (`grade6/dati_e_previsioni.js`, `grade6/numeri.js`, `grade8/dati_e_previsioni.js`): i risultati non si possono riprodurre con il seed. Da valutare nella [Tappa 08](17-tappa-08-test-gradi-scoperti.md).
