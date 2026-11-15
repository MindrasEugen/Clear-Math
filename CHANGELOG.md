# Changelog - Clear-Math

Storico dettagliato dello sviluppo, spostato qui dal vecchio `PLAN.md` (oggi diviso nella cartella [`PLAN/`](./PLAN/01-stato-attuale.md), che contiene stato attuale e tappe). Ordine cronologico.

---

## Fondamenta (Agosto 2026)

#### ARCH-01: AppContext multi-grado
- `selectedGrade` state aggiunto (default: 1, localStorage); `setSelectedGrade`, `currentGradeTopics` esposte; `topicDiffs`/`selectedTopics` resettati al cambio grado.
- **Files**: `src/context/AppContext.jsx` — **Completato**: 2026-08-06

#### LOGIC-01: Generatore unificato per tutti i gradi
- `src/utils/exerciseGenerators/index.js` con `generateExercises(grade, topicId, difficulty, count)`, delega ai generatori specifici per grado, fallback graceful per gradi senza generatori.
- **Completato**: 2026-08-06

#### UI-01/02/03: GradeSelector, DashboardPage, Sidebar
- Componente `GradeSelector.jsx` (props `selectedGrade`/`onGradeChange`/`disabled`); Dashboard e Sidebar aggiornate per usare `currentGradeTopics` e `generateExercises(selectedGrade, ...)`.
- **Completato**: 2026-08-06

---

## Grado 2 (13 Agosto 2026)

Generatori per tutti e 4 i nuclei (Numeri, Spazio e Figure, Relazioni e Funzioni, Dati e Previsioni) in `src/utils/exerciseGenerators/grade2/`, integrati nell'entry point globale (`case 2` in `generateExercises`).

## Grado 3-5 (13 Agosto 2026)

Stesso modello del Grado 2, curriculum + generatori completi in `src/data/curriculum/grade{3,4,5}/` e `src/utils/exerciseGenerators/grade{3,4,5}/`. Con questo, **tutta la Scuola Primaria (1-5) ha generatori completi**, verificato con build di produzione e smoke test su tutte le 252 combinazioni argomento/difficoltà.

Bug pre-esistente corretto in `grade1/index.js`: la mappatura topicId→nucleo usava `split('_')[1]`, che falliva per nuclei con nome composto (spazio_e_figure, relazioni_e_funzioni, dati_e_previsioni), generando esercizi del nucleo sbagliato per 12 dei 16 argomenti di Grado 1.

### Bug di navigazione corretti
- **Area di Lavoro in crash per Gradi 2-5**: `WorkspacePage.jsx` usava `getGrade1TopicById` (hardcoded al Grado 1); sostituito con `getAnyTopicById` (grado-agnostico).
- **"Centro Ripasso" irraggiungibile**: `Header.jsx` passava `item.id` invece di `item.path` a `navigate()`. Tab attivo ora derivato da `useLocation().pathname`.

### Esportazione PDF e progressi (FEAT-01/02)
- `src/services/pdfService.js` (jsPDF): PDF multi-pagina con titolo, dati studente, sezioni per argomento, domande numerate, risposte. Collegato a "Scarica PDF" e "Finalizza e Scarica PDF" (prima erano placeholder `console.log`).
- Input risposta in Area di Lavoro reso controllato; `src/utils/answerValidator.js` per confronto normalizzato; pulsante "Verifica Risposte" con feedback visivo; `AppContext` esteso con `studentAnswers`/`progressStats` persistiti in localStorage.
- Limite noto: confronto risposta "best effort" normalizzato ma esatto, non gestisce equivalenze semantiche (es. "1/2" vs "0.5").
- **Aggiornamento 27/08**: "Sfida Rapida" nel Centro Ripasso ora genera un `id` univoco per tentativo e chiama `recordAnswerResults`, così viene inclusa in "Risolti Oggi"/"Risposte Corrette".

---

## Grado 6-8 (Secondaria I Grado, 27 Agosto 2026)

