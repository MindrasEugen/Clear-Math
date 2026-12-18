# 0019 — Tetto di controlli per scheda e IP vero dietro un proxy

**Stato:** accettata
**Data:** 2026-12-18
**Commit:** `81be1d5`

## Contesto
L'[ADR 0018](0018-schede-nel-database-e-generatori-nel-server.md) lasciava due punti deboli. Il primo: chi conosce l'id di una scheda può controllarla tutte le volte che vuole, entro il limite di richieste per IP, e per una risposta numerica può provare tutti i numeri. Il secondo: dietro il proxy di un hosting `req.ip` è l'indirizzo del proxy, quindi il limite per IP colpirebbe tutti gli studenti insieme. L'utente ha chiesto di sistemare i problemi aperti prima della Tappa 19. Tappa: [PLAN/25-tappa-11-1-esercizi-dal-server.md](../PLAN/25-tappa-11-1-esercizi-dal-server.md).

## Decisione
- **Tetto di controlli per scheda**, contato nel database (colonna `checkCount`, migrazione `20261218001945_worksheet_check_count`): 20 controlli per una scheda, 5 per una sfida del Centro Ripasso. Poi `429` con il messaggio "generane una nuova" o "chiedine una nuova".
- Il conteggio si aggiorna con un'unica query condizionata (`updateMany` con `checkCount < tetto`): anche con richieste in contemporanea il tetto non si supera (provato con 12 richieste parallele).
- Una richiesta su una scheda di un altro utente resta `404` e non consuma tentativi.
- **`TRUST_PROXY`** nel `server/.env`: il numero di proxy davanti al server. Express lo usa (`trust proxy`) per leggere l'IP vero da `X-Forwarded-For`. In locale resta vuoto.

## Conseguenze
- Provare tutte le risposte su una scheda non funziona più: dopo 20 tentativi serve una scheda nuova, con esercizi nuovi.
- Negativa: uno studente che verifica molte volte la stessa scheda, correggendo poco alla volta, dopo 20 verifiche deve generarne un'altra.
- Negativa: il limite di richieste per IP resta in memoria e vale per una sola istanza del server; con più istanze va spostato nel database o in un servizio dedicato, quando si sceglie l'hosting.
- Negativa: `TRUST_PROXY` va impostato a mano sull'hosting. Se manca, tutti gli studenti condividono lo stesso limite; se è troppo alto, chiunque può falsificare il proprio indirizzo.
