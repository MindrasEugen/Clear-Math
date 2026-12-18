# 0017 — Elenchi di soluzioni accettati in qualunque ordine, sequenze sempre ordinate

**Stato:** accettata
**Data:** 2026-12-18
**Commit:** `71f2f90`

## Contesto
La rilettura tecnica esterna ([audit](../audit/2026-12-17-rilettura-tecnica-esterna-audit.md), punto 3) ha trovato che nelle equazioni biquadratiche del Grado 10 "x = ±5, x = ±1" veniva rifiutata se l'atteso era "x = ±1, x = ±5". Il validatore confrontava il testo così com'è. Una regola "ordine libero per ogni elenco" però romperebbe le sequenze dei gradi bassi, dove l'ordine è proprio la cosa da imparare ("8, 9, 10" non è "10, 9, 8"). Tappa: [PLAN/33-tappa-23-correzioni-didattiche.md](../PLAN/33-tappa-23-correzioni-didattiche.md).

## Decisione
- In `src/utils/answerValidator.js` l'ordine è libero **solo** quando l'atteso è un elenco di almeno due soluzioni e ogni parte ha la forma "lettera = valore" (`x = ±1`, `y=-2`): le parti si confrontano come insieme con ripetizioni (stesse parti, stesso numero).
- In tutti gli altri casi il confronto resta quello di prima, quindi le sequenze restano ordinate.
- I generatori scrivono comunque le soluzioni in ordine crescente (Grado 10), così la soluzione mostrata è sempre la stessa.

## Conseguenze
- Le soluzioni giuste in un altro ordine sono accettate; una soluzione mancante o ripetuta resta sbagliata.
- Negativa: forme diverse dalla regola, per esempio "x1+x2=5, x1*x2=6" (Vieta) o "x = -1 o x = 5", restano legate all'ordine e alla forma attesa. La regola generale per famiglia di risposta è rimandata alla [Tappa 19](../PLAN/29-tappa-19-identita-esercizi.md).
