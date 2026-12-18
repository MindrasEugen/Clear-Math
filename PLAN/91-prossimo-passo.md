# Prossimo passo

Ultima modifica: 2026-12-18

**Azione successiva:** [Tappa 19](29-tappa-19-identita-esercizi.md) (identità stabile degli esercizi), ultima della prima fase (vedi [02-tappe.md](02-tappe.md)). Serve solo il via dell'utente.

**Cosa serve dall'utente:**
1. Il via per la Tappa 19.
2. Più avanti, prima del primo rilascio (rimandato il 2026-12-18): decidere se Clear-Math va su un progetto Supabase dedicato o resta su `cinema-vicino-app` con lo schema `aaa1`; poi i passi dell'[audit](../audit/2026-12-17-supabase-collegamento-audit.md) (password e indirizzo in `server/.env`, mai in chat). Fino ad allora: Docker.
3. Seme ([Tappa 22](32-tappa-22-esercizi-esterni.md)): i primi 13 lotti sono verificati, report in `seme-esercizi/report/`. Serve decidere: okay per spostare i lotti dei Gradi 3 e 6 in `approvati/`, e come correggere i 25 esercizi degli altri lotti (nuovo giro dell'agente con i report, o a mano da Claude). Per nuovi lotti: prompt pronti in `seme-esercizi/prompt/`, istruzioni nel [README](../seme-esercizi/README.md). L'agente esterno scrive il lotto direttamente in `seme-esercizi/in-arrivo/` (partendo da `git status` pulito); Claude lo verifica e scrive il report.
4. Il file `.env` del frontend (nella cartella principale) con `VITE_SUPABASE_URL` e `VITE_SUPABASE_ANON_KEY` non serve più: si può cancellare.
