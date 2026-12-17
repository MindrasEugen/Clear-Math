# Tappa 18 — Archivio degli esercizi (procedimento da definire)

Ultima modifica: 2026-12-17

## Obiettivo
Non perdere gli esercizi generati: salvarli, con la loro soluzione, in una tabella dedicata del database, **senza duplicati**. Nasce così un archivio da cui pescare gli esercizi per comporre le schede. Scopo finale (richiesta dell'utente del 2026-12-17): proporre quesiti il più possibile diversi tra loro. Si può anche generare in anticipo una grande quantità di esercizi e caricarli nel database come dati di partenza.

**Il procedimento è ancora da definire con l'utente**: questa tappa raccoglie l'idea e le domande aperte, senza scelte prese.

## Attività
- [ ] Con l'utente: definire il procedimento (domande qui sotto); poi scrivere l'ADR e completare queste attività
- [ ] Tabella `AAA1_clearmath_Exercise` nello schema `aaa1` (campi da decidere, per esempio: grado, argomento, difficoltà, tipo, domanda, opzioni, risposta, passaggi della soluzione ([ADR 0010](../ADR/0010-passaggi-scritti-dai-generatori.md)), data di inserimento)
- [ ] Unicità garantita dal database (indice unico), non solo dal codice
- [ ] Caricamento iniziale: script che fa girare i generatori molte volte e inserisce solo gli esercizi nuovi
- [ ] Composizione delle schede pescando dall'archivio (collegata alla [Tappa 11.1](25-tappa-11-1-esercizi-dal-server.md): le soluzioni restano solo sul server)

## Domande aperte (da decidere con l'utente)
- **Quando due esercizi sono "uguali"?** Stesso testo e stessi numeri; oppure stesso testo a meno degli spazi e della punteggiatura; oppure stessa struttura con numeri diversi (in quel caso l'archivio servirebbe a contare i modelli, non i singoli esercizi). Una proposta semplice: impronta (hash) del testo normalizzato della domanda + risposta, con indice unico.
- **Da dove arrivano gli esercizi?** Solo dal caricamento iniziale, o anche da quelli generati durante l'uso dell'app (ogni scheda nuova arricchisce l'archivio)?
- **Quanti?** Per ogni argomento e difficoltà alcuni argomenti hanno pochi esercizi possibili (es. tabelline), altri milioni: serve un tetto per argomento?
- **Come si pesca?** A caso; oppure evitando quelli che lo studente ha già visto (servirebbe ricordare per ogni utente gli esercizi fatti); oppure alternando i modelli di domanda.
- **Ospiti**: pescano anche loro dall'archivio?
- **Revisione**: gli esercizi dell'archivio si possono correggere o togliere a mano (es. un testo sbagliato scoperto dopo)? Se un generatore viene corretto, cosa succede agli esercizi già salvati con il difetto?
- **Spazio**: il piano gratuito di Supabase ha un limite di spazio (da controllare prima del caricamento iniziale).

## Come verificare
Da scrivere quando il procedimento sarà definito. Almeno: inserire due volte lo stesso esercizio → una sola riga; una scheda composta dall'archivio non contiene ripetizioni.

## Esito
Da fare.

## Decisioni prese
Nessuna per ora (il procedimento è da definire).

## Problemi aperti
- Procedimento da definire con l'utente.
