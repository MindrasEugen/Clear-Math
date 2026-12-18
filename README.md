# Clear-Math — Matematica per i Gradi 1-13

> React 18 · Vite 5 · Bootstrap 5 · jsPDF · Express 5 · Better Auth · Prisma 7 · Postgres

Clear-Math è un'app web educativa che copre l'intero **programma nazionale di matematica italiano**, dalla prima elementare alla quinta superiore (Gradi 1-13), seguendo le **Indicazioni Nazionali del MIM** e i **Quadri di riferimento INVALSI**.

Lo studente sceglie grado, argomenti e difficoltà: l'app genera una scheda di esercizi sempre diversa, verifica le risposte, salva i progressi e permette di scaricare la scheda in PDF.

## Funzionalità

- **13 gradi, 4 nuclei fondanti**: Numeri, Spazio e figure, Relazioni e funzioni, Dati e previsioni (Grado 13: Analisi matematica).
- **Esercizi generati al momento**, con numeri casuali e 3 livelli di difficoltà (Basso, Medio, Avanzato) per argomento.
- **Più forme di domanda** per lo stesso argomento (Gradi 1-5; gli altri gradi sono in lavorazione).
- **Area di Lavoro**: risoluzione della scheda, verifica delle risposte con feedback immediato, barra di avanzamento.
- **Centro di Ripasso**: sfida quotidiana e statistiche dei progressi.
- **Esportazione PDF** della scheda (domande, scelte multiple, risposte).
- **Progressi salvati** nel browser (`localStorage`) anche senza account.
- **Account facoltativo** (email e password) con due ruoli, **studente** e **insegnante**: alla registrazione si indicano ruolo ed età; sotto i 14 anni serve la conferma di un genitore. Con l'account i progressi si salvano sul server e si ritrovano su ogni dispositivo.

## Tecnologie

| Area | Strumento |
|---|---|
| Interfaccia | React 18, React Router 6, Bootstrap 5.3 + react-bootstrap |
| Build | Vite 5 |
| Stato | Context API (`AppContext`, `AuthContext`) |
| PDF | jsPDF |
| Server | Node 24 + Express 5 (cartella `server/`) |
| Login | Better Auth (email e password, sessione in un cookie) |
| Database | Postgres con Prisma 7: Docker in locale, Supabase (schema `aaa1`) online |
| Qualità | Vitest e Supertest (test), ESLint 9 (lint) |
| Font e icone | Quicksand, Lexend (adatto a chi ha DSA), Material Symbols, Remix Icon |

## Avvio in locale

Prerequisiti: Node.js 24+, [pnpm](https://pnpm.io/) e, per il server, Docker Desktop.

### Solo il frontend (senza account)

```bash
pnpm install
pnpm dev
```

L'app si apre su `http://localhost:3000` e funziona già: i progressi restano nel browser. Login e registrazione
mostrano "servizio non raggiungibile" finché il server non è acceso.

### Con il server (account e progressi salvati)

In un secondo terminale, nella cartella `server/`:

```bash
pnpm install
cp .env.example .env      # poi scegli le due password del Postgres locale e il segreto (istruzioni nel file)
pnpm db:up                # avvia Postgres in Docker (porta 54331)
pnpm db:migrate           # crea le tabelle nel database locale
pnpm dev                  # server su http://localhost:4000
```

Vite inoltra le chiamate `/api` al server (proxy in `vite.config.js`), quindi il frontend non ha bisogno di
variabili d'ambiente. Nessun segreto sta nel frontend.

Online le tabelle stanno nello schema `aaa1` del progetto Supabase, con il prefisso `AAA1_clearmath_`. Le
migrazioni si applicano lì con `pnpm db:deploy`, dopo aver impostato gli indirizzi di Supabase al posto di quelli
locali (mai `pnpm db:migrate` su Supabase: il comando si rifiuta se l'indirizzo non è locale).

## Comandi

| Comando | Cosa fa |
|---|---|
| `pnpm dev` | server di sviluppo |
| `pnpm build` | build di produzione in `dist/` |
| `pnpm preview` | anteprima della build |
| `pnpm test` | esegue i test una volta |
| `pnpm test:watch` | test in modalità watch |
| `pnpm lint` / `pnpm lint:fix` | controllo (e correzione automatica) con ESLint |

Nella cartella `server/`:

| Comando | Cosa fa |
|---|---|
| `pnpm dev` | server Express con riavvio automatico |
| `pnpm test` | test del server sul database `clearmath_test` (Docker) |
| `pnpm lint` | ESLint del server |
| `pnpm db:up` | avvia il Postgres locale in Docker |
| `pnpm db:migrate` | nuova migrazione sul database locale (solo sviluppo) |
| `pnpm db:deploy` | applica le migrazioni esistenti (Supabase) |

## Struttura del progetto

```
src/
├── App.jsx                 # rotte: /, /dashboard, /workspace, /review, /login, /signup
├── main.jsx
├── components/             # Header, Sidebar, Footer, Layout, AuthLayout, GradeSelector,
│   │                       # TopicCard, DifficultySelector, TopicDifficultySelector
│   ├── common/             # Button, Card, Modal
│   └── navigation/         # Breadcrumb
├── pages/                  # Dashboard, Workspace, Review, Login, Signup
├── context/
│   ├── AppContext.jsx      # grado, argomenti, esercizi, risposte, progressi
│   └── AuthContext.jsx     # sessione Better Auth (utente con ruolo ed età)
├── data/
│   ├── constants.js        # difficoltà, numero di esercizi per grado
│   └── curriculum/         # grade1/ ... grade13/: un file per nucleo + index.js
├── utils/
│   ├── worksheetPlanner.js # quanti esercizi per argomento
│   ├── sanitizeHtml.js     # pulizia dell'HTML delle domande (stessa logica del server)
│   ├── progressStorage.js  # progressi salvati nel browser (ospite e account)
│   └── cloudProgressMapper.js
├── services/
│   ├── pdfService.js       # esportazione PDF
│   ├── authClient.js       # client di Better Auth
│   ├── worksheetService.js # schede e sfide: generate e controllate dal server
│   └── progressService.js  # GET/PUT /api/progress
├── styles/index.css        # variabili CSS e stili personalizzati
└── types/index.d.ts
server/
├── prisma/                 # schema.prisma e migrazioni (tabelle AAA1_clearmath_*)
├── src/
│   ├── app.js              # Express: cors, Better Auth su /api/auth, rotte, 404, errori
│   ├── lib/auth.js         # Better Auth: ruolo, età, conferma del genitore
│   ├── exercises/          # generatori (grade1/ ... grade13/), validatore, random con seed,
│   │                       # formato pubblico senza risposte, pulizia dell'HTML
│   ├── data/topics.js      # argomenti validi per grado
│   ├── middleware/         # requireLogin (401), optionalLogin, requireRole (403),
│   │                       # rateLimit (429), notFound, errorHandler
│   ├── routers/            # /api/me, /api/progress, /api/worksheets
│   └── services/           # accesso al database con Prisma
├── test/                   # test con Supertest
└── docker-compose.yml      # Postgres locale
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

Limiti noti: "1/2" e "0.5" sono ancora considerate risposte diverse; nel PDF alcuni simboli matematici (√, π, ∞…) sono scritti a parole; il recupero della password non c'è ancora (serve un servizio per inviare email).

## Licenza

MIT — vedi [LICENSE](LICENSE).
