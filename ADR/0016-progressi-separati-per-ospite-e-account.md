# 0016 — Progressi separati per ospite e account, salvataggio sul server solo dopo il caricamento

**Stato:** accettata
**Data:** 2026-12-18
**Commit:** `d7f0cef`

## Contesto
La rilettura tecnica esterna ([audit](../audit/2026-12-17-rilettura-tecnica-esterna-audit.md), punto 7) ha trovato che i progressi non erano separati tra account. `AppContext.jsx` usava le stesse chiavi del browser per l'ospite e per tutti gli account: se l'utente B, senza progressi sul server, entrava dopo l'utente A sullo stesso browser, riceveva i progressi di A e li salvava come suoi. Inoltre il segnale "sto caricando dal server" (`hydratingRef`) non veniva mai letto: con il server lento, il salvataggio automatico poteva sovrascrivere i dati del server con quelli del browser. Clear-Math è pensato anche per computer condivisi (famiglia, scuola) e per bambini. Tappa: [PLAN/20-tappa-11-backend.md](../PLAN/20-tappa-11-backend.md). Precisa [ADR 0002](0002-progressi-locali-e-sync-cloud.md) e [ADR 0005](0005-backend-express-better-auth.md).

## Decisione
- **Un ambito per i progressi nel browser:** l'ospite usa le chiavi di sempre (così i progressi già salvati restano validi); ogni account ha una sua chiave `clearmath:user:<id>`, che è solo una copia per la visualizzazione e viene **cancellata al logout**. Codice in `src/utils/progressStorage.js`.
- **Si salva sul server solo dopo il caricamento:** `src/services/progressSync.js` ha gli stati `off` / `loading` / `asking` / `error` / `ready` e salva solo in `ready`. Una risposta arrivata per un utente precedente (logout o cambio di account durante il caricamento) si scarta. Dopo un errore di rete non si salva nulla e si riprova ogni 15 secondi; l'intestazione mostra "Progressi non salvati".
- **I progressi dell'ospite passano a un account solo con un "Sì" esplicito**, chiesto al primo accesso solo se l'account è vuoto sul server e l'ospite ha esercizi svolti o risposte scritte. Con il "Sì" i progressi vengono **spostati** (tolti all'ospite), così un altro account non se li vede proporre di nuovo. Nessuna unione automatica con un account che ha già dati.
- Il sincronizzatore è JavaScript semplice senza React, per poterlo provare con i test e i timer finti: nel progetto non ci sono strumenti per testare i componenti.

## Conseguenze
- Nessun progresso di un account passa a un altro, né sul server né nel browser dopo il logout.
- Il server non viene più sovrascritto da dati vecchi del browser.
- Negativa: dopo un errore di caricamento, i cambi fatti nel frattempo restano solo nel browser e vengono sostituiti dai dati del server quando torna raggiungibile.
- Negativa: un cambiamento fatto meno di 1,5 secondi prima di "Esci" non arriva al server.
- Negativa: aprire l'app da loggati mostra per un attimo i progressi dell'ospite, finché Better Auth non conferma la sessione (nessun salvataggio in quel momento).
- Quando gli esercizi verranno dal server ([Tappa 11.1](../PLAN/25-tappa-11-1-esercizi-dal-server.md)) e arriverà lo storico ([Tappa 21](../PLAN/31-tappa-21-storico-e-selezione.md)), le regole di questo ADR valgono anche per i nuovi dati.
