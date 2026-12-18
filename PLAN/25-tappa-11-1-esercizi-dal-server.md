# Tappa 11.1 — Esercizi generati e controllati dal server

Ultima modifica: 2026-12-18

## Obiettivo
Il browser dello studente non riceve mai la risposta di un esercizio: i generatori girano nel backend, il frontend riceve solo domanda e suggerimenti, e il controllo della risposta lo fa il server. Vale anche per chi usa l'app senza login. Vedi [ADR 0009](../ADR/0009-esercizi-generati-e-controllati-dal-server.md).

## Attività
- [x] I generatori (`src/utils/exerciseGenerators/`) e il validatore usati dal backend (girano già in Node: sono JavaScript puro, senza DOM)
- [x] Le schede generate restano sul server per il tempo della sessione di esercizi (in memoria o in una tabella `AAA1_clearmath_Worksheet`), con un id; al browser vanno solo id, domanda, tipo, opzioni e suggerimenti
- [x] `POST /api/worksheets` (genera una scheda: grado, argomenti, difficoltà) e `POST /api/worksheets/:id/check` (risposte dello studente → solo giusto/sbagliato per esercizio)
- [x] Rotte aperte anche senza login, con un limite di richieste per indirizzo
- [x] Frontend: `services/worksheetService.js`; `WorkspacePage.jsx` usa il servizio; tolto il tooltip "Risposta corretta: …" (oggi riga 363)
- [x] PDF dello studente: solo domande e risposte dello studente, come oggi
- [x] I generatori non sono più nel pacchetto del frontend: il bundle si alleggerisce (verificare quanto, collegato alla [Tappa 07](16-tappa-07-code-splitting.md))
- [x] Test del server: la risposta di un esercizio non compare mai nella risposta di `POST /api/worksheets` per uno studente o un ospite
- [x] Formato pubblico degli esercizi con un elenco esplicito dei campi ammessi: niente `answer`, `solution`, `steps` e niente flag `correct` nelle opzioni (oggi presente in tutte le scelte multiple, [audit](../audit/2026-12-17-rilettura-tecnica-esterna-audit.md), punto 6); test che lo garantisce per studenti e ospiti
- [x] Anche la sfida del Centro Ripasso generata e controllata dal server, con le stesse regole (punto 12)
- [x] HTML delle domande mostrato solo dopo una pulizia con un elenco di tag ammessi (`sup`, `sub`, `b`, `br`…), al posto del `dangerouslySetInnerHTML` diretto (punto 8)

### Passi di lavoro (decisi il 2026-12-18)
1. **Claude** — Generatori, validatore e generatore casuale spostati con `git mv` in `server/src/exercises/` con i loro test; `DIFFICULTY` in `server/src/data/constants.js`. Il curriculum resta nel frontend; solo i test del server lo leggono con un percorso relativo (non viene pubblicato con il server).
2. **Claude** — Tabella `AAA1_clearmath_Worksheet` (id casuale, `userId` facoltativo, esercizi completi in JSON, scadenza 7 giorni, pulizia delle scadute a ogni creazione); formato pubblico con elenco dei campi ammessi (`id`, `topicId`, `type`, `question`, opzioni solo con `label`, `difficulty`, `points`, `estimatedTime`: niente risposte, soluzioni, suggerimenti, metadati); pulizia dell'HTML che ricostruisce solo i tag ammessi; rotte `POST /api/worksheets`, `POST /api/worksheets/challenge`, `POST /api/worksheets/:id/check`; limite di richieste per indirizzo; test.
3. **Codex** — Frontend: `services/worksheetService.js`, generazione da Sidebar e Dashboard, controllo in `WorkspacePage.jsx` (via il tooltip con la risposta), Centro Ripasso dal server (senza mostrare la risposta), pulizia dell'HTML anche alla visualizzazione, nessun import dei generatori.
4. **Claude** — Prove nel browser (scheda Rete, studente e ospite), `grep` nel bundle, misura del bundle.

Trovato il 2026-12-18: nel conteggio del Grado 1 il testo alternativo dell'immagine contiene la risposta (`alt="5 libri"`): da togliere nel passo 2. I suggerimenti (`hints`) non sono mostrati nell'interfaccia: non vanno al browser.

