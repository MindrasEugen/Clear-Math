# Tappa 04 — Varietà degli enunciati, Gradi 5-13

Ultima modifica: 2026-12-17

## Obiettivo
Stesso lavoro della [Tappa 03](12-tappa-03-varieta-gradi-1-4.md) sui gradi rimanenti. Oggi nessun generatore dei Gradi 5-13 usa varianti.

## Attività
Un grado per giro, con verifica prima del successivo (tra parentesi il numero di funzioni generatrici):
- [x] Grado 5 (24): 18 generatori di argomento, 54 scelte di varianti
- [ ] Grado 6 (22)
- [ ] Grado 7 (18)
- [ ] Grado 8 (20)
- [ ] Grado 9 (21)
- [ ] Grado 10 (16)
- [ ] Grado 11 (16)
- [ ] Grado 12 (18)
- [ ] Grado 13 (12)

Per ogni grado: almeno 2 varianti per livello di difficoltà, con gli accenti corretti nei testi (vedi [Tappa 05](14-tappa-05-accenti-testi.md)).

## Come verificare
- `pnpm test`, `pnpm lint` (0 errori), `pnpm build`.
- Script indipendente che genera molti esercizi per ogni generatore e livello e controlla le risposte (non solo i test scritti da chi ha fatto le modifiche).
- `grep -c "const variant = randomChoice" src/utils/exerciseGenerators/gradeN/*.js` → maggiore di 0 su ogni file del grado.

## Esito
**Grado 5 (2026-12-17)**, delegato a Codex in 4 giri, uno per file (il primo giro si era fermato dopo un solo generatore):
- `grade5/numeri.js` 18 varianti, `spazio_e_figure.js` 15, `relazioni_e_funzioni.js` 12, `dati_e_previsioni.js` 9; accenti corretti in tutte le stringhe dei 4 file.
- Correzioni a esercizi che c'erano già: risposte con "circa" rese esatte (prezzo originale, percentuale del sondaggio), errore di virgola mobile nella percentuale di probabilità (`55.00000000000001%`), risposte-frase sostituite da risposte brevi (apotema, campione rappresentativo → sì/no), temperature uguali escluse.
- Correzioni di Claude: articoli nelle domande della tabella maschi/femmine ("i femmine"); domanda "Un ottagono … quanti lati ha?" che conteneva la risposta.
- Verifica: `pnpm test` 233/233, `pnpm lint` 0 errori, controllo generico su 2000 esercizi per generatore e livello (nessun valore anomalo, nessun accento mancante, almeno 2 modelli di domanda per livello), ricalcolo indipendente delle risposte da parte dei sub-agenti di controllo e lettura di un campione per ogni generatore e livello.

## Decisioni prese
- Candidato per la delega: Codex (lavoro di media dimensione su un pattern già presente), un solo `codex exec` alla volta, prompt scritto su file in UTF-8 senza BOM.

## Problemi aperti
- Grado 5, `generatePoligoniRegolariExercises` (livello alto, esistente da prima): l'apotema è scelto a caso e slegato dal lato, quindi i dati descrivono figure impossibili (pentagono con lato 6 cm e apotema 3 cm; il vero apotema è circa 4,13 cm). Da correggere con il "numero fisso" dei poligoni regolari.
- Grado 5, analisi statistica livello alto: 2 domande fisse, sempre con la stessa risposta.
- Risposte con il punto decimale e con l'unità di misura: si risolvono nel validatore ([Tappa 10](19-tappa-10-validatore.md)).
- In pausa dopo il Grado 5 (decisione del 2026-12-17): si riprende dopo la [Tappa 14](23-tappa-14-interfaccia.md), vedi l'ordine in [02-tappe.md](02-tappe.md).
