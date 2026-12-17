# Audit — rilettura tecnica esterna e verifica di Claude

**Data:** 2026-12-17
**Origine:** report di rilettura in sola lettura portato dallo sviluppatore (M.E.T.), sul commit `1ae6984`. Testo originale in fondo. Verifica dei punti misurabili fatta da Claude sul commit `9bfc5d6` (stesso codice dei generatori e del validatore).

## Giudizio generale
Il report è fondato. I numeri misurabili sono stati riprodotti: stesse 10 combinazioni con domande ambigue, 51 esercizi con opzioni doppie nel campione di Claude (48 in quello del report), flag `correct` presente in tutti i 17.881 esercizi a scelta multipla del campione. In un caso il problema è più grave di come è descritto: nella scomposizione del Grado 9 la risposta attesa non è la scomposizione completa. La sincronizzazione dei progressi tra account (A03) ha un difetto vero, portato nella Tappa 11 dalla versione con Supabase senza correggerlo. Le correzioni sono state distribuite nelle tappe esistenti più una tappa nuova, la 23 (correzioni didattiche urgenti).

## Riepilogo

| # | Riga / file | Criticità | Problema in breve |
|---|---|---|---|
| 1 | `grade1/numeri.js` 132-140, `grade1/spazio_e_figure.js` 43-59 e 333-359, `grade1/relazioni_e_funzioni.js` 42-58, `grade2` figure piane | Alta | Domande senza dati sufficienti: la stessa domanda ha risposte attese diverse (6 combinazioni) |
| 2 | `grade9` scomposizione | Alta | Risposta attesa sbagliata: "3x(6x + 6)" invece di "18x(x + 1)"; la risposta giusta viene rifiutata |
| 3 | `grade10` equazioni biquadratiche | Media | Soluzioni in ordine diverso rifiutate (3 combinazioni) |
| 4 | `grade2/numeri.js` 732-745 (`generateTabellineExercises`) | Alta | Opzioni doppie nelle scelte multiple, una giusta e una sbagliata |
| 5 | Validatore delle risposte | Bassa | Nessun confronto per famiglia di risposta (frazione/decimale, insiemi, espressioni) |
| 6 | Generatori, `WorkspacePage.jsx` (A01, A02) | Alta | Soluzioni e flag `correct` arrivano al browser |
| 7 | `src/context/AppContext.jsx` 137-220 (A03) | Alta | Progressi locali non separati per account; `hydratingRef` mai letto dal salvataggio |
| 8 | `src/pages/WorkspacePage.jsx` 330 (A04) | Alta prima dell'importazione | HTML delle domande inserito nella pagina senza filtro |
| 9 | Registrazione (A05) | Alta prima del rilascio | Ruolo insegnante autodichiarato |
| 10 | Archivio (A06, sezione 7) | Media | Identità di esercizi interni ed esterni, versionamento, server spento vs database spento |
| 11 | Chat tutor (A07) | Media | Il solo filtro sul testo non garantisce che il tutor non dia la soluzione |
| 12 | Centro Ripasso (A09) | Media | Sfida generata e controllata nel browser |

## 1. Domande senza dati sufficienti
**Riga / file:** Grado 1 conteggio (media), orientamento (bassa), forme (media, alta), classificazione (bassa); Grado 2 figure piane (alta)
**Criticità:** Alta
**Problema:** "Quale forma ha 4 lati?" attende a volte "quadrato", a volte "rettangolo"; "Completa: 8, ___" attende sequenze di lunghezze diverse; nell'orientamento la posizione è scelta a caso ma non descritta; nella classificazione i colori non sono nel testo. **Verifica di Claude:** confermato, stesse combinazioni.
**Suggerimento:** domande con dati sufficienti e una sola risposta possibile; test globale "stessa domanda e stesse opzioni → stessa risposta". Tappa 23.

## 2. Scomposizione del Grado 9
**Riga / file:** `grade9`, scomposizione, difficoltà bassa
**Criticità:** Alta
**Problema:** per "18x² + 18x" la risposta attesa è "3x(6x + 6)" o "9x(2x + 2)", non la scomposizione completa "18x(x + 1)". **Verifica di Claude:** "18x(x + 1)" viene rifiutata. È più grave di un caso di forme equivalenti: la soluzione attesa è incompleta.
**Suggerimento:** raccogliere il massimo comun divisore; controllare con un test che la parte tra parentesi non abbia più fattori comuni. Tappa 23.

