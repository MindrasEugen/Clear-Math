# Prossimo passo

Ultima modifica: 2026-12-17

**Azione successiva:** nella [Tappa 11](20-tappa-11-backend.md) correggere l'isolamento dei progressi tra account (non serve nulla dall'utente), poi collegare il server al database online; poi [Tappa 23](33-tappa-23-correzioni-didattiche.md) (correzioni didattiche) e [Tappa 11.1](25-tappa-11-1-esercizi-dal-server.md) (prima fase, vedi [02-tappe.md](02-tappe.md)).

**Cosa serve dall'utente:**
1. Decidere se Clear-Math va su un progetto Supabase dedicato (da verificare: progetti gratuiti disponibili sull'account) o resta su `cinema-vicino-app` con lo schema `aaa1`. Poi i passi dell'[audit](../audit/2026-12-17-supabase-collegamento-audit.md): password dell'utente del database e indirizzo in `server/.env`, mai in chat.
2. Quando vuole partire con gli esercizi delle AI esterne ([Tappa 22](32-tappa-22-esercizi-esterni.md)): concordare il formato del lotto; Claude scrive il prompt per le AI.
3. Il file `.env` del frontend (nella cartella principale) con `VITE_SUPABASE_URL` e `VITE_SUPABASE_ANON_KEY` non serve più: si può cancellare.
