# 0013 — Identità degli esercizi a tre livelli: modello, istanza, contenuto

**Stato:** accettata; l'id nella scheda precisato da [ADR 0022](0022-impronta-separata-dall-id-della-scheda.md) (l'impronta non diventa l'id)
**Data:** 2026-12-17
**Commit:** —

## Contesto
Per l'archivio degli esercizi e per lo storico di ogni studente serve riconoscere un esercizio già visto. Oggi l'id è `exercise_<argomento>_<n>_<Date.now()>` e cambia a ogni generazione; la variante (forma della domanda) scelta dal generatore non viene registrata; `metadata.version` è sempre `'1.0'`. Un'impronta calcolata sul testo della domanda cambierebbe anche per una correzione grammaticale, e togliere l'HTML dal testo (`<sup>`) potrebbe cambiare il significato matematico. Osservazione dell'utente, 2026-12-17. Tappa: [PLAN/29-tappa-19-identita-esercizi.md](../PLAN/29-tappa-19-identita-esercizi.md).

## Decisione
Tre identificatori distinti in ogni esercizio:
- **`templateKey`**: il modello didattico (la variante del generatore), stabile e unico nel progetto, con **`templateVersion`** che si alza solo quando cambia la matematica della variante, e **`family`**, la famiglia di ragionamento (prima classificazione di Claude, rivista dall'utente).
- **`instanceFingerprint`**: l'istanza matematica, hash di `templateKey` + parametri canonici (`params`). È l'identità dell'esercizio e la base del suo id.
- **`contentHash`**: la versione del testo presentato (domanda, opzioni ordinate, risposta), HTML compreso così com'è.

Un duplicato è la stessa istanza matematica: nessuna equivalenza algebrica (`12 + 8` e `8 + 12` restano diversi) nella prima versione. `makeExercise` diventa unico (oggi 28 copie) per calcolare tutto in un solo punto. I Gradi 6 e 8 smettono di usare `Math.random`.

## Conseguenze
- Una correzione del testo non fa perdere l'identità né lo storico degli studenti; cambia solo `contentHash`.
- L'HTML non entra nell'identità, quindi non va "ripulito".
- Costo: ogni variante deve dichiarare i suoi `params`. Sono centinaia: si fa a lotti per grado (prima il Grado 5); finché una variante non li dichiara, i suoi esercizi non entrano nell'archivio.
- La famiglia di ragionamento richiede una classificazione didattica da rivedere a mano.
