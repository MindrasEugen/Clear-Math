# 0004 — jsPDF alla 4, React Router resta alla 6

**Stato:** accettata
**Data:** 2026-12-17
**Commit:** `1900751`

## Contesto
Il [check del 2026-12-17](../audit/2026-12-17-progetto-audit.md) ha trovato 38 vulnerabilità note nelle dipendenze di produzione (2 critiche, 10 alte). Quasi tutte venivano da jsPDF 2.5 e dalla sua dipendenza dompurify; le altre da React Router 6.30.4. Dettagli nella tappa [PLAN/15-tappa-06-pulizia.md](../PLAN/15-tappa-06-pulizia.md).

## Decisione
- jsPDF passa da 2.5.2 a 4.2.1, l'ultima versione, senza fermarsi alla 3. L'app usa solo funzioni base (testo, linee, colori, pagine) in `src/services/pdfService.js`, e una scheda di prova generata con le due versioni ha dato un PDF identico (testi e comandi di disegno).
- React Router passa a 6.30.6, stessa versione maggiore. Il passaggio alla 7 non si fa adesso.

## Conseguenze
- Avvisi di sicurezza da 38 a 4.
- Restano 4 avvisi (1 alto) su `react-router`, che si chiudono solo con la versione 7: cambiano import e configurazione delle rotte, lavoro da pianificare a parte.
- Il file JS principale cresce di circa 10 kB compressi (dompurify più recente).
