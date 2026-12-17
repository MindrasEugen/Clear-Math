# Tappa 19 — Identità stabile degli esercizi

Ultima modifica: 2026-12-17

## Obiettivo
Ogni esercizio deve sapere **chi è**: da quale modello nasce, quale istanza matematica rappresenta e quale versione del testo mostra. È il prerequisito dell'archivio ([Tappa 18](28-tappa-18-archivio-esercizi.md)) e dello storico individuale ([Tappa 21](31-tappa-21-storico-e-selezione.md)). Oggi l'id è `exercise_<argomento>_<n>_<Date.now()>`: cambia a ogni generazione, quindi anche `recordedExerciseIds` non riconosce mai un esercizio già visto. Vedi [ADR 0013](../ADR/0013-identita-degli-esercizi-a-tre-livelli.md).

## Attività
- [ ] `makeExercise` unico e condiviso (oggi 28 copie), con le differenze tra le copie rese parametri (spostato qui dalla [Tappa 15](24-tappa-15-riordino-generatori.md))
- [ ] `templateKey` in ogni esercizio: nome stabile della variante scelta da `randomChoice` + `switch` (es. `grado5.numeri.frazioni.confronto`), unico in tutto il progetto
- [ ] `templateVersion` per variante (non più `version: '1.0'` fisso): si alza quando cambia la matematica della variante, non per un ritocco del testo
- [ ] `family` (famiglia di ragionamento) per variante: prima classificazione proposta da Claude, poi rivista dall'utente; elenco delle famiglie in un solo file
- [ ] `params` canonici per variante (i numeri e le scelte che definiscono l'istanza) e `instanceFingerprint` = hash di `templateKey` + `params`. Prima il Grado 5 (pilota), poi gli altri gradi insieme alla ripresa della [Tappa 04](13-tappa-04-varieta-gradi-5-13.md)
- [ ] `contentHash` = hash del testo presentato così com'è (domanda, opzioni ordinate, risposta), HTML compreso: nessuna rimozione di tag
- [ ] Id dell'esercizio ricavato da `instanceFingerprint` (stabile); le varianti senza `params` restano con un id provvisorio e non entrano nell'archivio
- [ ] Via `Math.random` dai generatori dei Gradi 6 e 8 (seme unico per tutti)
- [ ] Regola per i generatori futuri (Tappa 04): ogni variante nuova nasce con `templateKey`, `family`, `templateVersion` e `params`
- [ ] Modalità di validazione per famiglia di risposta (numero, frazione, insieme di soluzioni, espressione, scelta multipla, unità di misura): gli insiemi si confrontano senza ordine; nessun sistema di algebra completo ([audit](../audit/2026-12-17-rilettura-tecnica-esterna-audit.md), punto 5)

## Come verificare
- Test: stesso `templateKey` + stessi `params` → stesso id e stessa `instanceFingerprint`; correggere un accento cambia solo `contentHash`.
- Test: nessun `templateKey` ripetuto tra varianti diverse; ogni variante ha una `family` dell'elenco.
- Fotografia degli esercizi con seme fisso prima e dopo il `makeExercise` unico: domande e risposte identiche.
- Nessun `Math.random` in `src/utils/exerciseGenerators/` (grep).
- `pnpm test`, `pnpm lint`, `pnpm build` verdi; PDF e validatore invariati.

## Esito
Da fare.

## Decisioni prese
- Tre identificatori distinti (decisione dell'utente, 2026-12-17): `templateKey` (modello didattico), `instanceFingerprint` (istanza matematica, da parametri canonici), `contentHash` (versione del testo). Una correzione grammaticale non cambia l'identità ([ADR 0013](../ADR/0013-identita-degli-esercizi-a-tre-livelli.md)).
- Duplicato = stessa istanza matematica normalizzata; nessuna equivalenza algebrica (es. `12 + 8` e `8 + 12` restano diversi) nella prima versione.
- Famiglie: prima bozza di Claude, revisione dell'utente.

## Problemi aperti
- Dichiarare i `params` di ogni variante è il lavoro più lungo (centinaia di varianti): si fa a lotti per grado.
- Le opzioni delle scelte multiple sono mescolate: nei `params` va l'insieme delle opzioni, non il loro ordine.
