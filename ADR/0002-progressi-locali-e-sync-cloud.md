# 0002 — Progressi in localStorage + sync cloud "ultimo salvataggio vince"

**Stato:** accettata
**Data:** 2026-09-02
**Commit:** `5519176`

## Contesto
L'app deve funzionare anche senza account (uso a scuola, su dispositivi condivisi). Chi si registra vuole però ritrovare i progressi su altri dispositivi.

## Decisione
- I progressi restano **sempre** in `localStorage`.
- Chi fa login: al primo accesso la riga cloud viene creata dai dati locali; agli accessi successivi lo stato cloud sovrascrive quello locale.
- Salvataggio verso Supabase ritardato di 1500 ms dopo l'ultima modifica; in caso di uso contemporaneo su due dispositivi vince l'ultimo salvataggio.
- La conversione tra stato dell'app e riga del database sta in `src/utils/cloudProgressMapper.js` (con test).

Tappa collegata: [PLAN/11-tappa-02-login-sync-cloud.md](../PLAN/11-tappa-02-login-sync-cloud.md).

## Conseguenze
- Semplice da capire e da mantenere, nessuna logica di unione dei dati.
- Usando due dispositivi insieme si possono perdere progressi (vince l'ultimo).
- Al login i progressi fatti da anonimi su quel dispositivo vengono sostituiti da quelli del cloud, se esistono.
