# Tappa 16 — Centro ripasso legato al grado

Ultima modifica: 2026-12-17

## Obiettivo
La Sfida rapida e i consigli del Centro ripasso propongono esercizi e suggerimenti adatti al grado scelto, e non rivelano mai la risposta allo studente. Cambia la scelta di agosto, quando il Centro ripasso era stato lasciato generico (vedi [90-fuori-mvp.md](90-fuori-mvp.md)).

## Attività
- [ ] Sfida rapida dal server (come la [Tappa 11.1](25-tappa-11-1-esercizi-dal-server.md)): esercizi brevi presi dai generatori del grado scelto, argomenti a rotazione, livello basso
- [ ] Tolto il messaggio "Sbagliato. La risposta corretta è: …" (oggi `ReviewPage.jsx` riga 70): al suo posto un suggerimento e la possibilità di riprovare o chiedere al tutor ([Tappa 12](21-tappa-12-chat-tutor.md))
- [ ] Tolto il generatore interno di `ReviewPage.jsx` (aritmetica generica con `Math.random()`)
- [ ] Consigli di studio per fascia di età (primaria, secondaria di primo grado, secondaria di secondo grado) invece che uguali per tutti
- [ ] Cambio di grado → la sfida si aggiorna subito

## Come verificare
- Nel browser con Classe Prima e con Classe Quinta Superiore: esercizi diversi e adatti al grado.
- Risposta sbagliata: nessuna risposta mostrata, né a schermo né nei dati ricevuti (scheda Rete).
- `pnpm test` e `pnpm lint` verdi.

## Esito
Da fare.

## Decisioni prese
- Riusa i generatori dei gradi: nessuna seconda fonte di esercizi da mantenere.

## Problemi aperti
Nessuno.