Curriculum e generatori completi per tutti e 4 i nuclei, stesso modello dei gradi precedenti:
- **Grado 6** (Prima Media): 16 argomenti — insiemi N/Q+, M.C.D./m.c.m., frazioni, potenze, enti geometrici, angoli, poligoni/triangoli, piano cartesiano, statistica descrittiva. Smoke test su 720 esercizi.
- **Grado 7** (Seconda Media): 12 argomenti — decimali periodici, radicali, proporzioni, equiestensione/aree, Pitagora, similitudine/Talete/Euclide, proporzionalità diretta/inversa, probabilità classica. Smoke test su 720 esercizi.
- **Grado 8** (Terza Media): 14 argomenti — numeri relativi, monomi/polinomi/prodotti notevoli, circonferenza, solidi di rotazione, equazioni di 1° grado, geometria analitica base, probabilità composta/condizionata. Smoke test su 840 esercizi.

Con Grado 8, **tutta la Secondaria di Primo Grado (6-8) è completa**, coprendo l'intera Scuola dell'Obbligo (1-8).

Difetto cosmetico noto, non corretto: l'icona `exponent` non è un nome valido di Material Symbols e appare come testo letterale "EXPON" nella sidebar per gli argomenti di potenze (Gradi 5, 6, 8).

### Bug trovati durante la verifica post-Grado 8
- **Troncamento silenzioso nel PDF per caratteri non-WinAnsi**: il font `helvetica` di jsPDF supporta solo WinAnsiEncoding; simboli come π, √, ∪, ∩, ≈, →, ≠, ⬜ causavano troncamento silenzioso del testo successivo nella riga. Bug pre-esistente dal Grado 1 (⬜) e Grado 2 (≠), solo mai notato prima. **Fix**: `sanitizeForPdf()` in `pdfService.js`, sostituisce simboli con equivalenti testuali sicuri e usa "?" come rete di sicurezza per qualsiasi carattere fuori ASCII/Latin-1.
- **Formato "+ -N" nelle equazioni con termine noto negativo**: in `grado8_relazioni_equazioni_principi` e `grado8_relazioni_geometria_analitica`, un termine negativo produceva "y = 2x + -4" invece di "y = 2x - 4". **Fix**: funzione `signedTerm(value)` in `grade8/relazioni_e_funzioni.js`. Verificato su 1890 esercizi, nessuna occorrenza residua.

**Nota per gradi futuri**: la Secondaria di Secondo Grado introduce molti più simboli (≤, ≥, ∞, Δ, lettere greche, integrali). La rete di sicurezza in `sanitizeForPdf()` evita troncamenti anche per simboli non mappati esplicitamente, ma per una resa tipografica migliore conviene valutare l'embedding di un font Unicode in jsPDF invece di continuare ad aggiungere trascrizioni testuali manuali.

### Etichetta classe nel Centro di Ripasso
Aggiunta l'etichetta del grado (es. "CLASSE TERZA MEDIA") sotto il titolo in `ReviewPage.jsx`. Per scelta esplicita dell'utente, non inclusi: la Sfida Rapida resta aritmetica generica indipendente dal grado, e i Consigli di Studio restano generici (non adattati per fascia scolastica).

---

## Grado 9 (Prima Superiore, 27 Agosto 2026)

15 argomenti — insiemi/logica, scomposizione/Ruffini, frazioni algebriche, congruenza dei triangoli, equazioni fratte/disequazioni con verso, deviazione standard. Smoke test su 1125 esercizi. Difetti cosmetici corretti: frazione algebrica con "/1" ridondante; equazione fratta con denominatore "x - 0" invece di "x".

### Fix generatore pseudo-casuale: seed mai resettato + cicli corti nell'LCG

Due bug distinti in `src/utils/random.js`, presenti fin dall'inizio e riguardanti **tutti i gradi (1-9)**:

