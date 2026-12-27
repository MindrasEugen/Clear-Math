# Tappa 19 — Identità stabile degli esercizi

Ultima modifica: 2026-12-27

## Obiettivo
Ogni esercizio deve sapere **chi è**: da quale modello nasce, quale istanza matematica rappresenta e quale versione del testo mostra. È il prerequisito dell'archivio ([Tappa 18](28-tappa-18-archivio-esercizi.md)) e dello storico individuale ([Tappa 21](31-tappa-21-storico-e-selezione.md)). Oggi l'id è `exercise_<argomento>_<n>_<Date.now()>`: cambia a ogni generazione, quindi anche `recordedExerciseIds` non riconosce mai un esercizio già visto. Vedi [ADR 0013](../ADR/0013-identita-degli-esercizi-a-tre-livelli.md).

## Attività
La tappa è divisa in parti (2026-12-27): la prima prepara gli strumenti, le altre dichiarano l'identità delle varianti un grado alla volta. I generatori stanno in `server/src/exercises/generators/` dalla [Tappa 11.1](25-tappa-11-1-esercizi-dal-server.md).

**19.1 — Strumenti comuni** (completata il 2026-12-27)
- [x] Via `Math.random` dai generatori dei Gradi 6 e 8 (seme unico per tutti): `shuffleArray` al posto di `sort(() => Math.random() - 0.5)` in 3 file
- [x] Script della fotografia `server/scripts/fotografia-esercizi.js`: 10.920 esercizi con un seme fisso, ripetibile
- [x] `server/src/exercises/makeExercise.js`: `createExerciseFactory` (le differenze tra le copie diventano parametri: tempo stimato, punti, tipo predefinito), `canonicalJson`, `instanceFingerprintOf`, `contentHashOf`; 18 test
- [x] Le 41 copie di `makeExercise` (Gradi 3-13) e i 33 esercizi scritti a mano dei Gradi 1-2 usano `createExerciseFactory`; tempo e punti si possono indicare anche nella singola chiamata (19 test)
- [x] Fotografia prima e dopo identica (salvo la frase della soluzione, ora sempre con "è")

**19.2 — Grado 5 (pilota)** (completata il 2026-12-27)
- [x] `templateKey` in ogni variante (nome stabile della variante scelta da `randomChoice` + `switch`, es. `grado5.numeri.potenze.quadrato`), unico in tutto il progetto: 108 varianti
- [x] `templateVersion` per variante: si alza quando cambia la matematica della variante, non per un ritocco del testo (per ora tutte 1, il valore predefinito)
- [x] `family` (famiglia di ragionamento) per variante: prima classificazione di Claude; elenco delle famiglie in `server/src/exercises/families.js` (11 famiglie)
- [x] Revisione delle famiglie da parte dell'utente: approvate così come sono (2026-12-27)
- [x] `params` canonici per variante (i numeri e le scelte che definiscono l'istanza; per le scelte multiple l'insieme delle opzioni, non il loro ordine)
- [x] Test: nessun `templateKey` ripetuto, ogni `family` nell'elenco, impronte stabili (`identita.test.js` e `node scripts/controlla-identita.js 5`)

**19.3 — Gradi 1-4** (in corso dal 2026-12-27)
- [x] Grado 1 (93 varianti): 4 giri di Codex buoni; 28 famiglie corrette da Claude (spaziale, logico, problemi a parole, verifiche di calcolo)
- [x] Grado 2 (120 varianti): 4 giri di Codex buoni; 10 problemi a parole spostati da Claude in `problema_contesto`
- [ ] Grado 3 (96 varianti)
- [ ] Grado 4 (96 varianti)
- [ ] Revisione di Claude dell'elenco `templateKey → family` proposto da Codex
- [ ] `identita.test.js` esteso ai Gradi 1-4

**19.4 e successive — Gradi 6-13**, insieme alla ripresa della [Tappa 04](13-tappa-04-varieta-gradi-5-13.md): prima una regola per i nomi delle varianti, che lì non hanno un `case` con nome
- [ ] Regola per i generatori futuri: ogni variante nuova nasce con `templateKey`, `family`, `templateVersion` e `params`
- [ ] Modalità di validazione per famiglia di risposta (numero, frazione, insieme di soluzioni, espressione, scelta multipla, unità di misura): gli insiemi si confrontano senza ordine; nessun sistema di algebra completo ([audit](../audit/2026-12-17-rilettura-tecnica-esterna-audit.md), punto 5)

## Come verificare
- Test: stesso `templateKey` + stessi `params` → stessa `instanceFingerprint`; correggere un accento cambia solo `contentHash` (`makeExercise.test.js`).
- Test: nessun `templateKey` ripetuto tra varianti diverse; ogni variante ha una `family` dell'elenco.
- Fotografia con seme fisso prima e dopo il `makeExercise` unico: `node scripts/fotografia-esercizi.js prima.json`, poi lo stesso dopo, e confronto dei due file.
- Nessun `Math.random` in `server/src/exercises/generators/` (grep).
- `pnpm test`, `pnpm lint`, `pnpm build` verdi; PDF e validatore invariati.

