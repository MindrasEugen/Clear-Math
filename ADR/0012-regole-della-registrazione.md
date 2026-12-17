# 0012 — Regole della registrazione: ruolo ed età fissati alla creazione, insegnanti maggiorenni, recupero password rimandato

**Stato:** accettata
**Data:** 2026-12-17
**Commit:** —

## Contesto
Alla registrazione si chiedono ruolo ed età ([ADR 0008](0008-ruoli-studente-insegnante.md)). Con Better Auth i campi in più si dichiarano con `additionalFields`; se un campo è scrivibile dal client (`input: true`), Better Auth salva qualunque valore riceve, e lo stesso campo si potrebbe poi cambiare con `/api/auth/update-user`. Uno studente potrebbe così diventare insegnante con una sola chiamata. Il recupero della password, con Better Auth, richiede un servizio per inviare email, che il progetto non ha. Tappa: [PLAN/20-tappa-11-backend.md](../PLAN/20-tappa-11-backend.md).

## Decisione
- Un hook `before` di Better Auth (`server/src/lib/auth.js`, funzione `validateSignUp`) controlla la registrazione: ruolo solo `student` o `teacher`, età intera tra 6 e 120, conferma del genitore obbligatoria (`true`, non il testo `"true"`) sotto i 14 anni. Errore 400 con un messaggio in italiano.
- **Account insegnante solo da 18 anni** (scelta di Claude: un insegnante minorenne non ha senso, e riduce un po' gli studenti che si dichiarano insegnanti).
- Lo stesso hook rifiuta (400) ogni tentativo di cambiare ruolo, età o conferma con `/update-user`: si decidono una volta sola. Un cambio di ruolo vero si farà, se servirà, con una rotta riservata o a mano nel database.
- La conferma del genitore è salvata come `parentalConsent = true`; la sua data è `createdAt` dell'utente.
- **Recupero della password rimandato**: tolta la pagina "Password dimenticata"; si aggiunge quando si sceglie un servizio per le email (insieme all'hosting).

## Conseguenze
- Il frontend ripete le stesse regole solo per guidare chi compila; il controllo vero è nel server (provato dai test anche chiamando l'API direttamente).
- Chi dimentica la password, per ora, non può rientrare: va bene finché non ci sono utenti reali.
- Il ruolo resta dichiarato e non verificato (come in ADR 0008).