## 3. Ordine delle soluzioni
**Riga / file:** `grade10`, equazioni biquadratiche (tutte le difficoltà)
**Criticità:** Media
**Problema:** "x = ±5, x = ±1" rifiutata se l'attesa è "x = ±1, x = ±5". **Verifica di Claude:** confermato.
**Suggerimento:** soluzioni in ordine crescente nel generatore e confronto senza ordine per gli insiemi di soluzioni. Tappa 23; regola generale nella Tappa 19.

## 4. Opzioni doppie
**Riga / file:** `src/utils/exerciseGenerators/grade2/numeri.js`, `generateTabellineExercises`
**Criticità:** Alta
**Problema:** "Quanto fa 10 x 1?" con opzioni 10, 13, 9, 10. **Verifica di Claude:** 51 casi su 17.881 scelte multiple nel campione (48 nel report: differenza di campione), tutti nelle tabelline.
**Suggerimento:** distrattori distinti e diversi dalla risposta; test globale su tutti i generatori: opzioni uniche, una sola giusta. Tappa 23.

## 5. Formati di risposta equivalenti
**Riga / file:** `src/utils/answerValidator.js`
**Criticità:** Bassa
**Problema:** "1/2" e "0,5" sono diverse; insiemi e fattorizzazioni dipendono dalla forma attesa. **Verifica di Claude:** confermato (limite già noto, in `PLAN/90-fuori-mvp.md`).
**Suggerimento:** modalità di validazione per famiglia di risposta (numero, frazione, insieme, espressione, scelta multipla, unità), senza un sistema di algebra completo. Tappa 19.

## 6. Soluzioni e flag `correct` nel browser (A01, A02)
**Riga / file:** generatori nel frontend, opzioni `{ id, label, correct }`
**Criticità:** Alta
**Problema:** ogni scelta multipla porta con sé quale opzione è giusta. **Verifica di Claude:** `correct` presente in tutti i 17.881 esercizi a scelta multipla del campione.
**Suggerimento:** formato pubblico degli esercizi con un elenco esplicito dei campi ammessi (niente `answer`, `solution`, `steps`, `correct`) e un test che lo garantisca. Tappa 11.1.

## 7. Progressi tra account (A03)
**Riga / file:** `src/context/AppContext.jsx`, righe 137-220
**Criticità:** Alta
**Problema:** le chiavi del browser non sono legate all'utente; al logout lo stato resta; un utente B senza progressi sul server riceve i dati dell'utente A rimasti nel browser; `hydratingRef` viene impostato ma il salvataggio non lo legge, quindi se il server risponde in più di 1,5 secondi lo stato locale può sovrascrivere quello salvato. **Verifica di Claude:** confermato leggendo il codice. La logica è stata portata dalla versione con Supabase nella Tappa 11 senza correggerla.
**Suggerimento:** stato dell'ospite separato da quello degli utenti; nessun salvataggio finché il caricamento non è finito; dati dell'ospite trasferiti a un account solo con una scelta esplicita. Prove: A → logout → B; server lento; errore di rete durante il primo caricamento. Tappa 11, prima di chiuderla.

## 8. HTML delle domande (A04)
**Riga / file:** `src/pages/WorkspacePage.jsx`, riga 330 (`dangerouslySetInnerHTML`)
**Criticità:** Alta prima dell'importazione degli esercizi esterni
**Problema:** oggi l'HTML lo scrive il codice; con gli esercizi delle AI esterne cambia il confine di fiducia.
**Suggerimento:** formato di importazione con un elenco di tag ammessi (es. `sup`, `sub`, `b`, `br`) e pulizia al salvataggio e alla visualizzazione. Tappe 22 e 11.1.

## 9. Ruolo insegnante autodichiarato (A05)
**Criticità:** Alta prima del rilascio
**Problema e suggerimento:** già noto ([ADR 0008](../ADR/0008-ruoli-studente-insegnante.md)); approvazione o codice di invito prima di rendere disponibili le soluzioni. Tappa 17.

