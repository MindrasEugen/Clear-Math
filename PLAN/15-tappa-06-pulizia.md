# Tappa 06 — Pulizia della configurazione e degli avvisi

Ultima modifica: 2026-12-17

## Obiettivo
Togliere piccole incoerenze trovate nei check del 2026-11-15 e del 2026-12-17.

## Attività
- [ ] `package.json`: la descrizione dice ancora "Generatore di Schede di Matematica per la Quarta Elementare"
- [ ] `.claude/launch.json`: usa `npm run dev`, da portare a `pnpm dev`
- [ ] 7 avvisi ESLint `react-refresh/only-export-components` (Button, Card, Modal, AppContext, AuthContext): spostare costanti e hook esportati in file separati, oppure tenerli e disattivare la regola per quei file con un commento che spiega il perché
- [ ] Dipendenze con vulnerabilità note ([audit 2026-12-17](../audit/2026-12-17-progetto-audit.md), punto 1): `react-router-dom` a 6.30.6 (stessa versione maggiore); poi `jspdf` a 3 o successiva in un passo a parte, controllando il PDF a mano
- [ ] `vite.config.js`: `sourcemap: true` pubblica 4,5 MB di mappe con il sito; passare a `false` o `'hidden'`
- [ ] `index.html` carica font e icone da CDN esterni (Google Fonts, jsDelivr): decidere se tenerli o servirli in locale

## Come verificare
- `pnpm lint` → 0 errori e 0 avvisi (o avvisi motivati).
- `pnpm dev` e `pnpm build` funzionano ancora.
- `pnpm audit --prod` → nessun avviso alto o critico.
- PDF scaricato e aperto a mano: impaginazione e simboli come prima.

## Esito
Da fare.

## Decisioni prese
Nessuna ancora.

## Problemi aperti
Nessuno.