1. **Seed mai resettato**: `resetRandomSeed()` esisteva ma non veniva mai chiamata — ogni reload ripartiva dalla stessa sequenza. **Fix**: chiamata aggiunta in `src/main.jsx` prima del render, seed derivato da `Date.now()` + `Math.random()`.
2. **Cicli corti nell'estrazione del range**: `randomInt` usava `randomSeed % range`, cioè i bit meno significativi dell'LCG (periodo molto più corto di quelli alti). Con range piccoli (comuni negli esercizi), la sequenza collassava in cicli di sole 2 varianti ripetute su 8 seed testati. **Fix**: scaling in virgola mobile (`Math.floor((randomSeed / 4294967296) * range)`) invece di modulo.

Verificato: da 2 valori unici su 6 (prima) a 8-10 su 10 (dopo) nello stesso test; smoke test su tutti i 9 gradi (4230 esercizi) senza errori.

---

## Grado 10-13 (Secondaria II Grado, Agosto-Settembre 2026)

- **Grado 10** (Seconda Superiore): sistemi di equazioni lineari, radicali, equazioni/disequazioni di 2° grado, geometria analitica della retta.
- **Grado 11** (Terza Superiore): coniche (parabola, circonferenza, ellisse, iperbole), funzioni esponenziali/logaritmiche, goniometria (inizio).
- **Grado 12** (Quarta Superiore): trigonometria (formule, teoremi sui triangoli), numeri complessi, calcolo combinatorio, probabilità avanzata (Bayes, Bernoulli), geometria 3D.
- **Grado 13** (Quinta Superiore): analisi matematica — limiti e continuità, calcolo differenziale, calcolo integrale, equazioni differenziali.

Con Grado 13, **il curriculum e i generatori coprono l'intero programma ministeriale italiano (Gradi 1-13)**.

## Pulizia post-completamento
- Rimozione di codice morto e variabili mai assegnate dai generatori.
- Fix pattern setState-in-effect in `ReviewPage.jsx`.
- Aggiunta configurazione ESLint di base.
- Aggiunti Vitest e primi test reali su `random`, validatore e generatori.

## Audit e correzione icone, fix Gradi 11-13, login Supabase (2 Settembre 2026)

### Audit e fix icone Material Symbols
Audit sistematico di tutti i nomi icona usati nei topic dei 13 gradi (`icon:` in `src/data/curriculum/grade*/`). Trovati e corretti: 9 nomi icona non validi (mai esistiti in Material Symbols, mostrati come testo letterale — `exponent`, `ruler`, `plus`, `flat`, `and`, `angle`, `cube`, `cylinder`, `square_meter`), diversi gruppi di icone duplicate all'interno della stessa lista di argomenti (in particolare i 9 argomenti di Analisi del Grado 13, tutti su sole 2 icone), e 3 icone semanticamente fuori contesto (es. icona calcolatrice su un argomento di geometria). Aggiunta anche una regola CSS condivisa per `.material-symbols-outlined` (font-variation-settings coerente) e fontSize esplicito dove mancava. Fix applicato da mistral-worker su una mappa di sostituzione precisa, verificato con build e 222 test passati.

### Fix bug: Gradi 11-13 non selezionabili
`AppContext.setSelectedGrade` rifiutava silenziosamente qualsiasi grado sopra il 10, mentre `GradeSelector.jsx` permetteva la selezione fino al 13 — i Gradi 11, 12, 13 non avevano quindi mai effetto se selezionati. Corretto il limite a 13.

### Login e sync cloud con Supabase Auth
Introdotto il primo backend del progetto: login opzionale via Supabase Auth (solo email/password), con sync cloud dei progressi per gli utenti autenticati mentre chi non fa login continua a usare solo `localStorage` come prima. Tabelle con prefisso `AAA1_` (unica tabella: `AAA1_user_progress`, RLS per utente via `auth.uid()`).

Nuovi file principali: `src/services/supabaseClient.js`, `src/context/AuthContext.jsx`, `src/utils/cloudProgressMapper.js` (con test), `src/components/AuthLayout.jsx`, `src/pages/{Login,Signup,ResetPassword}Page.jsx`, `supabase/schema/AAA1_user_progress.sql`. `AppContext.jsx` esteso con idratazione al login (cloud vince se la riga esiste, altrimenti viene creata dai dati locali correnti) e salvataggio debounced (1500ms) verso Supabase, "ultimo salvataggio vince" tra dispositivi.