## 10. Archivio (A06 e sezione 7)
**Criticità:** Media
**Problema:** da chiarire prima di implementare: identità comune tra esercizi interni ed esterni; come convivono due versioni matematiche dello stesso modello con l'indice unico; id della singola presentazione all'utente distinto dall'identità; schede in corso separate da archivio e storico; differenza tra database spento (i generatori lavorano) e server spento (dopo la Tappa 11.1 non lavora niente). **Verifica di Claude:** l'ultimo punto corregge una frase imprecisa dell'[ADR 0014](../ADR/0014-archivio-ibrido-degli-esercizi.md).
**Suggerimento:** regole scritte nelle Tappe 18, 19 e 22 prima di implementare; ADR 0014 precisato.

## 11. Tutor (A07)
**Criticità:** Media
**Suggerimento:** test avversariali (studente che chiede la soluzione in modi diversi) e una risposta di ripiego fissa; il filtro sul testo non è una garanzia. Tappa 12.

## 12. Centro Ripasso (A09)
**Criticità:** Media
**Suggerimento:** anche la sfida del Centro Ripasso passa dal server, con le stesse regole. Tappa 11.1.

---

## Testo originale del report

> Riportato come consegnato dallo sviluppatore; solo le tabelle sono state convertite in Markdown.

**Clear-Math — Report di rilettura e verifica tecnica**
Data: 17 dicembre 2026 · Repository: MindrasEugen/Clear-Math · Branch: main · Commit analizzato: 1ae6984127fb8b52f24bcbf1c9036b710da25b06 · Sviluppatore: M.E.T. · Modalità: analisi in sola lettura.

### 1. Stato del progetto

| Indicatore | Risultato |
|---|---|
| File acquisiti | 273 |
| Gradi scolastici | 13 |
| Argomenti | 182 |
| Combinazioni argomento × difficoltà | 546 |
| ADR | 15 |
| Tappe completate | 4 su 23 |
| Tappe parziali o in corso | 4 |
| Test frontend superati secondo gli audit | 295 |
| Test backend superati secondo gli audit | 22 |

Il curriculum e i generatori coprono tutti i 13 gradi e i 182 argomenti registrati nel progetto. Questa verifica riguarda la copertura del curriculum interno, non una certificazione indipendente di conformità al programma ministeriale.

La varietà degli enunciati e la correzione degli accenti risultano completate per i gradi 1–5, con ulteriore lavoro previsto per i gradi 6–13. La Tappa 10 (validatore più tollerante) è completata; la Tappa 11 è in corso, con la componente locale dichiarata funzionante e il collegamento al database online ancora da completare.

### 2. Architettura attuale

| Componente | Tecnologia e stato |
|---|---|
| Frontend | React 18, Vite 5, React Router 6, Bootstrap 5 |
| Stato | Context API, localStorage |
| Backend | Node 24, Express 5 |
| Autenticazione | Better Auth, sessioni tramite cookie |
| Database locale | PostgreSQL in Docker |
| ORM | Prisma 7 |
| Database online | Supabase Postgres; collegamento da completare |
| Validazione | Zod per i payload; validatore delle risposte matematiche |
| PDF | jsPDF |
| Test | Vitest e Supertest |
| AI | Mistral e LangChain, ancora pianificati |

Il precedente Supabase Auth è stato sostituito da Better Auth. Il backend gestisce registrazione, login, ruoli e progressi; l'accesso al database è mediato da Prisma.

Modelli Prisma presenti: User, Session, Account, Verification, Progress. Le migrazioni includono la RLS senza policy per le tabelle dell'applicazione e la tabella delle migrazioni. L'archivio degli esercizi e lo storico individuale non sono ancora implementati.

Le rotte esistenti comprendono /api/auth, /api/health, /api/me, /api/teacher/status e GET/PUT /api/progress. La generazione delle schede, la verifica delle risposte e la sfida del Centro Ripasso risiedono ancora nel frontend.

### 3. Decisioni architetturali relative all'archivio

