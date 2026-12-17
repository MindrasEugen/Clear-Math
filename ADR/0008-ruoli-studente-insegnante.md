# 0008 — Due ruoli: studente e insegnante

**Stato:** accettata (2026-12-17)
**Data:** 2026-12-17
**Commit:** —

## Contesto
Visione dell'utente (2026-12-17): lo studente non vede mai le soluzioni e l'AI gli fa da tutor; l'insegnante riceve schede con soluzioni e passaggi e l'AI gli fa da assistente. Chi usa l'app senza login è trattato come uno studente. Tappe: [PLAN/20-tappa-11-backend.md](../PLAN/20-tappa-11-backend.md), [PLAN/21-tappa-12-chat-tutor.md](../PLAN/21-tappa-12-chat-tutor.md), [PLAN/27-tappa-17-area-insegnante.md](../PLAN/27-tappa-17-area-insegnante.md).

## Decisione
- Ogni utente ha un ruolo, `student` o `teacher`, salvato nel database e controllato dal backend a ogni richiesta (403 se il ruolo non basta). Il frontend usa il ruolo solo per mostrare o nascondere parti dell'interfaccia.
- Alla registrazione si chiedono l'età e il ruolo (scelta dell'utente).
- Ospite (senza login) = studente, senza chat e con i progressi solo sul dispositivo.
- AI con due ruoli: tutor per lo studente (mai la risposta finale, [ADR 0006](0006-chat-tutor-mistral.md)), assistente per l'insegnante.

## Conseguenze
- Il ruolo dichiarato alla registrazione non è verificato: uno studente può dichiararsi insegnante e vedere le soluzioni. Accettato per ora; se diventa un problema, si aggiunge un'approvazione o un codice di invito.
- Minori: in Italia sotto i 14 anni il consenso al trattamento dei dati per i servizi online lo dà il genitore. Decisione (2026-12-17): sotto i 14 anni la registrazione mostra un messaggio chiaro e chiede la conferma del genitore con una casella obbligatoria, controllata anche dal server. È una dichiarazione, non una verifica: se servirà di più, si passa alla conferma via email del genitore.
