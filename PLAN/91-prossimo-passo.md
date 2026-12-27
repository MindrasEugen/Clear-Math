# Prossimo passo

Ultima modifica: 2026-12-27

**Azione successiva:** rivedere con l'utente le famiglie del Grado 5 ([Tappa 19](29-tappa-19-identita-esercizi.md), 19.2); poi decidere come continuare con gli altri gradi (19.3).

**Cosa serve dall'utente:**
1. Rivedere le 11 famiglie di ragionamento (`server/src/exercises/families.js`) e la loro assegnazione alle 108 varianti del Grado 5; poi il via per la 19.3.
2. Più avanti, prima del primo rilascio (rimandato il 2026-12-18): decidere se Clear-Math va su un progetto Supabase dedicato o resta su `cinema-vicino-app` con lo schema `aaa1`; poi i passi dell'[audit](../audit/2026-12-17-supabase-collegamento-audit.md) (password e indirizzo in `server/.env`, mai in chat). Fino ad allora: Docker.
3. Seme ([Tappa 22](32-tappa-22-esercizi-esterni.md)): i primi 13 lotti sono verificati, report in `seme-esercizi/report/`. tutti i 13 lotti sono in `approvati/`. Nei prossimi lotti chiedere gli argomenti non coperti (elenco nei Problemi aperti della tappa). Per nuovi lotti: prompt pronti in `seme-esercizi/prompt/`, istruzioni nel [README](../seme-esercizi/README.md). L'agente esterno scrive il lotto direttamente in `seme-esercizi/in-arrivo/` (partendo da `git status` pulito); Claude lo verifica e scrive il report.