Le seguenti ADR sono state accettate e documentate, ma non ancora implementate:
- ADR 0013: identità su tre livelli: templateKey, instanceFingerprint e contentHash. Parametri canonici, versione del modello e famiglia di ragionamento.
- ADR 0014: archivio ibrido, popolamento bilanciato per copertura didattica, storico minimo e monitoraggio permanente. Ritiro degli esercizi obsoleti anziché cancellazione.
- ADR 0015: popolamento iniziale mediante lotti di esercizi originali prodotti da AI esterne, verificati integralmente e approvati prima dell'importazione.

Lo scopo dell'archivio è aumentare la varietà didattica, non ridurre il costo della generazione. La distinzione fra identità matematica e contenuto presentato consente di correggere i testi senza perdere lo storico.

### 4. Verifica indipendente dei generatori

È stato effettuato un campionamento di 2.000 esercizi per ciascuna delle 546 combinazioni argomento × difficoltà, utilizzando i generatori JavaScript del commit analizzato. Totale generato: 1.092.000 esercizi per campionamento.

Il confronto delle istanze considera domanda, tipo, risposta e insieme ordinato delle etichette delle opzioni. Si tratta di una stima empirica, non di un'enumerazione esaustiva delle combinazioni possibili. Alcuni generatori dei gradi 6 e 8 utilizzano ancora Math.random, pertanto il campione non è integralmente riproducibile con il solo seed.

| Esercizi differenti su 2.000 | Combinazioni | Percentuale |
|---|---|---|
| Fino a 20 | 121 | 22,16% |
| Da 21 a 100 | 116 | 21,25% |
| Da 101 a 500 | 117 | 21,43% |
| Oltre 500 | 192 | 35,16% |
| Totale | 546 | 100% |

Il 43,41% delle combinazioni ha prodotto non più di 100 esercizi differenti. I risultati confermano sostanzialmente i dati dell'audit precedente.

Tutte le combinazioni hanno restituito il numero richiesto di esercizi senza eccezioni. Il controllo di auto-coerenza del validatore non ha riscontrato risposte attese rifiutate dal validatore stesso. Questo non dimostra che tutte le soluzioni siano matematicamente corrette: la verifica della risposta attesa contro se stessa non è una dimostrazione indipendente della soluzione.

### 5. Criticità didattiche rilevate

**5.1 — Domande insufficientemente determinate (priorità alta).** Sono emerse 10 combinazioni argomento × difficoltà in cui domande identiche e uguali opzioni possono essere associate a risposte attese differenti.

| Grado | Argomento | Difficoltà | Evidenza |
|---|---|---|---|
| 1 | Conteggio | Media | "Completa: 7, ___" può attendere sequenze di lunghezze differenti |
| 1 | Orientamento | Bassa | Posizione relativa scelta casualmente ma non descritta né rappresentata |
| 1 | Forme | Media | "Quale forma ha 4 lati?" può attendere quadrato o rettangolo |
| 1 | Forme | Alta | Colore e numero di lati non identificano univocamente una figura |
| 1 | Classificazione | Bassa | Il testo elenca gli oggetti ma non ne comunica i colori necessari per rispondere |
| 2 | Figure piane | Alta | "Ho 4 lati e 4 angoli" ammette più figure |
| 9 | Scomposizione | Bassa | Stesso polinomio, fattorizzazioni equivalenti con fattori comuni differenti |
| 10 | Equazioni biquadratiche | Bassa | Insieme di soluzioni presentato in ordine differente |
| 10 | Equazioni biquadratiche | Media | Insieme di soluzioni presentato in ordine differente |
| 10 | Equazioni biquadratiche | Alta | Insieme di soluzioni presentato in ordine differente |

Le anomalie vanno distinte: nei gradi 1–2 mancano dati o condizioni che rendano la risposta univoca; nei gradi 9–10 si tratta principalmente di equivalenza matematica, istruzioni sulla forma richiesta o ordinamento delle risposte.

Riferimenti al codice: src/utils/exerciseGenerators/grade1/numeri.js, righe 132–140; src/utils/exerciseGenerators/grade1/spazio_e_figure.js, righe 43–59 e 333–359; src/utils/exerciseGenerators/grade1/relazioni_e_funzioni.js, righe 42–58.

