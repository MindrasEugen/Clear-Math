# Piano di Sviluppo - Clear-Math

**Obiettivo:** Applicazione educativa che copra il programma nazionale di matematica italiano per i gradi 1-13 (Indicazioni Nazionali MIM, Quadri INVALSI): genera esercizi personalizzati, dà feedback immediato, traccia i progressi dello studente.

Per lo storico dettagliato dello sviluppo (task completati, bug trovati e come sono stati risolti), vedi **[CHANGELOG.md](./CHANGELOG.md)**.

---

## 📊 Stato Attuale

**Curriculum e generatori di esercizi: completi per tutti e 13 i gradi**, sui 4 nuclei fondanti (Numeri, Spazio e Figure, Relazioni e Funzioni, Dati e Previsioni) — Primaria (1-5), Secondaria I Grado (6-8), Secondaria II Grado (9-13, incluso il Grado 13 di Analisi Matematica). Il programma ministeriale è coperto al 100%.

Funzionalità applicative:
- Navigazione tra gradi e nuclei, selezione argomenti e difficoltà (`GradeSelector`, `Sidebar`, `DashboardPage`)
- Generazione ed esecuzione schede in Area di Lavoro (`WorkspacePage`), con verifica risposte e feedback visivo
- Esportazione PDF della scheda (`pdfService.js`, jsPDF)
- Progressi persistiti in `localStorage` via `AppContext.jsx` (risposte, statistiche giornaliere/totali), mostrati nel Centro di Ripasso (`ReviewPage`)
- **Login opzionale con Supabase Auth** (email/password) e sync cloud dei progressi per chi si registra — chi non fa login continua a usare solo `localStorage` come prima (vedi sezione "Login e Sync Cloud" sotto)
- Test automatici (Vitest) su generatori, validatore risposte, RNG e mapping cloud; lint (ESLint) configurato

### Struttura del progetto (reale)
```
src/
├── components/       # UI: common/, exercise/, navigation/, GradeSelector, Header, Sidebar, ...
├── pages/            # DashboardPage, WorkspacePage, ReviewPage
├── context/          # AppContext.jsx — unica fonte di stato (grado, argomenti, risposte, progressi)
├── data/curriculum/  # grade1/ ... grade13/, ognuna con i 4 nuclei + index.js
├── utils/
│   ├── exerciseGenerators/  # grade1/ ... grade13/, stesso schema di curriculum/
│   ├── validators/
│   ├── answerValidator.js
│   └── random.js            # RNG con seed per sessione (vedi CHANGELOG)
├── services/{pdfService,supabaseClient}.js
├── pages/{Login,Signup,ResetPassword}Page.jsx
└── types/index.d.ts
```
Nessun routing "a pagine protette": tutte le route restano accessibili loggati o no. Persistenza: `localStorage` sempre; sync cloud opzionale via Supabase per chi è loggato (vedi sotto).

### Stack tecnico
React 18 + Vite, CSS/Bootstrap per lo stile, jsPDF per l'export, Vitest per i test, ESLint per il lint. Backend: Supabase (Auth + Postgres), tabelle con prefisso `AAA1_`.

---

## 🔐 Login e Sync Cloud (Supabase Auth)