Verificato end-to-end nel browser: signup con dominio email non valido correttamente rifiutato con messaggio leggibile; signup con dominio valido crea l'utente in `auth.users` (email da confermare, comportamento di default del progetto); RLS verificata attiva; nessun avviso di sicurezza residuo su `get_advisors` dopo un fix al `search_path` della funzione trigger.

### Rimozione banner e testo di copyright
Su richiesta esplicita dell'utente, rimossi sia il testo di copyright/proprietà intellettuale nel footer (`Footer.jsx`) sia il banner equivalente mostrato una tantum in Dashboard (`DashboardPage.jsx`, incluso lo stato/effetto legato a `sessionStorage`).

## Numero esercizi per scheda, cleanup ESLint, varietà quesiti Grado 1 (2 Settembre 2026)

### Numero di esercizi per scheda (quick win)
Risolto il bug dei 6 esercizi fissi per argomento (`Sidebar.jsx`/`DashboardPage.jsx` duplicavano `const count = 6`, ignorando `BASE_EXERCISE_COUNT` mai usato). Aggiunta `getExerciseRangeForGrade(grade)` in `constants.js` (range differenziato per fascia: Primaria 10-15, Secondaria I Grado 15-22, Secondaria II Grado 20-30) e `src/utils/worksheetPlanner.js` con `computeExerciseCounts()`: mantiene i conteggi naturali per difficoltà se già nel range, altrimenti scala proporzionalmente verso il limite più vicino garantendo almeno 1 esercizio per argomento. 7 nuovi test.

### Cleanup ESLint completo (246 → 0 errori)
Portati a 0 tutti gli errori delle regole `no-case-declarations` (205, quasi tutta la codebase dei generatori), `no-unused-vars` (38), `react/no-unescaped-entities` e `no-useless-escape` — cleanup tentato una prima volta l'1 settembre e mai completato per un blocco di permessi. I 205 `no-case-declarations` residui su `grade1/numeri.js` e `grade2/numeri.js` (switch annidati, falliti più tentativi manuali) sono stati risolti con un codemod basato su `@babel/parser` scritto ad-hoc, che inserisce solo le parentesi graffe necessarie senza toccare la logica. 7 warning `react-refresh/only-export-components` lasciati fuori scope.

Nel processo, la revisione ha trovato e corretto 2 bug reali scoperti dietro variabili "non usate": `DashboardPage.jsx` non chiamava `clearExercises()` prima di generare (a differenza di `Sidebar.jsx`); `grade5/numeri.js` generava un valore `milioni` extra mai incorporato in domanda/risposta. Un bug è stato anche introdotto e corretto durante il cleanup stesso: in `Breadcrumb.jsx` una rimozione cieca di due dichiarazioni `const location = useLocation()` testualmente identiche ma in funzioni diverse (una morta, una necessaria) avrebbe fatto ricadere silenziosamente `AutoBreadcrumb` sulla `location` globale del browser invece che sullo stato di react-router.