Proposta: aggiungere controlli sulla sufficienza dei dati, unicità della soluzione quando richiesta, ammissibilità delle forme equivalenti e coerenza didattica. Integrare le correzioni nelle Tappe 04, 19 e 20.

**5.2 — Opzioni duplicate nelle scelte multiple (priorità alta).** Nel campione normalizzato sono stati riscontrati 48 esercizi con etichette di risposta duplicate. Esempio: "Quanto fa 2 × 2?" con opzioni 4, 5, 3, 4; una delle due opzioni 4 è marcata come corretta e l'altra come errata. Riferimento: src/utils/exerciseGenerators/grade2/numeri.js, funzione generateTabellineExercises, righe 732–745. I distrattori sono generati senza una verifica completa dell'unicità.

Proposta: generare opzioni distinte, escludere la risposta corretta dall'insieme dei distrattori, verificare la presenza di una sola opzione corretta nelle domande a risposta singola e aggiungere un test globale sui generatori. I 48 casi sono occorrenze del campione, non 48 bug distinti.

**5.3 — Formati di risposta equivalenti.** Il validatore confronta rappresentazioni normalizzate e tollera diverse varianti sintattiche, ma non esegue un confronto simbolico generale. Esempi: 1/2 e 0,5 non vengono automaticamente riconosciuti come equivalenti; un insieme di soluzioni ordinato diversamente può essere rifiutato; una fattorizzazione diversa ma matematicamente equivalente può essere rifiutata, a seconda della forma attesa.

Proposta: definire le modalità di validazione per famiglia di risposta (numero, frazione, insieme, espressione, scelta multipla, unità). Non è necessario introdurre subito un sistema di algebra simbolica completo.

### 6. Criticità architetturali e di sicurezza

| ID | Priorità proposta | Criticità | Azione suggerita |
|---|---|---|---|
| A01 | Alta | Soluzioni presenti nel browser | Completare Tappa 11.1; spostare generazione e verifica al server |
| A02 | Alta | Opzioni contengono il flag correct | Definire un DTO pubblico con lista esplicita di campi ammessi; non inviare answer, solution, steps o flag correct agli studenti |
| A03 | Alta | Stato locale condiviso tra account | Separare ospite e utenti autenticati, bloccare i salvataggi durante l'idratazione, verificare le transizioni tra account |
| A04 | Alta prima dell'importazione | HTML delle domande inserito direttamente nel DOM | Definire un formato sicuro e sanitizzare tramite allowlist, preservando la notazione matematica |
| A05 | Alta prima del rilascio | Ruolo insegnante autodichiarato | Introdurre approvazione o codice di invito prima di rendere disponibili le soluzioni riservate |
| A06 | Media | Identità degli esercizi esterni e interni non ancora unificata | Definire deduplicazione trasversale e canonicalizzazione prima dell'importazione |
| A07 | Media | Promessa del tutor di non rivelare la soluzione | Integrare controlli, test avversariali e fallback deterministico; non considerare il solo filtro testuale una garanzia |
| A08 | Media | Identificativi instabili e RNG globale | Completare Tappa 19: identificativi canonici, casualità riproducibile, versionamento |
| A09 | Media | Centro Ripasso usa logica client separata | Includerlo nella migrazione server se vale anche per le sfide la regola di non inviare le soluzioni |

**A03 — Dettaglio sincronizzazione dei progressi.** File: src/context/AppContext.jsx, in particolare righe 137–220. L'applicazione usa chiavi localStorage non associate all'identità dell'utente. Al logout viene azzerato il riferimento di idratazione, ma lo stato non è separato per account. Se un secondo utente, senza progressi preesistenti, accede dallo stesso browser, il flusso può importare i dati locali del primo nel nuovo account. Inoltre hydratingRef viene impostato, ma non è consultato dal blocco di salvataggio debounced. Rischio rilevato tramite lettura statica, non riprodotto end-to-end.

Test di accettazione suggeriti: accesso A → salvataggio → logout → accesso B su stesso dispositivo; accesso B senza progressi: nessuna importazione automatica dei dati di A; lettura cloud lenta: nessun PUT prematuro; errore di rete durante la prima idratazione, cambio utente e ripristino della connessione; migrazione dei dati dell'ospite solo con una scelta esplicita e senza trasferimenti tra account.

