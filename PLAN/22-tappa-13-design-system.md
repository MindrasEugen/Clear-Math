# Tappa 13 — Stile proprio (design system) al posto di Bootstrap

Ultima modifica: 2026-12-17

## Obiettivo
Un foglio di stile dell'app, senza librerie CSS esterne: variabili (colori, caratteri, spazi, raggi, ombre) e componenti di base. È la base su cui la [Tappa 14](23-tappa-14-interfaccia.md) ridisegna le pagine.

## Attività
- [ ] Con l'utente: direzione grafica (tono, colori, carattere), seguendo lo schema P.A.L.E.T.T.E.
- [ ] `src/styles/`: variabili, reset, tipografia, layout, componenti di base (pulsanti, campi, schede, finestre, avvisi, chat), mobile-first, contrasti AA
- [ ] Pagina di prova con tutti i componenti, per il controllo visivo
- [ ] Font e icone serviti in locale invece che da CDN (chiude la voce aperta della [Tappa 06](15-tappa-06-pulizia.md))

## Come verificare
- Screenshot della pagina di prova a 375, 768 e 1280 px.
- Contrasti calcolati per ogni coppia testo/sfondo.
- `pnpm build` ok.

## Esito
Da fare.

## Decisioni prese
- CSS scritto a mano, nessun framework (vedi [ADR 0007](../ADR/0007-css-proprio-senza-bootstrap.md)).
- Delegata a Codex; il controllo visivo con gli screenshot lo fa Claude.

## Problemi aperti
Nessuno.
