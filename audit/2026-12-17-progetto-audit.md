# Audit — intero progetto Clear-Math

**Data:** 2026-12-17

## Giudizio generale
Il progetto funziona: 233 test verdi su 21 file, lint con 0 errori, build riuscita, nessun file con BOM o caratteri corrotti, `.env` e `dist/` esclusi da git, RLS attiva sulla tabella Supabase. Rispetto al check del 2026-11-15 gli accenti dei Gradi 1-4 sono stati corretti nel codice, ma il piano non lo registra ancora. Le novità di questo check sono due: le **dipendenze hanno vulnerabilità note** (soprattutto jsPDF) e i **testi del curriculum** (descrizioni e obiettivi in `src/data/curriculum`) hanno anche loro accenti mancanti. Gli altri punti del check precedente restano aperti e sono già pianificati.

## Riepilogo

| # | Riga / file | Criticità | Problema in breve |
|---|---|---|---|
| 1 | `package.json` (jspdf, react-router-dom) | Media | 38 vulnerabilità note nelle dipendenze di produzione (2 critiche, 10 alte) |
| 2 | `PLAN/14-tappa-05-accenti-testi.md`, `PLAN/01-stato-attuale.md` | Media | Il piano non registra la correzione degli accenti dei Gradi 1-4 (commit `f4ab350`) |
| 3 | `src/data/curriculum/grade2-12/*.js` | Media | 64 righe di testo del curriculum senza accenti ("probabilita", "piu") |
| 4 | `src/utils/exerciseGenerators/grade5-13/*.js` | Media | 71 righe di testi degli esercizi ancora senza accenti (già pianificato) |
| 5 | build, `index-*.js` | Bassa | Blocco JS da 1,27 MB (351 kB compresso), invariato |
| 6 | `vite.config.js` riga 12 | Bassa | `sourcemap: true` anche in produzione: 4,5 MB di mappe pubblicate con il sito |
| 7 | `src/pages/WorkspacePage.jsx` riga 330 | Bassa | Domanda mostrata con `dangerouslySetInnerHTML` |
| 8 | Gradi 6 e 8, `dati_e_previsioni.js` e `numeri.js` | Bassa | `Math.random()` invece del generatore con seed (già noto) |
| 9 | `src/utils/exerciseGenerators/**/__tests__` | Bassa | Test di correttezza ancora assenti per i Gradi 2, 3, 5, 6, 8, 9 (già pianificato) |
| 10 | Button, Card, Modal, AppContext, AuthContext | Bassa | 7 avvisi ESLint `react-refresh/only-export-components` (già pianificato) |
| 11 | `package.json` riga 5, `.claude/launch.json` | Bassa | Descrizione "Quarta Elementare" e avvio con `npm` (già pianificato) |

## 1. Vulnerabilità nelle dipendenze
**Criticità:** Media
**Problema:** `pnpm audit --prod` trova 38 avvisi: 6 bassi, 20 moderati, 10 alti, 2 critici.
- `jspdf` 2.5.x: 12 avvisi (i 2 critici: lettura di file locali e iniezione di HTML in una nuova finestra). Si risolve con jspdf ≥ 3.0.1, quindi un cambio di versione maggiore.
- `dompurify` (dipendenza di jspdf): 21 avvisi, si risolve insieme a jspdf.
- `react-router-dom` 6.30.4: 1 avviso risolto da 6.30.6 (aggiornamento minimo); altri 4 su `react-router` sono risolti solo dalla versione 7.

Il rischio reale oggi è basso: `src/services/pdfService.js` usa jsPDF solo per scrivere testo generato dall'app (niente `.html()`, niente percorsi di file, niente input dell'utente), e gli avvisi più gravi riguardano funzioni che l'app non usa. Ma sono dipendenze del sito pubblicato, e gli avvisi crescono con il tempo.
**Suggerimento:** subito `pnpm update react-router-dom` (6.30.6, stessa versione maggiore). Poi passare a jspdf 3 o successiva in un passo a parte e verificare il PDF a mano (impaginazione, simboli sostituiti in `pdfService.js`). Il passaggio a React Router 7 non serve adesso. Aggiunto a [PLAN/15-tappa-06-pulizia.md](../PLAN/15-tappa-06-pulizia.md).

