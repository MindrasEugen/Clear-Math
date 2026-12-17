# Report — stato del progetto e sviluppo futuro

**Data:** 2026-12-17
**Autore:** Claude (parere richiesto dall'utente)

## Giudizio generale
Il progetto ha basi solide: un curriculum completo (13 gradi, 182 argomenti), generatori veloci e deterministici, un validatore delle risposte tollerante e ben testato, e da oggi un server con lo stesso stack del corso. Anche la documentazione (PLAN, ADR, audit) è sopra la media dei progetti personali. I rischi principali non sono tecnici ma di ordine: il piano cresce più in fretta del lavoro fatto, e il valore vero dell'app, la qualità e la varietà degli esercizi, era finito in fondo al piano. Da questo report nasce l'ordine in quattro fasi, approvato dall'utente lo stesso giorno ([02-tappe.md](../PLAN/02-tappe.md)). Il progetto non ha scadenze: la qualità viene prima della velocità.

## Riepilogo

| # | Riga / file | Criticità | Problema in breve |
|---|---|---|---|
| 1 | `PLAN/` | Media | Il piano cresce più veloce del lavoro: 23 tappe, 4 completate; 9 ADR su cose non ancora costruite |
| 2 | Generatori dei Gradi 6-13 | Alta | Il 31% delle combinazioni ha un solo modello di domanda; l'arricchimento (Tappa 04) era in fondo al piano |
| 3 | Frontend, `WorkspacePage.jsx` | Alta | Le soluzioni arrivano ancora al browser: il ruolo "studente senza soluzioni" non è ancora una protezione |
| 4 | Registrazione | Media | Il ruolo insegnante è dichiarato e non verificato |
| 5 | Server | Media | Funziona solo in locale: non ancora su Supabase né online |

## Stato al 2026-12-17

| Area | Stato |
|---|---|
| Programma ministeriale | Coperto per intero: 13 gradi, 182 argomenti, 4 nuclei |
| Varietà delle domande | Buona nei Gradi 1-5; nei Gradi 6-13 il 31% delle combinazioni ha un solo modello |
| Accenti nei testi | Sistemati nei Gradi 1-5; restano i Gradi 6-13 e alcune righe del curriculum |
| Verifica delle risposte | Tollerante (virgola, unità, "circa"): 0 errori su 16.110 esercizi |
| Server | Funzionante in locale (Docker): Better Auth, ruoli, conferma del genitore, progressi. Non ancora su Supabase né online ([audit dei passi in sospeso](2026-12-17-supabase-collegamento-audit.md)) |
| Interfaccia | Ancora Bootstrap; non mostra le soluzioni allo studente solo per scelta dell'interfaccia: il browser le riceve ancora |
| Qualità del codice | Test: frontend 295, server 22. Lint senza errori (7 avvisi). Bundle da 1,13 MB. 4 avvisi di sicurezza su react-router (si chiudono solo con la versione 7) |
| Piano | 4 tappe completate su 23; la 11 è quasi finita; 04, 05 e 06 a metà |

Misure della varietà (2.000 esercizi per ognuna delle 546 combinazioni argomento × difficoltà): il 22% delle combinazioni produce al massimo 20 esercizi diversi, il 43% al massimo 100; alcune solo 2. Generare costa quasi nulla: circa 1,1 milioni di esercizi in 4 secondi.

## 1. Il piano cresce più veloce del lavoro
**Riga / file:** `PLAN/`, `ADR/`
**Criticità:** Media
**Problema:** in un giorno il piano è passato da 15 a 23 tappe e gli ADR sono 15, di cui 9 su cose non ancora costruite. Le idee sono buone; il rischio è un progetto molto progettato e poco usabile.
**Suggerimento:** lavorare per fasi che si chiudono con qualcosa di usabile (vedi "Sviluppo futuro"); una nuova idea entra nel piano come tappa, ma non cambia l'ordine della fase in corso senza un motivo.

## 2. La qualità degli esercizi è il valore vero, e il lavoro grosso è ancora da fare
**Riga / file:** `src/utils/exerciseGenerators/grade6`-`grade13`
**Criticità:** Alta
**Problema:** i Gradi 6-13 sono poveri di modelli di domanda, ma la Tappa 04, quella che li arricchisce, era dietro server, chat, design e interfaccia. Un archivio sofisticato su generatori poveri conserva bene esercizi monotoni.
**Suggerimento:** prima misurare (Tappa 20), poi arricchire grado per grado (Tappa 04), poi popolare l'archivio. Gli esercizi scritti da AI esterne e verificati (Tappa 22, decisa dopo questo report) aiutano proprio dove i generatori sono poveri.

## 3. Le soluzioni sono ancora nel browser
**Riga / file:** `src/pages/WorkspacePage.jsx`, generatori nel bundle del frontend
**Criticità:** Alta
**Problema:** finché gli esercizi si generano nel browser, la risposta è nei dati della pagina: chi apre gli strumenti per sviluppatori la vede. Il ruolo studente, oggi, è una promessa dell'interfaccia.
**Suggerimento:** Tappa 11.1 subito dopo la chiusura della 11 (prima fase).

## 4. Ruolo insegnante dichiarato
**Riga / file:** registrazione ([ADR 0008](../ADR/0008-ruoli-studente-insegnante.md), [ADR 0012](../ADR/0012-regole-della-registrazione.md))
**Criticità:** Media
**Problema:** oggi, senza utenti reali, va bene. Con studenti veri, uno studente può registrarsi come insegnante e vedere le soluzioni.
**Suggerimento:** prima di aprire l'app a utenti reali, approvazione degli insegnanti o codice di invito.

## 5. Server solo in locale
**Riga / file:** `server/`
**Criticità:** Media
**Problema:** le tabelle non sono ancora su Supabase e l'hosting non è scelto; anche la scelta tra progetto Supabase condiviso e dedicato è aperta ([ADR 0014](../ADR/0014-archivio-ibrido-degli-esercizi.md)).
**Suggerimento:** decidere il progetto Supabase prima di collegarlo, così i passi dell'[audit](2026-12-17-supabase-collegamento-audit.md) si fanno una volta sola.

## Sviluppo futuro: quattro fasi
Ordine approvato dall'utente il 2026-12-17. Ogni fase si chiude con qualcosa di usabile.

1. **Fondamenta sicure** (11 → 11.1 → 19): server collegato al database, esercizi generati e controllati dal server, identità stabile degli esercizi. Risultato: lo studente non può più vedere le soluzioni, nemmeno aprendo gli strumenti del browser.
2. **Qualità degli esercizi** (20 → ripresa della 04/05 sui Gradi 6-13 → 18 → 22 → 21): prima lo strumento di misura, poi l'arricchimento dei generatori guidato dalle misure, un grado alla volta; l'archivio si popola con gli esercizi delle AI esterne verificati, grado per grado; infine storico e "mai visti". Risultato: varietà vera e misurabile.
3. **Esperienza** (16 → 13 → 14): Centro ripasso legato al grado, design proprio senza Bootstrap, selettore del grado in due passi. Il design arriva quando le funzioni sono stabili, così si disegna una volta sola.
4. **AI e insegnanti** (12 → 17): chat tutor e area insegnante con passaggi e banca degli esercizi presa dall'archivio. Per ultime, perché si appoggiano a tutto il resto: id stabili, passaggi, archivio.

Tappe 06-09 e 15: dentro le fasi, dove capitano.

## Autovalutazione della sessione del 2026-12-17
- **Bene:** Grado 5 e validatore verificati su migliaia di esercizi veri, non solo sui test; Tappa 11 provata nel browser; cancellazione su Supabase fatta solo dopo aver controllato ogni dipendenza; le misure hanno dato all'archivio una base di dati invece di opinioni.
- **Meno bene:** due tentativi sbagliati sulla migrazione della RLS prima della forma giusta; una prima proposta di impronta sul testo, debole, corretta dall'utente con gli identificatori a tre livelli; molta documentazione in una sola giornata (il punto 1 vale anche per Claude).
