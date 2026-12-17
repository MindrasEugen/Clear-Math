# Tappa 11.1 — Esercizi generati e controllati dal server

Ultima modifica: 2026-12-17

## Obiettivo
Il browser dello studente non riceve mai la risposta di un esercizio: i generatori girano nel backend, il frontend riceve solo domanda e suggerimenti, e il controllo della risposta lo fa il server. Vale anche per chi usa l'app senza login. Vedi [ADR 0009](../ADR/0009-esercizi-generati-e-controllati-dal-server.md).

## Attività
- [ ] I generatori (`src/utils/exerciseGenerators/`) e il validatore usati dal backend (girano già in Node: sono JavaScript puro, senza DOM)
- [ ] Le schede generate restano sul server per il tempo della sessione di esercizi (in memoria o in una tabella `AAA1_clearmath_Worksheet`), con un id; al browser vanno solo id, domanda, tipo, opzioni e suggerimenti
- [ ] `POST /api/worksheets` (genera una scheda: grado, argomenti, difficoltà) e `POST /api/worksheets/:id/check` (risposte dello studente → solo giusto/sbagliato per esercizio)
- [ ] Rotte aperte anche senza login, con un limite di richieste per indirizzo
- [ ] Frontend: `services/worksheetService.js`; `WorkspacePage.jsx` usa il servizio; tolto il tooltip "Risposta corretta: …" (oggi riga 363)
- [ ] PDF dello studente: solo domande e risposte dello studente, come oggi
- [ ] I generatori non sono più nel pacchetto del frontend: il bundle si alleggerisce (verificare quanto, collegato alla [Tappa 07](16-tappa-07-code-splitting.md))
- [ ] Test del server: la risposta di un esercizio non compare mai nella risposta di `POST /api/worksheets` per uno studente o un ospite
- [ ] Formato pubblico degli esercizi con un elenco esplicito dei campi ammessi: niente `answer`, `solution`, `steps` e niente flag `correct` nelle opzioni (oggi presente in tutte le scelte multiple, [audit](../audit/2026-12-17-rilettura-tecnica-esterna-audit.md), punto 6); test che lo garantisce per studenti e ospiti
- [ ] Anche la sfida del Centro Ripasso generata e controllata dal server, con le stesse regole (punto 12)
- [ ] HTML delle domande mostrato solo dopo una pulizia con un elenco di tag ammessi (`sup`, `sub`, `b`, `br`…), al posto del `dangerouslySetInnerHTML` diretto (punto 8)

## Come verificare
- Nel browser, da studente e da ospite: strumenti per sviluppatori → scheda Rete → nessuna risposta attesa nei dati ricevuti.
- `grep` nel bundle di `dist/`: nessun generatore incluso.
- Rispondere a una scheda: giusto/sbagliato come oggi, con le stesse regole del validatore ([Tappa 10](19-tappa-10-validatore.md)).
- `pnpm test` e `pnpm lint` verdi nel server e nel frontend.

## Esito
Da fare.

## Decisioni prese
- Sicurezza prima del funzionamento offline (scelta dell'utente, 2026-12-17): senza connessione l'app non genera esercizi.
- Lavoro fatto da Claude: cambia dove vive la logica principale dell'app.

## Problemi aperti
- Dove tenere le schede in corso (memoria del server o database): da decidere all'inizio della tappa, in base all'hosting.
