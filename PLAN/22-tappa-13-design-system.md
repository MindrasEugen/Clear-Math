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
**Anteprima anticipata il 2026-12-17** (richiesta dell'utente, prima dell'ordine delle fasi): Codex ha scritto `src/styles/theme.css` (389 righe), un nuovo strato di stile sopra Bootstrap, importato per ultimo in `src/main.jsx`. Variabili `--cm-*` (colori, spazi, raggi, ombre), variabili di Bootstrap ridefinite, focus visibile, aree cliccabili da 44px, movimento ridotto; colore primario teal (5,47:1 sul bianco), accento ambra. Scelte P.A.L.E.T.T.E. predefinite, senza le domande una alla volta (tempo dell'utente): da rivedere con l'utente.
Controllo di Claude negli screenshot (dashboard, area di lavoro, login a 1272px): aspetto coerente, nessun difetto nuovo. Lint 0 errori, build ok.
Resta da fare: tutto il resto della tappa (CSS senza Bootstrap, pagina di prova, font in locale, schermi piccoli).

## Decisioni prese
- CSS scritto a mano, nessun framework (vedi [ADR 0007](../ADR/0007-css-proprio-senza-bootstrap.md)).
- Delegata a Codex; il controllo visivo con gli screenshot lo fa Claude.

## Problemi aperti
- Gli stili scritti dentro il JSX (`style={{...}}`, molti in Sidebar, Header, Workspace, Review) non si possono cambiare dal CSS: si tolgono nella [Tappa 14](23-tappa-14-interfaccia.md).
- Già prima dell'anteprima: la barra laterale copre il logo nell'intestazione e il piè di pagina fisso copre il fondo del contenuto; il menu di difficoltà nella barra laterale è troppo stretto ("Avanzato" sotto la freccia). Da sistemare nella Tappa 14.
- Titolo "Accedi" della pagina di login piccolo e senza il font dei titoli.
