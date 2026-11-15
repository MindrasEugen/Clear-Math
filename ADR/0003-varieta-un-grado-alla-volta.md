# 0003 — Varietà degli enunciati un grado alla volta

**Stato:** accettata
**Data:** 2026-09-02
**Commit:** `825ed77`

## Contesto
L'utente ha segnalato che esercizi dello stesso argomento avevano lo stesso testo con solo i numeri cambiati. Il lavoro tocca circa 250 funzioni generatrici in 13 gradi; le prime deleghe hanno prodotto bug matematici non rilevati dai test.

## Decisione
- Ogni generatore sceglie a caso tra almeno 2 varianti per livello di difficoltà, con il pattern già presente nel progetto: `const variant = randomChoice([...])` seguito da uno `switch`.
- Si lavora **un grado alla volta**, dal Grado 1 in su; un grado passa solo dopo `test`, `lint`, `build` e una verifica indipendente che genera migliaia di esercizi e controlla le risposte.
- Nelle deleghe si passa una specifica a codice letterale, non una descrizione.

Tappe collegate: [PLAN/12-tappa-03-varieta-gradi-1-4.md](../PLAN/12-tappa-03-varieta-gradi-1-4.md), [PLAN/13-tappa-04-varieta-gradi-5-13.md](../PLAN/13-tappa-04-varieta-gradi-5-13.md).

## Conseguenze
- Errori trovati presto e circoscritti a un solo grado.
- Lavoro lungo: 9 gradi ancora da fare al 2026-11-15.
- I file crescono (ogni livello ha più rami): leggibilità da tenere d'occhio.
