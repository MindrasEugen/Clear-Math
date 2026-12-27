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

**19.2 — Grado 5 (pilota)**
- [ ] `templateKey` in ogni variante (nome stabile della variante scelta da `randomChoice` + `switch`, es. `grado5.numeri.potenze.quadrato`), unico in tutto il progetto
- [ ] `templateVersion` per variante: si alza quando cambia la matematica della variante, non per un ritocco del testo
- [ ] `family` (famiglia di ragionamento) per variante: prima classificazione di Claude, poi rivista dall'utente; elenco delle famiglie in un solo file
- [ ] `params` canonici per variante (i numeri e le scelte che definiscono l'istanza; per le scelte multiple l'insieme delle opzioni, non il loro ordine)
- [ ] Test: nessun `templateKey` ripetuto, ogni `family` nell'elenco, impronte stabili

**19.3 e successive — gli altri gradi**, a lotti, insieme alla ripresa della [Tappa 04](13-tappa-04-varieta-gradi-5-13.md)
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

## Decisioni prese
- Tre identificatori distinti (decisione dell'utente, 2026-12-17): `templateKey` (modello didattico), `instanceFingerprint` (istanza matematica, da parametri canonici), `contentHash` (versione del testo). Una correzione grammaticale non cambia l'identità ([ADR 0013](../ADR/0013-identita-degli-esercizi-a-tre-livelli.md)).
- Duplicato = stessa istanza matematica normalizzata; nessuna equivalenza algebrica (es. `12 + 8` e `8 + 12` restano diversi) nella prima versione.
- Famiglie: prima bozza di Claude, revisione dell'utente.
- L'impronta non diventa l'id dell'esercizio (2026-12-27): nella scheda l'id resta un UUID casuale, perché due esercizi uguali nella stessa scheda devono avere risposte separate; l'identità sta in `metadata`, solo nel server ([ADR 0022](../ADR/0022-impronta-separata-dall-id-della-scheda.md)).
- La frase della soluzione diventa sempre "La risposta corretta è" (in 29 copie era senza accento): non si vede nella scheda, cambia solo il testo salvato.

## Problemi aperti
- Dichiarare i `params` di ogni variante è il lavoro più lungo (centinaia di varianti): si fa a lotti per grado.
- Le opzioni delle scelte multiple sono mescolate: nei `params` va l'insieme delle opzioni, non il loro ordine.
- Il vecchio id dei generatori (`exercise_<argomento>_<n>_<ora>`) non serve più (il server lo sostituisce con un UUID): da togliere in una pulizia futura.
- La fotografia non confronta `metadata`: i nomi dei generatori dei Gradi 1-2 sono stati controllati a parte, sul diff.