### Varietà quesiti Grado 1 — completato
Tutti e 13 i topic del Grado 1 (4 nuclei) hanno ora 2-3 varianti di enunciato per livello di difficoltà invece di un template fisso, alternando forma aperta, scelta multipla e vero/falso. In `numeri.js` la prima delega ha introdotto 2 SyntaxError (parentesi mancante, `const` duplicata nello stesso blocco switch) mai rilevati perché i test dichiarati come eseguiti in realtà fallivano al parsing — corretti in revisione, insieme a un bug di tipo (`answer.type` errato su risposte vero/falso) e un bug matematico (uno scarto casuale poteva includere 0, rendendo vera un'affermazione dichiarata falsa in ~1 caso su 7). I restanti 3 file (`spazio_e_figure`, `relazioni_e_funzioni`, `dati_e_previsioni`) sono stati completati direttamente dall'orchestratore dato l'accumularsi di incidenti di affidabilità nella delega. In quel lavoro sono stati trovati e corretti 4 bug pre-esistenti reali (non introdotti in questa sessione): una risposta scelta a caso invece che calcolata nelle relazioni spaziali concatenate, una concatenazione di stringa senza separatore nei percorsi su griglia, un mismatch di genere che rendeva un filtro di dimensione sempre senza corrispondenza, e un controllo anti-duplicato su un pittogramma che confrontava sempre contro `undefined`.

Verificato con suite completa (229 test), lint pulito, e generazioni indipendenti di controllo (7800 + 8100 esercizi) per correttezza matematica e coerenza delle opzioni a scelta multipla.

### Varietà quesiti Grado 2 — completato
A differenza del Grado 1, la maggior parte dei generatori del Grado 2 (14 su 18) era già scritta con più varianti per livello — solo `generateTabelleDoppiaEntrataExercises` (relazioni_e_funzioni.js) e i 3 generatori di `dati_e_previsioni.js` (tabelle di frequenza, istogrammi, probabilità semplice) avevano ancora un template fisso. Delegati a Vibe con una spec che forniva il codice JavaScript letterale da inserire (non una descrizione da cui scrivere), per ridurre il rischio di errori di sintassi visto nel Grado 1. Il risultato è stato corretto e corrisponde esattamente alla spec (nessun bug trovato in verifica su 4800 esercizi generati indipendentemente); l'unico problema erano 4 file di script temporanei (usati da Vibe per applicare le modifiche) committati per errore insieme al lavoro vero, rimossi con un commit separato.

### Varietà quesiti Grado 3 — completato
14 generatori su 16 (solo 2 di `numeri.js` erano già diversificati) hanno ricevuto una seconda variante per livello. Le due deleghe a Vibe (stesso stile a codice letterale del Grado 2, spezzate in 2 file ciascuna per contenere lo scope) sono fallite entrambe per un problema ambientale, non di qualità della spec: lo strumento interno usato da Vibe per applicare le modifiche dipendeva da `python3`, che su questo sistema risolve solo allo stub del Microsoft Store di Windows — nessun interprete reale, con conseguente apertura ripetuta di pagine del browser (osservata direttamente dall'utente). Il task non richiedeva Python in nessun modo (è puro JavaScript); entrambe le deleghe interrotte e il codice già progettato applicato direttamente.

Nella verifica indipendente (12600+ esercizi generati e controllati) trovati e corretti 2 bug matematici reali pre-esistenti nel codice originale (non introdotti in questa sessione, resi visibili dalle nuove verifiche incrociate aggiunte insieme alle varianti):
- `generateFrazioniTipiExercises`: il ramo che genera frazioni "improprie" poteva produrre numeratore = denominatore x 2 esatto (es. 14/7), che e matematicamente una frazione apparente, non impropria.
- `generateAngoliExercises` (MID): il grado casuale dell'angolo arrivava fino a 359°, ma le opzioni a scelta multipla coprono solo acuto/retto/ottuso/piatto (fino a 180°) — per angoli riflessi (~50% dei casi) non c'era alcuna opzione corretta tra cui scegliere.

Prossimo: Grado 4.

### Varietà quesiti Grado 4 — completato
Tutti e 16 i generatori (nessuno aveva ancora varianti) hanno ricevuto una seconda opzione di enunciato per livello. Applicato direttamente senza tentare la delega a Vibe, dato il problema ambientale con `python3` riscontrato sul Grado 3 (stesso ambiente, stesso rischio). In `generateModaMediaMedianaExercises` applicato lo stesso accorgimento anti-pareggio della moda già introdotto nel Grado 3. Verificato con suite completa (229 test), build, lint (0 errori) e una generazione indipendente di 14400 esercizi con verifiche incrociate su frazioni equivalenti, percentuali vero/falso, medie con valore mancante, probabilità di multipli con dado e assenza di pareggi nella moda.

Prossimo: Grado 5.
