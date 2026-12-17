# 0014 — Archivio ibrido degli esercizi, storico minimo e monitoraggio della copertura

**Stato:** accettata
**Data:** 2026-12-17
**Commit:** —

## Contesto
Proposta dell'utente (2026-12-17): non perdere gli esercizi generati, costruire un archivio senza duplicati per proporre quesiti il più possibile diversi. Misure del 2026-12-17 (182 argomenti, 546 combinazioni argomento × difficoltà, 2.000 esercizi ciascuna): generare costa quasi nulla (circa 1,1 milioni di esercizi in 4 secondi); il 43% delle combinazioni ha prodotto al massimo 100 esercizi diversi, il 22% al massimo 20; 170 combinazioni (31%) hanno un solo modello di domanda. Il limite alla varietà sta nei generatori più che nella conservazione. Tappe: [PLAN/28-tappa-18-archivio-esercizi.md](../PLAN/28-tappa-18-archivio-esercizi.md), [PLAN/30-tappa-20-copertura-didattica.md](../PLAN/30-tappa-20-copertura-didattica.md), [PLAN/31-tappa-21-storico-e-selezione.md](../PLAN/31-tappa-21-storico-e-selezione.md).

## Decisione
Decisioni dell'utente del 2026-12-17:
- **Strategia ibrida**: i generatori restano la fonte e funzionano anche senza database; l'archivio (`AAA1_clearmath_Exercise`) cresce con gli esercizi serviti agli studenti e con un popolamento iniziale.
- **Popolamento bilanciato per copertura didattica** (ogni famiglia, modello e difficoltà rappresentati), un grado alla volta dopo il suo consolidamento. Non limitato alle combinazioni povere: per quelle la priorità è arricchire il generatore.
- Unicità garantita dal database (indice unico su `instanceFingerprint`, [ADR 0013](0013-identita-degli-esercizi-a-tre-livelli.md)); esercizi errati o superati **ritirati, mai cancellati**.
- **Storico individuale** separato dall'archivio (`AAA1_clearmath_ExerciseHistory`), con dati minimi (visto / svolto, tentativi, esito, date; niente tempo di risoluzione per ora), cancellato con l'account; per gli ospiti nel browser. Ripetizioni solo a scopo di ripasso.
- **Monitoraggio permanente della copertura**: famiglie, modelli, esercizi unici, distribuzione tra modelli, collisioni in generazione, quota di esercizi riproposti (aggregata).
- Selezione adattiva rimandata, con algoritmi deterministici e senza AI; le tabelle non devono bloccarla.
- Tappe 19 (identità) e 20 (monitoraggio) prerequisiti dell'archivio.
- Database: progetto Supabase dedicato, se sostenibile.

## Conseguenze
- Le schede restano generabili anche con il database spento; PDF e verifica delle risposte non cambiano. Precisazione (2026-12-17, rilettura esterna): dopo la Tappa 11.1 i generatori girano sul server, quindi funzionano senza archivio ma **non senza server**.
- Solo il server legge e scrive archivio e storico (RLS attiva senza policy); le soluzioni non arrivano mai agli studenti ([ADR 0009](0009-esercizi-generati-e-controllati-dal-server.md)).
- Due fonti da tenere coerenti (archivio e generatori): il versionamento delle varianti decide quali righe ritirare.
- Lo storico contiene dati di minori: va tenuto al minimo e cancellato con l'account.
- Il progetto Supabase dedicato vale per tutto Clear-Math, non solo per l'archivio (lo storico è legato agli utenti, e tabelle in due database diversi non si possono collegare): se si sceglie, cambiano i passi in sospeso della Tappa 11 ([audit](../audit/2026-12-17-supabase-collegamento-audit.md)). Da verificare quanti progetti gratuiti restano sull'account.
