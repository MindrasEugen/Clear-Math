# Tappa 07 — Bundle più leggero (code-splitting)

Ultima modifica: 2026-11-15

## Obiettivo
Ridurre il file JS principale (oggi 1,27 MB, 351 kB compresso) caricando a parte ciò che non serve subito.

## Attività
- [ ] Caricare jsPDF solo al click su "Scarica PDF" (`import()` dinamico in `pdfService.js`)
- [ ] Valutare il caricamento a parte dei generatori per grado (oggi sono tutti nel bundle)
- [ ] Valutare `React.lazy` per le pagine di login

## Come verificare
- `pnpm build` → nessun avviso "chunks are larger than 500 kB", oppure motivo scritto qui sotto.
- Il PDF si scarica ancora correttamente.

## Esito
Da fare.

## Decisioni prese
Nessuna ancora.

## Problemi aperti
Nessuno.
