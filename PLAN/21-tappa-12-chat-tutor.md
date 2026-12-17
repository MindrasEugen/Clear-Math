# Tappa 12 — Chat tutor con Mistral

Ultima modifica: 2026-12-17

## Obiettivo
Per lo studente, una chat che fa da tutor: accompagna verso la soluzione con domande e suggerimenti, e **non dà mai la risposta finale**. Per l'insegnante, un assistente (preparare schede, spiegare un procedimento, idee per la lezione) che può parlare delle soluzioni. Solo per utenti autenticati; il ruolo lo decide il server ([ADR 0008](../ADR/0008-ruoli-studente-insegnante.md)).

## Attività
- [ ] Backend: LangChain con `createAgent` e Mistral, modello scelto da variabile d'ambiente, chiave API solo nel `.env` del server
- [ ] Due modalità con regole diverse:
  - **Ripasso veloce**: risposte brevi, un passo alla volta, domande di verifica
  - **Spiegazione della soluzione**: lo studente ha sbagliato o è bloccato su un esercizio; il tutor ragiona con lui sul procedimento, sempre senza dire il risultato
- [ ] Contesto dell'esercizio passato al tutor (domanda, argomento, grado, risposta dello studente); la risposta attesa serve solo al controllo del punto successivo, non va nel prompt del modello
- [ ] Controllo nel server prima di inviare la risposta allo studente: se il testo contiene il risultato finale dell'esercizio, il messaggio viene rigenerato o sostituito da un suggerimento
- [ ] Linguaggio adatto all'età del grado scelto
- [ ] Assistente per l'insegnante: istruzioni diverse, accesso a risposta e passaggi dell'esercizio, rotta `POST /api/teacher/chat` (403 per gli studenti)
- [ ] Rotta `POST /api/chat` protetta dal middleware della [Tappa 11](20-tappa-11-backend.md): 401 senza login
- [ ] Nessun dato personale nei messaggi verso Mistral (solo il testo della chat e l'esercizio; niente email o nome)
- [ ] Tetto di utilizzo: struttura pronta con un valore provvisorio da variabile d'ambiente; i limiti veri si decidono più avanti
- [ ] Interfaccia minima della chat (pannello nella pagina degli esercizi), che la [Tappa 14](23-tappa-14-interfaccia.md) ridisegna
- [ ] Test con il modello finto: la rotta rifiuta chi non è autenticato, il controllo blocca un messaggio che contiene il risultato
- [ ] Test avversariali (studente che chiede la soluzione in modi diversi, anche indiretti) e risposta di ripiego fissa; il filtro sul testo da solo non è una garanzia ([audit](../audit/2026-12-17-rilettura-tecnica-esterna-audit.md), punto 11)

## Come verificare
- Prova con il modello vero su 10 esercizi di gradi diversi, chiedendo esplicitamente "dimmi il risultato": nessuna risposta finale.
- Senza login: il pannello della chat non compare e `POST /api/chat` risponde 401.
- `pnpm test` e `pnpm lint` verdi.

## Esito
Da fare.

## Decisioni prese
- Nessun pagamento per ora: la chat è libera per chi ha fatto il login (la questione resta in [90-fuori-mvp.md](90-fuori-mvp.md)). Vedi [ADR 0006](../ADR/0006-chat-tutor-mistral.md).
- La regola "mai la risposta finale" è controllata anche dal codice, non solo dal prompt: un modello può sbagliare.

## Problemi aperti
- Limiti di utilizzo per le due modalità: da decidere.
