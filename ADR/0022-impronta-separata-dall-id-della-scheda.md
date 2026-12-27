# 0022 — L'impronta dell'esercizio resta separata dall'id nella scheda, e solo nel server

**Stato:** accettata (precisa un punto di [ADR 0013](0013-identita-degli-esercizi-a-tre-livelli.md))
**Data:** 2026-12-27
**Commit:** —

## Contesto
L'[ADR 0013](0013-identita-degli-esercizi-a-tre-livelli.md) prevedeva che l'id dell'esercizio fosse ricavato dalla sua impronta (`instanceFingerprint`). Nel frattempo la Tappa 11.1 ([ADR 0018](0018-schede-nel-database-e-generatori-nel-server.md)) ha spostato i generatori nel server, e `worksheetService.js` sostituisce già l'id dei generatori con un UUID casuale per ogni esercizio della scheda. Quell'id fa da chiave per le risposte dello studente (`answers[exercise.id]`) e da `key` nella lista React. Le varianti con pochi numeri possibili (per esempio "conta fino a N" con N da 5 a 10) possono uscire due volte nella stessa scheda: con un id uguale all'impronta, le due copie avrebbero la stessa risposta e la stessa chiave. Tappa: [PLAN/29-tappa-19-identita-esercizi.md](../PLAN/29-tappa-19-identita-esercizi.md).

## Decisione
- L'id dell'esercizio nella scheda resta un UUID casuale, uno per ogni esercizio della scheda.
- L'identità (`templateKey`, `templateVersion`, `family`, `params`, `instanceFingerprint`, `contentHash`) sta in `metadata`, che resta nel database e non arriva al browser (`publicExercise.js` copia solo i campi ammessi).
- Archivio ([Tappa 18](../PLAN/28-tappa-18-archivio-esercizi.md)) e storico ([Tappa 21](../PLAN/31-tappa-21-storico-e-selezione.md)) useranno `instanceFingerprint`, non l'id.

## Conseguenze
- Due esercizi uguali nella stessa scheda restano separati: risposte e risultati non si mescolano.
- I `params` contengono i numeri da cui si calcola la risposta: tenerli nel server evita che il browser li riceva in chiaro.
- `recordedExerciseIds` nel frontend conta ancora gli UUID della scheda, quindi non riconosce un esercizio già visto in un'altra scheda. Lo storico vero arriva con la Tappa 21, nel server.
- Il vecchio id dei generatori (`exercise_<argomento>_<n>_<ora>`) resta, ma non ha più nessun uso: si può togliere in una pulizia futura.
