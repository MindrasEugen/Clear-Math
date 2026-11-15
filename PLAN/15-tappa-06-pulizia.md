# Tappa 06 — Pulizia della configurazione e degli avvisi

Ultima modifica: 2026-11-15

## Obiettivo
Togliere piccole incoerenze trovate nel check del 2026-11-15.

## Attività
- [ ] `package.json`: la descrizione dice ancora "Generatore di Schede di Matematica per la Quarta Elementare"
- [ ] `.claude/launch.json`: usa `npm run dev`, da portare a `pnpm dev`
- [ ] 7 avvisi ESLint `react-refresh/only-export-components` (Button, Card, Modal, AppContext, AuthContext): spostare costanti e hook esportati in file separati, oppure tenerli e disattivare la regola per quei file con un commento che spiega il perché
- [ ] `index.html` carica font e icone da CDN esterni (Google Fonts, jsDelivr): decidere se tenerli o servirli in locale

## Come verificare
- `pnpm lint` → 0 errori e 0 avvisi (o avvisi motivati).
- `pnpm dev` e `pnpm build` funzionano ancora.

## Esito
Da fare.

## Decisioni prese
Nessuna ancora.

## Problemi aperti
Nessuno.