## Esito
**19.1 (2026-12-27):** fatta.
- `server/src/exercises/makeExercise.js` (nuovo, con `makeExercise.test.js`, 19 test): factory unica e calcolo di `instanceFingerprint` e `contentHash`. Per ora nessun generatore dichiara il suo `template`: `templateKey` e `instanceFingerprint` valgono `null`, `contentHash` c'è sempre.
- `server/scripts/fotografia-esercizi.js` (nuovo): 10.920 esercizi con seme fisso.
- Gradi 3-13: 41 file, giro di Codex buono al primo tentativo. Gradi 1-2: 8 file, fatti da Claude con uno script dopo due giri di Codex che si sono fermati senza modificare nulla (vedi `failures.md`).
- Gradi 6 e 8: `shuffleArray` al posto di `Math.random` (3 file).
- Verifiche: fotografia identica (5.880 differenze, tutte nella frase della soluzione dei Gradi 6-13, "e:" → "è:"); nessun `Math.random` nei generatori; server 390 test verdi, frontend 45 verdi, lint pulito, build ok.

**19.2 (2026-12-27):** fatta; famiglie e assegnazione approvate dall'utente.
- `server/src/exercises/families.js` (nuovo): 11 famiglie di ragionamento.
- `server/src/exercises/identityCheck.js` e `server/scripts/controlla-identita.js` (nuovi): controllano chiavi, famiglie e params generando 10.800 esercizi del Grado 5. Regola forte: stessa impronta → stessa risposta (se no manca un parametro); stessa domanda → stessa impronta (se no c'è un parametro che non si vede). Provato togliendo apposta un parametro: il controllo lo trova.
- `server/src/exercises/generators/__tests__/identita.test.js` (nuovo): lo stesso controllo dentro `pnpm test`.
- I 4 file del Grado 5: 108 varianti con `template`. Il primo generatore lo ha fatto Claude come esempio; gli altri 102 Codex, un file per giro, quattro giri tutti buoni al primo tentativo. Chiavi e famiglie scelte da Claude (tabella nel prompt), params da Codex, controllati da Claude a campione.
- Verifiche: controllo dell'identità senza problemi (108 varianti); fotografia identica; server 393 test verdi; lint pulito.

## Decisioni prese
- Tre identificatori distinti (decisione dell'utente, 2026-12-17): `templateKey` (modello didattico), `instanceFingerprint` (istanza matematica, da parametri canonici), `contentHash` (versione del testo). Una correzione grammaticale non cambia l'identità ([ADR 0013](../ADR/0013-identita-degli-esercizi-a-tre-livelli.md)).
- Duplicato = stessa istanza matematica normalizzata; nessuna equivalenza algebrica (es. `12 + 8` e `8 + 12` restano diversi) nella prima versione.
- Famiglie: prima bozza di Claude, revisione dell'utente.
- L'impronta non diventa l'id dell'esercizio (2026-12-27): nella scheda l'id resta un UUID casuale, perché due esercizi uguali nella stessa scheda devono avere risposte separate; l'identità sta in `metadata`, solo nel server ([ADR 0022](../ADR/0022-impronta-separata-dall-id-della-scheda.md)).
- Famiglia = tipo di ragionamento (calcolo diretto, dato mancante, conversione, ...), non argomento: l'argomento c'è già nel `topicId`. Così si può vedere se uno studente fa solo calcoli diretti e mai problemi inversi.
- `templateKey` = `grado<N>.<nucleo>.<generatore>.<variante>`, senza la difficoltà: nel Grado 5 ogni variante appartiene a un solo livello (lo controlla il test).
- Nomi delle varianti nei Gradi 1-4 (2026-12-27): il nome del `case`; se lo stesso nome compare in più livelli dello stesso generatore, con il livello davanti (`low_quali_sono`); per un livello senza `case` con nome, il nome del livello (`grado1.numeri.quantita.low`). Le scelte interne senza nome (`if/else`, `strategy`) vanno nei `params`.
- Due famiglie nuove, `ragionamento_spaziale` e `ragionamento_logico`, con l'okay dell'utente (2026-12-27): nel Grado 1 posizioni, orientamento e connettivi non avevano una famiglia adatta.
- Problemi a parole (anche con una sola operazione) in `problema_contesto`, come nel Grado 5: la famiglia guarda al lavoro di tradurre la situazione in un'operazione.
- Famiglie nei Gradi 1-4: le propone Codex scegliendo dall'elenco approvato, Claude rivede l'elenco completo (405 varianti: troppe per classificarle a mano una per una come nel Grado 5).
- `params` = i valori che lo studente vede, già calcolati (non le estrazioni casuali intermedie); fuori nomi di persone e parole di contesto; `{}` per le domande sempre uguali.
- La frase della soluzione diventa sempre "La risposta corretta è" (in 29 copie era senza accento): non si vede nella scheda, cambia solo il testo salvato.

## Problemi aperti
- Dichiarare i `params` di ogni variante è il lavoro più lungo (centinaia di varianti): si fa a lotti per grado. Grado 5 fatto; i Gradi 6-13 non usano `case` con nome (una sola forma per livello, a volte rami interni): serve una regola per i nomi delle loro varianti.
- Grado 2, `addizione_colonna.2_addendi_con_cambio`: il nome dice due addendi ma la domanda ne ha tre (segnalato da Codex). Il nome della chiave resta stabile; da correggere la variante o il nome del case in una pulizia.
- `percentuale_da_decimale` (Grado 5, dati) ha un parametro calcolato in virgola mobile (`percentuale / 100`): stabile, ma se un giorno si confrontano impronte tra versioni diverse del codice conviene usare l'intero.
- Le opzioni delle scelte multiple sono mescolate: nei `params` va l'insieme delle opzioni, non il loro ordine.
- Il vecchio id dei generatori (`exercise_<argomento>_<n>_<ora>`) non serve più (il server lo sostituisce con un UUID): da togliere in una pulizia futura.
- La fotografia non confronta `metadata`: i nomi dei generatori dei Gradi 1-2 sono stati controllati a parte, sul diff.
