# Tappa 18 — Archivio degli esercizi senza duplicati

Ultima modifica: 2026-12-17

## Obiettivo
Non perdere gli esercizi generati: un archivio persistente e incrementale degli esercizi con le loro soluzioni, senza duplicati, da cui comporre le schede. Lo scopo è la varietà dei quesiti, non la quantità né il risparmio di calcolo (generare costa quasi nulla: circa 1,1 milioni di esercizi in 4 secondi). Strategia **ibrida** decisa dall'utente il 2026-12-17: i generatori restano la fonte e funzionano anche senza archivio. Vedi [ADR 0014](../ADR/0014-archivio-ibrido-degli-esercizi.md).

Prerequisiti: [Tappa 19](29-tappa-19-identita-esercizi.md) (identità stabile), [Tappa 20](30-tappa-20-copertura-didattica.md) (misure), [Tappa 11.1](25-tappa-11-1-esercizi-dal-server.md) (esercizi generati dal server).

## Attività
- [ ] Tabella `AAA1_clearmath_Exercise`: grado, nucleo, argomento, difficoltà, tipo, `templateKey`, `templateVersion`, `family`, domanda, opzioni, risposta, passaggi ([ADR 0010](../ADR/0010-passaggi-scritti-dai-generatori.md)), `params`, `instanceFingerprint` (indice unico), `contentHash`, stato (attivo / ritirato / da rivedere), origine (uso / popolamento / manuale), data
- [ ] Inserimenti ripetibili e sicuri in parallelo: indice unico + `ON CONFLICT DO NOTHING` (Prisma `createMany` con `skipDuplicates`)
- [ ] Stessa istanza con testo corretto (`contentHash` diverso): si aggiorna il contenuto, l'identità resta
- [ ] Esercizio errato o variante cambiata (`templateVersion` nuova): le righe vecchie diventano "ritirate", mai cancellate (lo storico le cita)
- [ ] Crescita con l'uso: gli esercizi serviti agli studenti entrano nell'archivio
- [ ] Popolamento iniziale con gli esercizi delle AI esterne verificati nella [Tappa 22](32-tappa-22-esercizi-esterni.md) ([ADR 0015](../ADR/0015-seme-dell-archivio-da-ai-esterne-verificato.md)), **bilanciato per copertura didattica**, un grado alla volta e solo dopo il suo consolidamento: rappresentanza di ogni famiglia, modello e difficoltà (quota per modello da decidere), a lotti che si possono riprendere dopo un'interruzione, con limite di tentativi per non girare a vuoto
- [ ] Solo il server scrive e legge l'archivio; RLS attiva senza policy; soluzioni mai inviate agli studenti ([ADR 0009](../ADR/0009-esercizi-generati-e-controllati-dal-server.md))
- [ ] Prima di implementare, regole scritte ([audit](../audit/2026-12-17-rilettura-tecnica-esterna-audit.md), punto 10): id della singola presentazione all'utente distinto dall'identità dell'esercizio; come convivono due versioni matematiche dello stesso modello con l'indice unico; schede in corso separate da archivio e storico; database spento (i generatori lavorano) distinto da server spento (dopo la Tappa 11.1 non lavora niente)
- [ ] Controllo che suggerimenti, opzioni e metadati pubblici non contengano la soluzione

## Come verificare
- Inserire due volte lo stesso esercizio (anche in parallelo) → una sola riga.
- Correggere un accento in una variante → stessa riga, `contentHash` nuovo.
- Alzare `templateVersion` → righe vecchie "ritirate", storico intatto.
- Popolamento interrotto e ripreso → nessun doppione, stesso risultato finale.
- Database spento → le schede si generano lo stesso.
- PDF e verifica delle risposte invariati.

## Esito
Da fare.

## Decisioni prese (2026-12-17, dall'utente, [ADR 0014](../ADR/0014-archivio-ibrido-degli-esercizi.md))
- Strategia ibrida con archivio incrementale.
- Duplicato = stessa istanza matematica normalizzata, senza equivalenze algebriche per ora.
- Popolamento bilanciato per copertura didattica, non limitato alle combinazioni povere: se una combinazione è povera, la priorità è arricchire il generatore.
- Esercizi ritirati conservati.
- Database: progetto Supabase dedicato, se sostenibile (da verificare).

## Problemi aperti
- **Progetto Supabase dedicato**: l'archivio e lo storico sono legati agli utenti, quindi il progetto dedicato vale per tutto Clear-Math, non solo per l'archivio. Da verificare: quanti progetti gratuiti restano disponibili sull'account. Se si sceglie il progetto dedicato, cambiano anche i passi in sospeso della [Tappa 11](20-tappa-11-backend.md) ([audit](../audit/2026-12-17-supabase-collegamento-audit.md)).
- Quota di esercizi per modello nel popolamento iniziale: da decidere guardando le misure della Tappa 20.
