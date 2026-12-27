# Decisioni architetturali (ADR)

Ultima modifica: 2026-12-27

Una decisione per file. Le decisioni 0001-0003 sono state scritte il 2026-11-15 ricostruendo scelte già prese prima che la cartella esistesse.

| # | Decisione | Data | Commit |
|---|---|---|---|
| [0001](0001-supabase-auth-senza-backend.md) | ~~Supabase Auth dal frontend, senza backend Express~~ (sostituita) | 2026-09-02 | `5519176` |
| [0002](0002-progressi-locali-e-sync-cloud.md) | Progressi in `localStorage` + sync cloud "ultimo salvataggio vince" | 2026-09-02 | `5519176` |
| [0003](0003-varieta-un-grado-alla-volta.md) | Varietà degli enunciati un grado alla volta, con pattern `randomChoice` + `switch` | 2026-09-02 | `825ed77` |
| [0004](0004-jspdf-4-react-router-resta-6.md) | jsPDF alla 4.2.1, React Router resta alla 6 | 2026-12-17 | `1900751` |
| [0005](0005-backend-express-better-auth.md) | Backend Express in `server/` con Better Auth | 2026-12-17 | — |
| [0006](0006-chat-tutor-mistral.md) | Chat tutor con Mistral che non dà mai la risposta finale | 2026-12-17 | — |
| [0007](0007-css-proprio-senza-bootstrap.md) | Stile proprio al posto di Bootstrap | 2026-12-17 | — |
| [0008](0008-ruoli-studente-insegnante.md) | Due ruoli: studente e insegnante | 2026-12-17 | — |
| [0009](0009-esercizi-generati-e-controllati-dal-server.md) | Esercizi generati e controllati dal server | 2026-12-17 | — |
| [0010](0010-passaggi-scritti-dai-generatori.md) | Passaggi delle soluzioni scritti dai generatori | 2026-12-17 | — |
| [0011](0011-postgres-locale-in-docker.md) | Postgres locale in Docker per sviluppo e test, Supabase solo con `migrate deploy` | 2026-12-17 | — |
| [0012](0012-regole-della-registrazione.md) | Regole della registrazione: ruolo ed età fissati, insegnanti maggiorenni, recupero password rimandato | 2026-12-17 | — |
| [0013](0013-identita-degli-esercizi-a-tre-livelli.md) | Identità degli esercizi a tre livelli: modello, istanza, contenuto | 2026-12-17 | — |
| [0014](0014-archivio-ibrido-degli-esercizi.md) | Archivio ibrido degli esercizi, storico minimo e monitoraggio della copertura | 2026-12-17 | — |
| [0015](0015-seme-dell-archivio-da-ai-esterne-verificato.md) | Seme dell'archivio da AI esterne, verificato da Claude prima del salvataggio | 2026-12-17 | — |
| [0016](0016-progressi-separati-per-ospite-e-account.md) | Progressi separati per ospite e account, salvataggio sul server solo dopo il caricamento | 2026-12-18 | `d7f0cef` |
| [0017](0017-soluzioni-in-qualunque-ordine.md) | Elenchi di soluzioni accettati in qualunque ordine, sequenze sempre ordinate | 2026-12-18 | `71f2f90` |
| [0018](0018-schede-nel-database-e-generatori-nel-server.md) | Schede in corso nel database, generatori e validatore nel server | 2026-12-18 | `774adaa` |
| [0019](0019-tetto-di-controlli-per-scheda.md) | Tetto di controlli per scheda e IP vero dietro un proxy | 2026-12-18 | `81be1d5` |
| [0020](0020-formato-dei-lotti-del-seme.md) | Formato dei lotti del seme e prompt per le AI esterne | 2026-12-18 | `da7b6b9` |
| [0021](0021-lotti-scritti-solo-in-in-arrivo.md) | I lotti del seme li scrive l'agente esterno, solo in `seme-esercizi/in-arrivo/` | 2026-12-18 | `1236f80` |
| [0022](0022-impronta-separata-dall-id-della-scheda.md) | L'impronta dell'esercizio resta separata dall'id nella scheda, e solo nel server | 2026-12-27 | — |

## Decisioni sostituite

- [0001](0001-supabase-auth-senza-backend.md) → sostituita da [0005](0005-backend-express-better-auth.md) il 2026-12-17 (Tappa 11).
