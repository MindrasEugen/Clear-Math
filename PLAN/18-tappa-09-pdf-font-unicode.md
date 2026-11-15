# Tappa 09 — PDF con simboli matematici veri

Ultima modifica: 2026-11-15

## Obiettivo
Oggi `sanitizeForPdf` trasforma in testo i simboli che il font standard di jsPDF non supporta (√, π, ≤, ∞, Δ, ∫…). Nei Gradi 9-13 questi simboli sono frequenti: con un font Unicode incorporato il PDF sarebbe più leggibile.

## Attività
- [ ] Scegliere un font con licenza libera che copra i simboli matematici
- [ ] Incorporarlo in jsPDF (caricato a parte, vedi [Tappa 07](16-tappa-07-code-splitting.md))
- [ ] Togliere le trascrizioni testuali non più necessarie

## Come verificare
- Scaricare un PDF del Grado 12 o 13 e controllare che i simboli siano disegnati correttamente.

## Esito
Da fare.

## Decisioni prese
Nessuna ancora.

## Problemi aperti
- Il font aumenta il peso del download: va caricato solo quando si esporta.