Implementato il 2026-09-02. Riepilogo:
- Login opzionale, solo email/password. Senza account: tutto come prima (`localStorage`). Con account: al login lo stato cloud (se esiste) sovrascrive quello locale; al primo login viene creato dai dati locali correnti. Salvataggio verso Supabase debounced (1500ms), "ultimo salvataggio vince" tra dispositivi.
- Tabella `AAA1_user_progress` (RLS per utente via `auth.uid()`).
- **Per testare in locale**: copiare `.env.example` in `.env` (già gitignored) e valorizzare `VITE_SUPABASE_ANON_KEY` (le credenziali del progetto non sono documentate qui — chiedere all'amministratore del progetto). Senza `.env` l'app funziona comunque, solo senza login.
- **Nota**: "Confirm email" è attivo di default — dopo la registrazione serve confermare via email prima di poter accedere. Scelta confermata dall'utente, resta così.

---

## 🔧 Punti aperti noti (non bloccanti)

- **Sfida Rapida** e **Consigli di Studio** nel Centro di Ripasso restano generici, non adattati al grado selezionato — scelta esplicita dell'utente finora, non un difetto da correggere di default.
- **PDF**: i simboli matematici non-ASCII (√, π, ∪, ecc.) vengono convertiti in trascrizione testuale (`sanitizeForPdf`) perché il font standard di jsPDF non li supporta. Per una resa migliore coi simboli via via più numerosi nei gradi 9-13 (≤, ≥, ∞, Δ, lettere greche, integrali), valutare l'embedding di un font Unicode in jsPDF.
- Confronto risposte in `answerValidator.js` è normalizzato ma esatto: non gestisce equivalenze semantiche (es. "1/2" vs "0.5").
- Icone dei topic riviste e corrette il 2026-09-02 (vedi CHANGELOG) — nessun problema noto residuo.

## 📌 Prossimi passi (da fare in una sessione futura, non ancora avviati)

### 1. Varietà degli esercizi generati (stesso quesito, cambiano solo i numeri)
Segnalato dall'utente il 2026-09-02: su più esercizi dello stesso argomento, il testo del quesito è praticamente identico — cambiano solo i valori numerici, non la forma della domanda.

**Causa**: i generatori procedurali (`src/utils/exerciseGenerators/gradeN/*.js`) hanno un solo template di enunciato per topic/difficoltà; la funzione sceglie valori casuali ma la struttura della domanda resta fissa.

**Fix necessario**: per ogni topic, definire più varianti di enunciato/tipo di richiesta tra cui scegliere casualmente ad ogni generazione (non solo valori diversi nello stesso schema) — es. per un topic su equazioni di primo grado: a volte chiedere di risolvere, a volte di verificare se un valore dato è soluzione, a volte un problema contestualizzato che porta alla stessa equazione.

**Scope**: tocca i generatori di tutti i 13 gradi × 4 nuclei — lavoro sostanzioso ma è un pattern già esistente da estendere (aggiungere varianti), non un nuovo pattern architetturale.

**Strategia di esecuzione (decisa dall'utente, 2026-09-02)**: NON un blocco unico. Un grado alla volta, partendo dal Grado 1 e risalendo in ordine verso i gradi più alti — mai più di un grado per iterazione. Ogni grado va delegato a Vibe con una specifica precisa per topic e verificato (build/test + controllo qualità dei quesiti) prima di passare al successivo, così il pattern di varianti si affina progressivamente invece di essere applicato alla cieca su tutto. Per i gradi più alti/complessi (Secondaria II Grado, dove i topic sono meno numerosi ma più articolati, es. Analisi Matematica al Grado 13), prevedere un'ulteriore suddivisione per singolo argomento/nucleo all'interno dello stesso grado, invece di trattare l'intero grado come un'unica delega.

### 2. Numero di esercizi per scheda: range totale per fascia scolastica, indipendente dagli argomenti scelti — **PRIMO in lista, quick win**
**Bug attuale verificato**: `src/components/Sidebar.jsx` e `src/pages/DashboardPage.jsx` duplicano una logica che genera **6 esercizi fissi per argomento** (`const count = 6`), ignorando del tutto `BASE_EXERCISE_COUNT`/`MIN_TOTAL_EXERCISES` già presenti in `src/data/constants.js` ma mai usati. Il totale cresce quindi linearmente con gli argomenti selezionati, senza alcun tetto.

**Decisione aggiornata (2026-09-02)**: il range 20-30 originariamente proposto va bene per la Secondaria di Secondo Grado, ma non ha senso applicarlo identico a un bambino di prima elementare. Range differenziato per fascia scolastica (numeri di partenza ragionevoli, da affinare in fase di implementazione/test con utenti reali, non valori definitivi):

| Fascia | Gradi | Range totale esercizi |
|---|---|---|
| Primaria | 1-5 | 10-15 |
| Secondaria I Grado | 6-8 | 15-22 |
| Secondaria II Grado | 9-13 | 20-30 |

**Fix progettato (algoritmo pronto, da adattare al range per fascia)**:
- Sostituire la singola coppia `MIN_TOTAL_EXERCISES`/`MAX_TOTAL_EXERCISES` con una funzione (es. `getExerciseRangeForGrade(grade)` in `src/data/constants.js`) che ritorna `{ min, max }` in base alla fascia scolastica del grado (usare la stessa suddivisione 1-5/6-8/9-13 già presente nel curriculum).
- Nuova utility `src/utils/worksheetPlanner.js` con `computeExerciseCounts(topicIds, topicDiffs, globalDiff, grade)`: calcola il conteggio "naturale" per argomento da `BASE_EXERCISE_COUNT` in base alla difficoltà, somma il totale; recupera `{min, max}` per il grado corrente; se il naturale rientra già nel range lo mantiene inalterato (preservando le proporzioni per difficoltà); altrimenti scala proporzionalmente al target più vicino (min o max) con un minimo di 1 esercizio per argomento, correggendo lo scarto di arrotondamento a scorrimento sugli argomenti.
- Sostituire la logica duplicata in `Sidebar.jsx` e `DashboardPage.jsx` con una chiamata a questa utility (elimina anche la duplicazione).

**Scope**: contenuto (3-4 file), applica pattern esistenti, nessuna nuova dipendenza — delegabile a Vibe con la spec sopra. Confermato dall'utente come primo task da affrontare nella prossima sessione.

## 🗺️ Direzioni future (non ancora avviate)

- **Integrazione AI** (es. tutor/hints nell'app): idea dell'utente, esplicitamente rimandata — non ancora scope attivo. Prevista come funzionalità riservata a un futuro piano a pagamento (non gratuita), quindi andrà pianificata insieme a un sistema di distinzione utenti paganti/gratuiti quando diventerà scope attivo.

---

## 📜 Riferimenti

- [Programma_Matematica_Italia_Gradi_1_13.md](./Programma_Matematica_Italia_Gradi_1_13.md) — programma ministeriale completo, dettagliato per grado e nucleo
- [CHANGELOG.md](./CHANGELOG.md) — storico dello sviluppo
- [Indicazioni Nazionali MIM](https://www.miur.gov.it/) · [Quadri di Riferimento INVALSI](https://www.invalsi.it/)

---

**Ultimo aggiornamento:** 2026-09-02
