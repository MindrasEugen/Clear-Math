# Tappa 03 — Varietà degli enunciati, Gradi 1-4

Ultima modifica: 2026-11-15

## Obiettivo
Evitare che esercizi dello stesso argomento abbiano lo stesso testo con solo i numeri cambiati: ogni generatore sceglie a caso tra più varianti di domanda per livello di difficoltà.

## Attività
- [x] Grado 1 (tutti i nuclei)
- [x] Grado 2 (i 4 generatori che ne avevano ancora bisogno)
- [x] Grado 3
- [x] Grado 4

## Come verificare
- `pnpm test`, `pnpm build`, `pnpm lint` verdi.
- Generazione di migliaia di esercizi per grado e controllo della correttezza matematica delle risposte (fatto a ogni grado).

## Esito
Completata il 2026-09-02 (commit `825ed77`, `2465261`, `aadeda9`, `6e6942c`, `848697e`). Pattern usato: `const variant = randomChoice([...])` + `switch`.

## Decisioni prese
- Un grado alla volta, verificato prima di passare al successivo: vedi [ADR 0003](../ADR/0003-varieta-un-grado-alla-volta.md).
- Deleghe a Vibe solo con specifica a codice letterale; dal Grado 3 lavoro fatto direttamente per un problema di ambiente (`python3` che apre il Microsoft Store).

## Problemi aperti
- I testi aggiunti usano lettere senza accento ("Qual e", "unita"): ripresi nella [Tappa 05](14-tappa-05-accenti-testi.md).
