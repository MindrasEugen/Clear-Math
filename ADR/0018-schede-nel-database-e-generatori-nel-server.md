# 0018 — Schede in corso nel database, generatori e validatore nel server

**Stato:** accettata
**Data:** 2026-12-18
**Commit:** `774adaa`

## Contesto
L'[ADR 0009](0009-esercizi-generati-e-controllati-dal-server.md) ha deciso che il browser non riceve mai le risposte: gli esercizi nascono nel server e il server controlla le risposte. Restavano aperte due scelte, decise dall'utente all'inizio della Tappa 11.1: dove tenere le schede in corso (con le risposte) finché lo studente non le controlla, e dove mettere il codice dei generatori, che il frontend non usa più. Tappa: [PLAN/25-tappa-11-1-esercizi-dal-server.md](../PLAN/25-tappa-11-1-esercizi-dal-server.md).

## Decisione
- **Schede nel database:** tabella `AAA1_clearmath_Worksheet` (schema `aaa1`, RLS attiva) con id casuale (UUID), `userId` facoltativo (vuoto per gli ospiti), tipo (`worksheet` o `challenge`), esercizi completi in JSON e scadenza a 7 giorni. Le schede scadute si cancellano a ogni nuova creazione. Una scheda di un utente la controlla solo lui; quella di un ospite chi ne conosce l'id.
- **Generatori, validatore e generatore casuale spostati in `server/src/exercises/`** con i loro test (`git mv`, storia conservata). Il server ha una sua costante `DIFFICULTY` e l'elenco degli argomenti validi per grado (`server/src/data/topics.js`). Un test lo confronta con il curriculum del frontend, che resta in `src/data/curriculum` per l'interfaccia: è l'unico punto in cui il server legge un file del frontend, e solo nei test.
- **Formato pubblico per elenco di campi ammessi** (`publicExercise.js`): `id`, `topicId`, `type`, `question`, `difficulty`, `points`, `estimatedTime` e opzioni solo con `label`. Gli id degli esercizi sono nuovi UUID.
- **HTML delle domande ricostruito**, non filtrato (`sanitizeHtml.js`): tutto è testo tranne pochi tag che il codice riscrive da zero (b, strong, i, em, br, pre, sup, sub, immagini SVG/PNG incorporate). La stessa logica è applicata anche dal frontend alla visualizzazione.
- **Rotte aperte agli ospiti con un limite di richieste per IP**, tenuto in memoria (30 creazioni e 120 controlli al minuto, configurabili).

## Conseguenze
- Le schede sopravvivono ai riavvii del server e funzionano con qualunque hosting, anche con più istanze.
- Il frontend non può più includere i generatori per sbaglio, e il server si pubblica da solo.
- Negativa: una tabella in più da tenere pulita; ogni scheda generata è una scrittura nel database, anche per gli ospiti.
- Negativa: il limite di richieste in memoria vale per un solo processo e si azzera ai riavvii; dietro un proxy serve `trust proxy`. Da rivedere con l'hosting.
- Negativa: chi conosce l'id di una scheda da ospite può controllarne le risposte quante volte vuole, entro il limite di richieste: per le risposte numeriche è possibile provare tutti i numeri. Accettato per ora: lo studente imbroglierebbe solo sé stesso.
- Negativa: aggiungere un argomento al curriculum richiede di aggiungerlo anche in `server/src/data/topics.js` (il test lo ricorda).
