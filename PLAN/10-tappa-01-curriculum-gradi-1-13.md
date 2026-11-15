# Tappa 01 — Curriculum e generatori, Gradi 1-13

Ultima modifica: 2026-11-15

## Obiettivo
Avere per ogni grado (1-13) il curriculum e i generatori di esercizi di tutti e 4 i nuclei, con navigazione, Area di Lavoro, Centro di Ripasso ed esportazione PDF.

## Attività
- [x] AppContext multi-grado e generatore unificato `generateExercises(grade, topicId, difficulty, count)`
- [x] Gradi 1-5 (Primaria), 6-8 (Secondaria di I grado), 9-13 (Secondaria di II grado; il Grado 13 ha solo Relazioni e funzioni, cioè Analisi)
- [x] Verifica delle risposte con feedback visivo, progressi in `localStorage`
- [x] Esportazione PDF (jsPDF)
- [x] Vitest ed ESLint configurati

## Come verificare
- `pnpm test` → tutti verdi (il test `exerciseGenerators/__tests__/index.test.js` genera esercizi per ogni argomento di ogni grado).
- `pnpm dev` → scegliere un grado e alcuni argomenti, generare la scheda, verificare le risposte, scaricare il PDF.

## Esito
Completata tra agosto e il 2026-09-02. Dettaglio di ogni passo e dei bug corretti in [CHANGELOG.md](../CHANGELOG.md).

## Decisioni prese
- Un generatore per nucleo e per grado, nello stesso schema di cartelle del curriculum (`gradeN/<nucleo>.js`).
- Generatore di numeri casuali con seed per sessione in `src/utils/random.js`.

## Problemi aperti
Nessuno.
