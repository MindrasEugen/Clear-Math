# Clear-Math — Matematica per i Gradi 1-13

> React 18 · Vite 5 · Bootstrap 5 · jsPDF · Supabase (login opzionale)

Clear-Math è un'app web educativa che copre l'intero **programma nazionale di matematica italiano**, dalla prima elementare alla quinta superiore (Gradi 1-13), seguendo le **Indicazioni Nazionali del MIM** e i **Quadri di riferimento INVALSI**.

Lo studente sceglie grado, argomenti e difficoltà: l'app genera una scheda di esercizi sempre diversa, verifica le risposte, salva i progressi e permette di scaricare la scheda in PDF.

## Funzionalità

- **13 gradi, 4 nuclei fondanti**: Numeri, Spazio e figure, Relazioni e funzioni, Dati e previsioni (Grado 13: Analisi matematica).
- **Esercizi generati al momento**, con numeri casuali e 3 livelli di difficoltà (Basso, Medio, Avanzato) per argomento.
- **Più forme di domanda** per lo stesso argomento (Gradi 1-4; gli altri gradi sono in lavorazione).
- **Area di Lavoro**: risoluzione della scheda, verifica delle risposte con feedback immediato, barra di avanzamento.
- **Centro di Ripasso**: sfida quotidiana e statistiche dei progressi.
- **Esportazione PDF** della scheda (domande, scelte multiple, risposte).
- **Progressi salvati** nel browser (`localStorage`) anche senza account.
- **Login opzionale** (email e password, Supabase Auth) per sincronizzare i progressi tra dispositivi.

## Tecnologie

| Area | Strumento |
|---|---|
| Interfaccia | React 18, React Router 6, Bootstrap 5.3 + react-bootstrap |
| Build | Vite 5 |
| Stato | Context API (`AppContext`, `AuthContext`) |
| PDF | jsPDF |
| Login e cloud | Supabase Auth + Postgres (tabella `AAA1_user_progress`, Row Level Security) |
| Qualità | Vitest (test), ESLint 9 (lint) |
| Font e icone | Quicksand, Lexend (adatto a chi ha DSA), Material Symbols, Remix Icon |

## Avvio in locale

Prerequisiti: Node.js 18+ e [pnpm](https://pnpm.io/).

```bash
pnpm install
pnpm dev
```

L'app si apre su `http://localhost:3000`.

### Login e sync cloud (facoltativo)

Senza configurazione l'app funziona già, con i progressi salvati solo nel browser. Per attivare il login:

1. copiare `.env.example` in `.env` (già escluso da git);
2. inserire `VITE_SUPABASE_URL` e `VITE_SUPABASE_ANON_KEY` del progetto Supabase;
3. creare la tabella con `supabase/schema/AAA1_user_progress.sql`.

Dopo la registrazione bisogna confermare l'indirizzo email prima di poter accedere.

## Comandi

| Comando | Cosa fa |
|---|---|
| `pnpm dev` | server di sviluppo |
| `pnpm build` | build di produzione in `dist/` |
| `pnpm preview` | anteprima della build |
| `pnpm test` | esegue i test una volta |
| `pnpm test:watch` | test in modalità watch |
| `pnpm lint` / `pnpm lint:fix` | controllo (e correzione automatica) con ESLint |

## Struttura del progetto

```
src/
├── App.jsx                 # rotte: /, /dashboard, /workspace, /review, /login, /signup, /reset-password
├── main.jsx
├── components/             # Header, Sidebar, Footer, Layout, AuthLayout, GradeSelector,
│   │                       # TopicCard, DifficultySelector, TopicDifficultySelector
│   ├── common/             # Button, Card, Modal
│   └── navigation/         # Breadcrumb
├── pages/                  # Dashboard, Workspace, Review, Login, Signup, ResetPassword
├── context/
│   ├── AppContext.jsx      # grado, argomenti, esercizi, risposte, progressi
│   └── AuthContext.jsx     # sessione Supabase
├── data/
│   ├── constants.js        # difficoltà, numero di esercizi per grado
│   └── curriculum/         # grade1/ ... grade13/: un file per nucleo + index.js
├── utils/
│   ├── exerciseGenerators/ # grade1/ ... grade13/: stesso schema del curriculum
│   ├── answerValidator.js  # confronto tra risposta dello studente e risposta attesa
│   ├── worksheetPlanner.js # quanti esercizi per argomento
│   ├── cloudProgressMapper.js
│   └── random.js           # numeri casuali con seed
├── services/
│   ├── pdfService.js       # esportazione PDF
│   └── supabaseClient.js
├── styles/index.css        # variabili CSS e stili personalizzati
└── types/index.d.ts
supabase/schema/            # SQL della tabella dei progressi
```

## Come si usa

1. Scegli il **grado** dalla barra laterale.
2. Seleziona uno o più **argomenti** e la **difficoltà** di ciascuno.
3. Genera la scheda e risolvila nell'**Area di Lavoro**.
4. Premi **Verifica Risposte** per il feedback.
5. Scarica la scheda in **PDF** o controlla i progressi nel **Centro di Ripasso**.

## Design e accessibilità

- Font Lexend per il testo, pensato per la leggibilità e per chi ha DSA.
- Contrasto dei colori secondo WCAG AA.
- Colori principali in `src/styles/index.css` (variabili `--cm-*`).

## Stato del progetto e documentazione

- **[PLAN/](PLAN/01-stato-attuale.md)** — stato attuale, tappe e prossimo passo.
- **[ADR/](ADR/README.md)** — decisioni architetturali e il loro perché.
- **[audit/](audit/)** — report dei controlli sul codice.
- **[CHANGELOG.md](CHANGELOG.md)** — storico dettagliato dello sviluppo.
- **[Programma_Matematica_Italia_Gradi_1_13.md](Programma_Matematica_Italia_Gradi_1_13.md)** — programma ministeriale per grado e nucleo.

Limiti noti: le risposte sono confrontate in modo esatto (dopo la normalizzazione), quindi "1/2" e "0.5" sono considerate diverse; nel PDF alcuni simboli matematici (√, π, ∞…) sono scritti a parole.

## Licenza

MIT — vedi [LICENSE](LICENSE).