## Come verificare
- Nel browser, da studente e da ospite: strumenti per sviluppatori → scheda Rete → nessuna risposta attesa nei dati ricevuti.
- `grep` nel bundle di `dist/`: nessun generatore incluso.
- Rispondere a una scheda: giusto/sbagliato come oggi, con le stesse regole del validatore ([Tappa 10](19-tappa-10-validatore.md)).
- `pnpm test` e `pnpm lint` verdi nel server e nel frontend.

## Esito
Completata il 2026-12-18.
- **Server (Claude):** generatori, validatore e generatore casuale in `server/src/exercises/` (spostati con `git mv`); `server/src/data/{constants,topics}.js`; tabella `AAA1_clearmath_Worksheet` (migrazione `20261217235921_worksheets`, RLS attiva); `publicExercise.js` (campi ammessi), `sanitizeHtml.js` (tag ricostruiti), `challenge.js` (sfida del Centro Ripasso); `services/worksheetService.js`; `routers/worksheets.js` con le tre rotte; `middleware/optionalLogin.js` e `middleware/rateLimit.js` (30 creazioni e 120 controlli al minuto per IP, configurabili in `.env`); seme casuale all'avvio in `index.js`. Tolta la risposta dal testo alternativo dell'immagine nel conteggio del Grado 1.
- **Test del server:** 4 file nuovi (`worksheets`, `sanitizeHtml`, `publicExercise` su tutti i generatori, `rateLimit`, più `topics`): 354 test su 27 file, verdi; lint pulito.
- **Frontend (Codex, un giro, circa 4 minuti):** `services/worksheetService.js`, `generateWorksheet` unica nel contesto (usata da Sidebar e Dashboard), verifica in `WorkspacePage.jsx` dal server e senza tooltip con la risposta, Centro Ripasso dal server senza mostrare la risposta, `utils/sanitizeHtml.js` (stessa logica del server) con test, `main.jsx` senza seme. Codex ha aggiunto l'elenco delle opzioni sotto le domande a scelta multipla (prima si vedevano solo nel PDF): tenuto.
- **Verifiche di Claude:** frontend 45 test su 5 file (gli altri sono passati al server), lint 0 errori, build ok. Nessun generatore né validatore nel bundle (`grep` in `dist/`); blocco JS principale da 1,13 MB a 839 kB. Nel browser da ospite: la risposta di `POST /api/worksheets` non contiene `answer`, `solution`, `hints`, `metadata` né `correct`; verifica con una risposta giusta e una sbagliata corretta; sfida del Centro Ripasso con i messaggi "Sbagliato. Riprova…" (senza risposta) e "Corretto! ✓"; console senza errori. Da studente collegato provato solo con i test del server (proprietà della scheda, stessa protezione dei campi).

## Decisioni prese
- Sicurezza prima del funzionamento offline (scelta dell'utente, 2026-12-17): senza connessione l'app non genera esercizi.
- Lavoro fatto da Claude: cambia dove vive la logica principale dell'app. Il collegamento del frontend (passo 3) va a Codex con una specifica precisa delle rotte.
- Schede in corso nel database, non nella memoria del server (scelta dell'utente, 2026-12-18): sopravvivono ai riavvii e funzionano con qualunque hosting ([ADR 0018](../ADR/0018-schede-nel-database-e-generatori-nel-server.md)).
- Generatori e validatore spostati in `server/` (scelta dell'utente, 2026-12-18): il frontend non può più includerli per sbaglio e il server si pubblica da solo ([ADR 0018](../ADR/0018-schede-nel-database-e-generatori-nel-server.md)).

## Problemi aperti
Sistemati il 2026-12-18, su richiesta dell'utente, prima della Tappa 19:
- ~~`src/types/index.d.ts` con `answer`, `solution`, `hints`, `correct`~~: ora `Exercise` è il formato pubblico; il formato completo è `ServerExercise`, documentato come "solo nel server".
- ~~Nel PDF manca la risposta dello studente nelle scelte multiple~~: la riga "Risposta:" c'è sempre, anche dopo le opzioni (provato generando un PDF di prova).
- ~~Controlli illimitati di una scheda~~: tetto di 20 controlli per scheda e 5 per sfida, contati nel database ([ADR 0019](../ADR/0019-tetto-di-controlli-per-scheda.md)). 3 test nuovi, anche con richieste in contemporanea.
- ~~`trust proxy`~~: impostazione `TRUST_PROXY` nel `server/.env` ([ADR 0019](../ADR/0019-tetto-di-controlli-per-scheda.md)).

Resta aperto: il limite di richieste per IP è in memoria e vale per una sola istanza del server: da rivedere quando si sceglie l'hosting.