**A04 — Contenuti esterni e rendering HTML.** File: src/pages/WorkspacePage.jsx, riga 330. Il rendering utilizza dangerouslySetInnerHTML. Con generatori interni il contenuto è costruito dal codice; con l'introduzione di esercizi esterni cambia il confine di fiducia. Il formato di importazione deve impedire dati HTML non autorizzati, preservando simboli, esponenti e altri elementi necessari alla matematica.

### 7. Archivio degli esercizi: punti da consolidare prima dell'implementazione

- Distinguere identità matematica, versione del contenuto e identificativo della singola presentazione dell'esercizio all'utente.
- Stabilire come una nuova versione matematica del modello conviva con la versione precedente: l'indice unico sulla fingerprint e il ritiro delle vecchie righe richiedono una regola coerente di versionamento.
- Separare l'identità delle istanze dalla deduplicazione didattica tra esercizi equivalenti.
- Definire il trattamento delle domande esterne che non dispongono dei parametri canonici dei generatori.
- Non importare esercizi con dati insufficienti, risposte ambigue, soluzioni non verificate o opzioni duplicate.
- Mantenere separati archivio globale, storico individuale e schede in corso.
- Chiarire la differenza tra indisponibilità del database e indisponibilità del backend: i generatori server-side possono operare senza archivio, ma non senza backend raggiungibile.
- Verificare che suggerimenti, opzioni e metadati pubblici non contengano accidentalmente la soluzione.
- Misurare la copertura didattica con famiglie, modelli e collisioni, non solo il numero totale di righe.

### 8. Ordine di sviluppo

| Fase | Tappe | Obiettivo |
|---|---|---|
| 1. Fondamenta sicure | 11 → 11.1 → 19 | Backend online, esercizi e verifiche sul server, identità stabile |
| 2. Qualità didattica | 20 → 04/05 → 18 → 22 → 21 | Misurazione, arricchimento per grado, archivio, importazione verificata, storico |
| 3. Esperienza utente | 16 → 13 → 14 | Centro Ripasso, design system e interfaccia |
| 4. AI e insegnanti | 12 → 17 | Tutor, assistente per insegnanti e banca degli esercizi |

Le tappe 06–09 e 15 rimangono da collocare secondo le dipendenze operative già previste. Si suggerisce di integrare le criticità di questo report nelle tappe esistenti, senza aggiungere nuove macrofunzionalità prima della chiusura delle fondamenta.

### 9. Attività consigliate all'agente

1. Riprodurre le anomalie didattiche indicate con test mirati e semi controllati.
2. Correggere le domande non determinabili e i distrattori duplicati.
3. Definire il contratto pubblico delle API per gli esercizi, includendo test che impediscano l'esposizione delle soluzioni e dei flag di correttezza.
4. Verificare l'isolamento tra account e le condizioni di concorrenza della sincronizzazione.
5. Formalizzare la compatibilità tra identità stabile, revisioni e importazioni esterne.
6. Integrare controlli di qualità e copertura nella preparazione dei lotti.
7. Definire criteri di accettazione dell'archivio prima del popolamento, con test di idempotenza, integrità, sicurezza e regressione.

### 10. Fonti e limiti della verifica

Fonti primarie: snapshot della repository al commit indicato, README, PLAN/01-stato-attuale.md, PLAN/02-tappe.md, PLAN/91-prossimo-passo.md, Tappe 11–22, ADR 0008–0015, audit del 17 dicembre 2026, sorgenti frontend e backend, schema Prisma e migrazioni.

Sono stati acquisiti tutti i 273 file; la lettura ha combinato ispezione strutturale, analisi mirata del sorgente e campionamento indipendente dei generatori. Non è stata una revisione manuale esaustiva di ogni singola riga. I 317 test verdi, la build riuscita, i sette avvisi di lint e gli avvisi sulle dipendenze sono dati degli audit del progetto; non sono stati rieseguiti in questa sessione. Non sono stati verificati direttamente il database online, il deployment o la conformità normativa del progetto.

Nessuna modifica alla repository, alla documentazione ufficiale o al database è stata effettuata.
