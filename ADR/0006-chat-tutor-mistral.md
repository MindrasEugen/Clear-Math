# 0006 — Chat tutor con Mistral che non dà mai la risposta finale

**Stato:** accettata (2026-12-17)
**Data:** 2026-12-17
**Commit:** —

## Contesto
L'utente vuole una chat che faccia da tutor: deve accompagnare lo studente verso la soluzione e non dare mai il risultato. Gli utenti sono studenti dai 6 ai 18 anni. Il pagamento, previsto in passato per l'AI, è rimandato. Tappa: [PLAN/21-tappa-12-chat-tutor.md](../PLAN/21-tappa-12-chat-tutor.md).

## Decisione
- LangChain con `createAgent` e Mistral nel backend; modello da variabile d'ambiente.
- Solo utenti autenticati; nessun pagamento per ora.
- Due modalità con regole diverse: ripasso veloce e spiegazione della soluzione.
- "Mai la risposta finale" controllato due volte: nelle istruzioni del modello e con un controllo nel server sul testo prima che arrivi allo studente.
- Nessun dato personale inviato a Mistral.
- Tetto di utilizzo configurabile, con valori da decidere.

## Conseguenze
- Il backend diventa necessario ([ADR 0005](0005-backend-express-better-auth.md)).
- Costo delle chiamate a Mistral senza entrate finché il pagamento non è deciso: il tetto di utilizzo va fissato prima di aprire l'app a utenti veri.
- Il controllo sul risultato può dare falsi allarmi (per esempio un numero intermedio uguale al risultato): da tarare con prove reali.
