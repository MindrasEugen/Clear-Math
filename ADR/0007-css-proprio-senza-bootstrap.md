# 0007 — Stile proprio al posto di Bootstrap

**Stato:** accettata (2026-12-17)
**Data:** 2026-12-17
**Commit:** —

## Contesto
L'interfaccia usa Bootstrap e react-bootstrap (18 file) più 76 stili scritti direttamente nei componenti. Il CSS pubblicato pesa 244 kB. L'utente vuole ridisegnare l'interfaccia con uno stile dedicato. Tappe: [PLAN/22-tappa-13-design-system.md](../PLAN/22-tappa-13-design-system.md), [PLAN/23-tappa-14-interfaccia.md](../PLAN/23-tappa-14-interfaccia.md).

## Decisione
- Foglio di stile proprio in `src/styles/` (variabili, componenti di base), seguendo lo schema P.A.L.E.T.T.E.; nessun framework CSS.
- Pagine ridisegnate una alla volta, poi `bootstrap` e `react-bootstrap` rimossi.

## Conseguenze
- CSS più leggero e tutto sotto controllo; un tema si cambia dalle variabili.
- I componenti che oggi arrivano pronti (finestre, menu, griglia) vanno scritti e resi accessibili a mano.
- Per qualche giro convivono i due stili: le pagine non ancora ridisegnate restano con Bootstrap.
