# Audit — intero progetto Clear-Math

**Data:** 2026-11-15

## Giudizio generale
Il progetto è in buona salute: test, lint e build passano, il segreto `.env` non è mai entrato nella storia di git e il codice segue in modo coerente lo schema `gradeN/<nucleo>.js`. I problemi trovati sono di qualità e di documentazione, non di funzionamento: testi degli esercizi senza accenti, README fermo ad agosto, bundle grande, test di correttezza solo su una parte dei gradi.

## Riepilogo

| # | Riga / file | Criticità | Problema in breve |
|---|---|---|---|
| 1 | `src/utils/exerciseGenerators/grade*/*.js` | Media | Circa 180 testi visibili senza accenti ("Qual e", "unita", "probabilita") |
| 2 | `README.md` | Media | Descrive solo i Gradi 1-5, cartelle che non esistono, npm, nessun login |
| 3 | build, `index-*.js` | Bassa | Blocco JS da 1,27 MB (351 kB compresso), sopra i 500 kB consigliati |
| 4 | `src/utils/exerciseGenerators/**/__tests__` | Bassa | Test di correttezza solo per Gradi 1, 4, 7 (Numeri) e 10-13 |
| 5 | Button, Card, Modal, AppContext, AuthContext | Bassa | 7 avvisi ESLint `react-refresh/only-export-components` |
| 6 | `package.json` riga 5 | Bassa | Descrizione ferma a "Quarta Elementare" |
| 7 | `.claude/launch.json` | Bassa | Usa `npm run dev` invece di `pnpm dev` |
| 8 | Gradi 5-13 | Bassa | Nessuna variante di enunciato (lavoro già pianificato) |

## 1. Testi senza accenti
**Criticità:** Media
**Problema:** molte domande e suggerimenti usano "e" al posto di "è", "unita", "piu", "cosi", "probabilita". Esempio: `grade4/numeri.js`, "Qual e la cifra delle unita nel numero ...". Per un'app di matematica rivolta a bambini e ragazzi è un errore di italiano ben visibile. La parte più grande è nei Gradi 2-4, nei testi aggiunti con la varietà degli enunciati.
**Suggerimento:** correggere grado per grado, toccando solo domande e suggerimenti e non le risposte attese. Vedi [PLAN/14-tappa-05-accenti-testi.md](../PLAN/14-tappa-05-accenti-testi.md).

## 2. README non aggiornato
**Criticità:** Media
**Problema:** parlava di Gradi 1-5, di `components/exercise/` e `utils/validators/` (non esistono più), di `npm install`, e metteva login e Gradi 6-13 tra le cose "in sviluppo".
**Suggerimento:** riscritto nello stesso giorno di questo audit.

## 3. Bundle grande
**Criticità:** Bassa
**Problema:** jsPDF, html2canvas e tutti i generatori finiscono nel file principale.
**Suggerimento:** `import()` dinamico di jsPDF al click su "Scarica PDF". Vedi [PLAN/16-tappa-07-code-splitting.md](../PLAN/16-tappa-07-code-splitting.md).

## 4. Test di correttezza parziali
**Criticità:** Bassa
**Problema:** `index.test.js` controlla che ogni argomento di ogni grado generi esercizi ben formati, ma non che le risposte siano giuste. Quel controllo c'è solo per alcuni gradi.
**Suggerimento:** [PLAN/17-tappa-08-test-gradi-scoperti.md](../PLAN/17-tappa-08-test-gradi-scoperti.md).

## 5. Avvisi ESLint
**Criticità:** Bassa
**Problema:** file di componenti che esportano anche costanti o hook: il ricaricamento rapido di Vite in sviluppo funziona peggio.
**Suggerimento:** spostare gli export non-componente in file separati. Vedi [PLAN/15-tappa-06-pulizia.md](../PLAN/15-tappa-06-pulizia.md).

## 6. Descrizione in package.json
**Criticità:** Bassa
**Problema:** "Generatore di Schede di Matematica per la Quarta Elementare".
**Suggerimento:** allinearla al README. Vedi [PLAN/15-tappa-06-pulizia.md](../PLAN/15-tappa-06-pulizia.md).

## 7. launch.json con npm
**Criticità:** Bassa
**Problema:** il progetto usa pnpm, la configurazione di avvio usa npm.
**Suggerimento:** `"runtimeExecutable": "pnpm", "runtimeArgs": ["dev"]`. Vedi [PLAN/15-tappa-06-pulizia.md](../PLAN/15-tappa-06-pulizia.md).

## 8. Varietà mancante nei Gradi 5-13
**Criticità:** Bassa
**Problema:** già noto e pianificato.
**Suggerimento:** [PLAN/13-tappa-04-varieta-gradi-5-13.md](../PLAN/13-tappa-04-varieta-gradi-5-13.md).
