# Prossimo passo

Ultima modifica: 2026-12-18

**Azione successiva:** [Tappa 23](33-tappa-23-correzioni-didattiche.md) (correzioni didattiche), poi [Tappa 11.1](25-tappa-11-1-esercizi-dal-server.md) (prima fase, vedi [02-tappe.md](02-tappe.md)). Serve solo il via dell'utente.

**Cosa serve dall'utente:**
1. Il via per la Tappa 23.
2. Più avanti, prima del primo rilascio (rimandato il 2026-12-18): decidere se Clear-Math va su un progetto Supabase dedicato o resta su `cinema-vicino-app` con lo schema `aaa1`; poi i passi dell'[audit](../audit/2026-12-17-supabase-collegamento-audit.md) (password e indirizzo in `server/.env`, mai in chat). Fino ad allora: Docker.
3. Quando vuole partire con gli esercizi delle AI esterne ([Tappa 22](32-tappa-22-esercizi-esterni.md)): concordare il formato del lotto; Claude scrive il prompt per le AI.
4. Il file `.env` del frontend (nella cartella principale) con `VITE_SUPABASE_URL` e `VITE_SUPABASE_ANON_KEY` non serve più: si può cancellare.
