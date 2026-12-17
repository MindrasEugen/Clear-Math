# Tappa 23 — Correzioni didattiche urgenti

Ultima modifica: 2026-12-18

## Obiettivo
Correggere gli esercizi sbagliati che gli studenti vedono già oggi, trovati nella rilettura tecnica esterna e verificati da Claude ([audit](../audit/2026-12-17-rilettura-tecnica-esterna-audit.md), punti 1-4), e impedire con test globali che si ripresentino. Nessuna funzione nuova.

## Attività
- [x] Grado 1: domande con dati sufficienti e una sola risposta: conteggio (media, "Completa: 8, ___" con lunghezza della sequenza dichiarata), orientamento (bassa, posizione descritta nel testo), forme (media e alta, una sola figura possibile), classificazione (bassa, colori scritti nel testo)
- [x] Grado 2, figure piane (alta): indovinello "4 lati e 4 angoli" con un dato che identifica una sola figura
- [x] Grado 9, scomposizione (bassa): raccogliere il massimo comun divisore ("18x(x + 1)", non "3x(6x + 6)")
- [x] Grado 10, equazioni biquadratiche: soluzioni in ordine crescente nella risposta attesa e risposta accettata in qualunque ordine
- [x] Grado 2, tabelline (`generateTabellineExercises`): distrattori distinti e diversi dalla risposta giusta
- [x] Grado 1, classificazione (media): il codice cerca i campi `colore`/`forma` ma gli oggetti hanno `color`/`shape`, quindi la risposta attesa è sempre "nessuno" o "0"; colori e forme scritti nel testo (trovato da Claude il 2026-12-18)
- [x] Grado 1, forme (alta, vero/falso): "Una forma ha 4 lati. È vero che è un quadrato?" attende "vero" senza dati sufficienti (trovato da Claude il 2026-12-18)
- [x] Grado 1, orientamento: articoli e preposizioni giusti ("la libro", "è destra la palla" oggi) (trovato da Claude il 2026-12-18)
- [x] Grado 2, tabelline (bassa) e figure piane (alta): risposta giusta sempre come prima opzione (visibile nel PDF): opzioni mescolate (trovato da Claude il 2026-12-18)
- [x] Grado 1, vero/falso in confronto (alta), addizione e sottrazione (media e alta): risposta attesa "true"/"false" mentre lo studente scrive "vero"/"falso", quindi sempre segnato sbagliato (trovato dal test globale il 2026-12-18)
- [x] Test globale su tutti i generatori (seme fisso): opzioni uniche e una sola giusta nelle scelte multiple; stessa domanda con stesse opzioni → stessa risposta attesa; nella scomposizione la parte tra parentesi non ha altri fattori comuni; la risposta giusta non sta sempre nella stessa posizione

## Come verificare
- Lo script di verifica del 2026-12-17 (`verifica-report.mjs` nella cartella temporanea di Claude, da portare nei test) dà 0 combinazioni ambigue e 0 opzioni doppie.
- "18x(x + 1)" e "x = ±5, x = ±1" accettate.
- `pnpm test`, `pnpm lint`, `pnpm build` verdi.

## Esito
**Completata il 2026-12-18.**

Misure con lo script di verifica (seme 12345), prima → dopo: combinazioni ambigue 10 → 0; scelte multiple con opzioni doppie 51 → 0; argomenti con la risposta giusta sempre al primo posto 2 → 0.

Cosa è cambiato (lavoro di Codex in tre giri da circa 2 minuti, controllato da Claude):
- `grade1/numeri.js`: conteggio medio con la fine della sequenza nel testo ("Conta da 13 fino a 15: 13, ___"); vero/falso con risposta "vero"/"falso" invece di "true"/"false" (prima chi scriveva "vero" era segnato sbagliato); "Quanti libri" invece di "Quante libri".
- `grade1/spazio_e_figure.js`: orientamento con articoli, preposizioni e maiuscole giuste; livello basso con il dato in forma inversa ("Il tavolo è dietro il bambino. Allora il bambino è ___ al tavolo."); dentro/fuori solo con un contenitore e tolti dalle catene del livello alto ("fuori" non passa da un oggetto all'altro). Forme con una frase che identifica una sola figura (quadrato: 4 lati tutti uguali; rettangolo: due lunghi e due corti) e opzioni mescolate.
- `grade1/relazioni_e_funzioni.js`: classificazione bassa con i colori scritti nel testo; media riscritta con figure colorate e campi giusti (prima la risposta era sempre "nessuno" o "0"); alta con aggettivi accordati ("blu e grandi").
- `grade2/numeri.js`: tabelline con tre distrattori diversi, positivi e mescolati; id delle opzioni uguali al valore.
- `grade2/spazio_e_figure.js`: nota del rettangolo esclusiva, indovinello con la proprietà della figura, opzioni mescolate; `riconosci_nome` chiede la figura da una sua proprietà (prima poteva chiedere "3 lati uguali e angoli retti" con risposta "quadrato"; ritocco di Claude per tenere la varietà).
- `grade9/numeri.js`: scomposizione con il massimo comun divisore ("8x(4x + 3)", mai "4x(8x + 6)").
- `grade10/relazioni_e_funzioni.js`: soluzioni biquadratiche in ordine crescente, spazi della domanda sistemati.
- `answerValidator.js`: elenchi di soluzioni "x = …" accettati in qualunque ordine ([ADR 0017](../ADR/0017-soluzioni-in-qualunque-ordine.md)); test in `answerValidator.test.js`.
- `src/utils/exerciseGenerators/__tests__/coerenza.test.js` (nuovo, scritto da Claude): 8 controlli su tutti i 546 incroci grado/argomento/difficoltà, 1.000 esercizi ciascuno.

Verifiche: `pnpm test` 332 test verdi (frontend), `pnpm lint` 0 errori (7 avvisi di prima), `pnpm build` ok; campioni di domande letti da Claude per Grado 1 e Grado 2.

## Decisioni prese
- Correzioni dei generatori delegate a Codex in tre giri (Grado 1; ritocchi al Grado 1 dopo la lettura di un campione; Gradi 2, 9, 10 e validatore), un giro alla volta; il test globale lo scrive Claude, per non far scrivere allo stesso agente codice e controllo (2026-12-18).
- Tappa nuova solo per gli errori che gli studenti vedono oggi; le altre criticità della rilettura sono distribuite nelle tappe esistenti (2026-12-17, con il via dell'utente).

## Problemi aperti
- Orientamento del Grado 1: scene corrette ma a volte strane ("La sedia è sotto il cane. Il cane è sotto il libro."). Da rivedere con la varietà degli enunciati.
- Grado 2, figure piane (media): domande come "Qual è la differenza principale tra un trapezio e un triangolo?" attendono un testo lungo e fisso, che il validatore non può riconoscere. Da affrontare con la validazione per famiglia di risposta ([Tappa 19](29-tappa-19-identita-esercizi.md)).
- Il test globale controlla la coerenza, non il senso didattico: domande sbagliate ma sempre uguali (come la classificazione media di prima, che rispondeva sempre "nessuno") lo superano. Serve ancora leggere campioni di esercizi.