## 2. Piano non allineato al codice
**Criticità:** Media
**Problema:** il commit `f4ab350` (2026-11-15) ha corretto gli accenti nei testi dei Gradi 1-4: oggi `grep` non trova più parole senza accento dentro le stringhe visibili (restano solo nomi di variabili come `quantita` e commenti, che non si vedono). Ma la Tappa 05 ha ancora "Correzione dei testi dei Gradi 1-4" non spuntata, "Esito: In corso" e lo stato attuale dice "circa 180 righe con accenti mancanti".
**Suggerimento:** spuntare la correzione e aggiornare la tabella di salute. Il confronto prima/dopo con la fotografia a seed fisso non è documentato da nessuna parte: segnato come problema aperto. Fatto nello stesso giorno di questo audit.

## 3. Accenti mancanti nel curriculum
**Criticità:** Media
**Problema:** la Tappa 05 guardava solo i generatori di esercizi. Anche `src/data/curriculum` ha 64 righe senza accenti, nei Gradi 2-12: descrizioni dei gradi, obiettivi di apprendimento, parole chiave. Esempio: `grade10/index.js`, "probabilita classica"; `grade10/numeri.js`, "Scegliere il metodo piu efficiente". Sono testi mostrati nelle schede degli argomenti.
**Suggerimento:** correggerli insieme agli altri accenti. Qui non ci sono risposte da verificare e le `keywords` oggi non sono lette da nessun file fuori da `src/data/curriculum`, quindi il rischio di rompere qualcosa è basso. Aggiunto a [PLAN/14-tappa-05-accenti-testi.md](../PLAN/14-tappa-05-accenti-testi.md).

## 4. Accenti mancanti nei Gradi 5-13
**Criticità:** Media
**Problema:** 71 righe di domande e suggerimenti, più circa 37 "e" che probabilmente sono il verbo "è". Esempio: `grade5/numeri.js` riga 100, "oggi e ${temp2}°C. Qual e la temperatura piu alta?".
**Suggerimento:** già pianificato grado per grado insieme alla [Tappa 04](../PLAN/13-tappa-04-varieta-gradi-5-13.md).

## 5. Bundle grande
**Criticità:** Bassa
**Problema:** invariato dal check precedente: 1,27 MB in un solo file.
**Suggerimento:** [PLAN/16-tappa-07-code-splitting.md](../PLAN/16-tappa-07-code-splitting.md).

## 6. Mappe dei sorgenti in produzione
**Criticità:** Bassa
**Problema:** `build.sourcemap: true` pubblica il codice sorgente leggibile (4,5 MB di file `.map`). Non contiene segreti (la chiave Supabase del frontend è pubblica per natura), ma appesantisce il deploy.
**Suggerimento:** `sourcemap: false`, oppure `'hidden'` se servono per leggere gli errori. Aggiunto a [PLAN/15-tappa-06-pulizia.md](../PLAN/15-tappa-06-pulizia.md).

## 7. HTML inserito direttamente nella pagina
**Criticità:** Bassa
**Problema:** la domanda di ogni esercizio viene inserita con `dangerouslySetInnerHTML`. Oggi le domande sono scritte solo dai generatori, quindi non c'è un rischio concreto; diventerebbe un problema se in futuro una domanda contenesse testo scritto da un utente o arrivato dal cloud (per esempio con l'idea dell'AI).
**Suggerimento:** circa 25 domande usano davvero tag HTML (per esempio `<sup>` per gli esponenti), quindi oggi serve. Tenerlo, ma annotare il vincolo: nessun testo scritto da utenti o generato da un'AI deve mai finire in `exercise.question` senza essere ripulito prima.

## 8. `Math.random()` nei Gradi 6 e 8
**Criticità:** Bassa
**Problema:** già noto (Tappa 05, problemi aperti): 5 usi che rendono quegli esercizi non riproducibili con il seed.
**Suggerimento:** [PLAN/17-tappa-08-test-gradi-scoperti.md](../PLAN/17-tappa-08-test-gradi-scoperti.md).

## 9-11. Punti già pianificati
Test di correttezza parziali, avvisi ESLint, descrizione in `package.json` e `launch.json` con npm: invariati dal [check del 2026-11-15](2026-11-15-progetto-audit.md), già nelle Tappe 06 e 08.
