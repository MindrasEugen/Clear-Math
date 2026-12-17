# 0015 — Seme dell'archivio da AI esterne, verificato da Claude prima del salvataggio

**Stato:** accettata
**Data:** 2026-12-17
**Commit:** —

## Contesto
L'[ADR 0014](0014-archivio-ibrido-degli-esercizi.md) prevede un popolamento iniziale dell'archivio bilanciato per copertura didattica, senza dire da dove arrivano gli esercizi. Le misure del 2026-12-17 mostrano che i generatori dei Gradi 6-13 hanno pochi modelli di domanda: un seme ricavato solo dai generatori ne erediterebbe la povertà. Tappa: [PLAN/32-tappa-22-esercizi-esterni.md](../PLAN/32-tappa-22-esercizi-esterni.md).

## Decisione
Decisione dell'utente (2026-12-17):
- Gli esercizi del seme sono **generati da AI esterne** e consegnati a Claude a lotti, in un formato concordato.
- Claude li **verifica tutti**: controlli automatici (formato, accenti, validatore delle risposte, doppioni) e verifica matematica di ogni esercizio.
- Si salvano **solo dopo un okay completo** sul lotto. Fino all'esistenza della tabella, i lotti approvati restano come file nel repository.
- Gli esercizi esterni entrano con origine "esterna" e un id stabile assegnato all'importazione; i doppioni si riconoscono con il testo normalizzato ([ADR 0013](0013-identita-degli-esercizi-a-tre-livelli.md)).

## Conseguenze
- L'archivio può contenere forme di domanda che i generatori non producono: più varietà proprio dove i generatori sono poveri.
- Gli esercizi esterni non si rigenerano da un seme: se uno è sbagliato si ritira e si corregge a mano.
- La verifica di ogni esercizio richiede tempo; il progetto non ha scadenze, quindi la qualità ha la precedenza.
- Rischio di testi copiati da libri: la regola va nel prompt, ma la verifica non può escluderlo del tutto.
