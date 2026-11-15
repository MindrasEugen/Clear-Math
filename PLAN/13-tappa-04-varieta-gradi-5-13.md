# Tappa 04 — Varietà degli enunciati, Gradi 5-13

Ultima modifica: 2026-11-15

## Obiettivo
Stesso lavoro della [Tappa 03](12-tappa-03-varieta-gradi-1-4.md) sui gradi rimanenti. Oggi nessun generatore dei Gradi 5-13 usa varianti.

## Attività
Un grado per giro, con verifica prima del successivo (tra parentesi il numero di funzioni generatrici):
- [ ] Grado 5 (24)
- [ ] Grado 6 (22)
- [ ] Grado 7 (18)
- [ ] Grado 8 (20)
- [ ] Grado 9 (21)
- [ ] Grado 10 (16)
- [ ] Grado 11 (16)
- [ ] Grado 12 (18)
- [ ] Grado 13 (12)

Per ogni grado: almeno 2 varianti per livello di difficoltà, con gli accenti corretti nei testi (vedi [Tappa 05](14-tappa-05-accenti-testi.md)).

## Come verificare
- `pnpm test`, `pnpm lint` (0 errori), `pnpm build`.
- Script indipendente che genera molti esercizi per ogni generatore e livello e controlla le risposte (non solo i test scritti da chi ha fatto le modifiche).
- `grep -c "const variant = randomChoice" src/utils/exerciseGenerators/gradeN/*.js` → maggiore di 0 su ogni file del grado.

## Esito
Da fare.

## Decisioni prese
- Candidato per la delega: Codex (lavoro di media dimensione su un pattern già presente), un solo `codex exec` alla volta, prompt scritto su file in UTF-8 senza BOM.

## Problemi aperti
Nessuno.
