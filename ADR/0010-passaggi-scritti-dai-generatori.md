# 0010 — Passaggi delle soluzioni scritti dai generatori

**Stato:** accettata (2026-12-17)
**Data:** 2026-12-17
**Commit:** —

## Contesto
Le schede per l'insegnante devono avere la soluzione con i passaggi. Oggi ogni esercizio ha solo la risposta e un suggerimento. I passaggi potevano essere scritti dai generatori o dall'AI. Tappa: [PLAN/27-tappa-17-area-insegnante.md](../PLAN/27-tappa-17-area-insegnante.md).

## Decisione
Ogni generatore produce anche `steps`, l'elenco dei passaggi, calcolato con gli stessi numeri dell'esercizio. Si parte da un grado pilota (Grado 5), poi grado per grado insieme alle varianti (Tappa 04).

## Conseguenze
- Passaggi sempre coerenti con il risultato e nessun costo per chiamata.
- Lavoro lungo: circa 240 generatori. Fino a quando un grado non è fatto, l'insegnante vede solo la soluzione.
- L'AI assistente dell'insegnante resta utile per spiegazioni aggiuntive, non come fonte dei passaggi.
