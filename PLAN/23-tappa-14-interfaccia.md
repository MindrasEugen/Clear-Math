# Tappa 14 — Nuova interfaccia e rimozione di Bootstrap

Ultima modifica: 2026-12-17

## Obiettivo
Ridisegnare le pagine con lo stile della [Tappa 13](22-tappa-13-design-system.md), chat compresa, e togliere `bootstrap` e `react-bootstrap` dal progetto.

## Attività
Una pagina per giro, con controllo visivo prima della successiva:
- [ ] Layout, Header, Sidebar, Footer
- [ ] Dashboard
- [ ] Selettore del grado in due passi: prima il tipo di scuola (Elementare / Media / Superiore), poi l'anno (1ª-5ª, 1ª-3ª, 1ª-5ª). Usa il campo `schoolType` già presente nei dati del curriculum; stesso componente in Dashboard, Sidebar e Centro ripasso
- [ ] Pagina degli esercizi (WorkspacePage) con il pannello della chat
- [ ] Ripasso (ReviewPage)
- [ ] Login, registrazione, recupero password
- [ ] Componenti comuni (Button, Card, Modal): sostituiti da quelli del design system; via anche gli avvisi ESLint della [Tappa 06](15-tappa-06-pulizia.md)
- [ ] I 76 stili scritti nei componenti (`style={{...}}`) portati nel CSS
- [ ] `pnpm remove bootstrap react-bootstrap`

## Come verificare
- `grep -r "react-bootstrap\|bootstrap" src` → nessun risultato.
- Screenshot di ogni pagina a 375 e 1280 px, con le azioni principali (generare una scheda, rispondere, scaricare il PDF, usare la chat).
- Selettore del grado: tutti i 13 gradi raggiungibili in due scelte, da tastiera e sul telefono.
- `pnpm test`, `pnpm lint`, `pnpm build` verdi; il CSS finale molto sotto i 244 kB di oggi.

## Esito
Da fare.

## Decisioni prese
- Delegata a Codex, una pagina per giro; nei prompt: nessuna regola CSS tolta senza dirlo, UTF-8 senza BOM, una proprietà per riga, misure del problema quando si corregge un difetto.

## Problemi aperti
Nessuno.
