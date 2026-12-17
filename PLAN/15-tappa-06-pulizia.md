# Tappa 06 — Pulizia della configurazione e degli avvisi

Ultima modifica: 2026-12-17

## Obiettivo
Togliere piccole incoerenze trovate nei check del 2026-11-15 e del 2026-12-17.

## Attività
- [ ] `package.json`: la descrizione dice ancora "Generatore di Schede di Matematica per la Quarta Elementare"
- [ ] `.claude/launch.json`: usa `npm run dev`, da portare a `pnpm dev`
- [ ] 7 avvisi ESLint `react-refresh/only-export-components` (Button, Card, Modal, AppContext, AuthContext): spostare costanti e hook esportati in file separati, oppure tenerli e disattivare la regola per quei file con un commento che spiega il perché
- [x] Dipendenze con vulnerabilità note ([audit 2026-12-17](../audit/2026-12-17-progetto-audit.md), punto 1): `react-router-dom` a 6.30.6 (stessa versione maggiore); poi `jspdf` a 3 o successiva in un passo a parte, controllando il PDF a mano
- [ ] `vite.config.js`: `sourcemap: true` pubblica 4,5 MB di mappe con il sito; passare a `false` o `'hidden'`
- [ ] `index.html` carica font e icone da CDN esterni (Google Fonts, jsDelivr): decidere se tenerli o servirli in locale

## Come verificare
- `pnpm lint` → 0 errori e 0 avvisi (o avvisi motivati).
- `pnpm dev` e `pnpm build` funzionano ancora.
- `pnpm audit --prod` → nessun avviso alto o critico.
- PDF scaricato e aperto a mano: impaginazione e simboli come prima.

## Esito
In parte. 2026-12-17, dipendenze: `react-router-dom` 6.30.4 → 6.30.6 e `jspdf` 2.5.2 → 4.2.1 (`package.json`, `pnpm-lock.yaml`). `pnpm audit --prod` passa da 38 avvisi (2 critici, 10 alti) a 4 (1 alto), tutti su `react-router`. Verifica del PDF: la stessa scheda di prova (13 gradi, 52 esercizi, 4 pagine) generata con la versione vecchia e con quella nuova ha testi e comandi di disegno identici (1079 su 1079). Test 233/233, lint 0 errori, build ok; il file JS principale cresce di 10 kB compressi (dompurify più recente).

Le altre attività restano da fare.

## Decisioni prese
- jsPDF direttamente alla 4.2.1 (ultima) invece che alla 3: l'app usa solo le funzioni base (testo, linee, pagine) e il confronto del PDF non mostra differenze.
- React Router resta alla 6: i 4 avvisi rimasti si chiudono solo con la versione 7, un cambio grosso che oggi non serve.

## Problemi aperti
- 4 avvisi di `react-router` (1 alto) che richiedono la versione 7: da rivalutare.
- Il PDF non è stato ancora scaricato dal browser e aperto a mano: il confronto è stato fatto generandolo con Node.
