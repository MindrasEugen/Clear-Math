# Tappa 15 — Riordino dei generatori

Ultima modifica: 2026-12-17

## Obiettivo
Togliere le 28 copie di `makeExercise` (una per file di generatori) e dare ai generatori una cartella propria. Si fa dopo la [Tappa 04](13-tappa-04-varieta-gradi-5-13.md), per non intralciare le varianti.

## Attività
- [ ] `makeExercise` unico e condiviso, con le differenze tra le copie di oggi rese parametri
- [ ] `src/utils/exerciseGenerators/` → `src/generators/`, import aggiornati
- [ ] Via la cartella vuota `src/hooks/` e `src/types/index.d.ts` (non usato)

## Come verificare
- Fotografia degli esercizi con seed fisso prima e dopo: identica.
- `pnpm test`, `pnpm lint`, `pnpm build` verdi.

## Esito
Da fare.

## Decisioni prese
- Cambio meccanico, delegabile a Codex.

## Problemi aperti
Nessuno.
