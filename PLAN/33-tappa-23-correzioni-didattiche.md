# Tappa 23 — Correzioni didattiche urgenti

Ultima modifica: 2026-12-17

## Obiettivo
Correggere gli esercizi sbagliati che gli studenti vedono già oggi, trovati nella rilettura tecnica esterna e verificati da Claude ([audit](../audit/2026-12-17-rilettura-tecnica-esterna-audit.md), punti 1-4), e impedire con test globali che si ripresentino. Nessuna funzione nuova.

## Attività
- [ ] Grado 1: domande con dati sufficienti e una sola risposta: conteggio (media, "Completa: 8, ___" con lunghezza della sequenza dichiarata), orientamento (bassa, posizione descritta nel testo), forme (media e alta, una sola figura possibile), classificazione (bassa, colori scritti nel testo)
- [ ] Grado 2, figure piane (alta): indovinello "4 lati e 4 angoli" con un dato che identifica una sola figura
- [ ] Grado 9, scomposizione (bassa): raccogliere il massimo comun divisore ("18x(x + 1)", non "3x(6x + 6)")
- [ ] Grado 10, equazioni biquadratiche: soluzioni in ordine crescente nella risposta attesa e risposta accettata in qualunque ordine
- [ ] Grado 2, tabelline (`generateTabellineExercises`): distrattori distinti e diversi dalla risposta giusta
- [ ] Test globale su tutti i generatori (seme fisso): opzioni uniche e una sola giusta nelle scelte multiple; stessa domanda con stesse opzioni → stessa risposta attesa; nella scomposizione la parte tra parentesi non ha altri fattori comuni

## Come verificare
- Lo script di verifica del 2026-12-17 (`verifica-report.mjs` nella cartella temporanea di Claude, da portare nei test) dà 0 combinazioni ambigue e 0 opzioni doppie.
- "18x(x + 1)" e "x = ±5, x = ±1" accettate.
- `pnpm test`, `pnpm lint`, `pnpm build` verdi.

## Esito
Da fare.

## Decisioni prese
- Tappa nuova solo per gli errori che gli studenti vedono oggi; le altre criticità della rilettura sono distribuite nelle tappe esistenti (2026-12-17, con il via dell'utente).

## Problemi aperti
Nessuno.
