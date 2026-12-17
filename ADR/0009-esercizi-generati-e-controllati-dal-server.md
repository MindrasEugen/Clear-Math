# 0009 — Esercizi generati e controllati dal server

**Stato:** accettata (2026-12-17)
**Data:** 2026-12-17
**Commit:** —

## Contesto
Oggi gli esercizi si generano nel browser, con la risposta dentro: l'interfaccia la mostra in un tooltip dopo un errore e nel Centro ripasso, e chiunque può trovarla con gli strumenti per sviluppatori. L'utente vuole che le soluzioni non vengano mai rivelate allo studente, e preferisce la sicurezza al funzionamento offline. Tappa: [PLAN/25-tappa-11-1-esercizi-dal-server.md](../PLAN/25-tappa-11-1-esercizi-dal-server.md).

## Decisione
- I generatori e il validatore girano nel backend. Il browser dello studente (o dell'ospite) riceve domanda, tipo, opzioni e suggerimenti, mai la risposta né i passaggi.
- Il controllo delle risposte è una chiamata al server, che risponde solo giusto/sbagliato.
- Solo l'insegnante riceve risposte e passaggi, da rotte protette dal ruolo ([ADR 0008](0008-ruoli-studente-insegnante.md)).

## Conseguenze
- Senza connessione l'app non genera esercizi.
- Il backend serve anche agli ospiti: rotte aperte con un limite di richieste.
- Il pacchetto del frontend perde i generatori (circa 20.000 righe): file JS molto più leggero, collegato alla Tappa 07.
- Le schede in corso vanno tenute sul server per il tempo della sessione.
