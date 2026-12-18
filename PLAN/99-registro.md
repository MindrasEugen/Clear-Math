# Registro

Ultima modifica: 2026-12-18

- 2026-08-05 — Progetto avviato, programma ministeriale e primo `PLAN.md`.
- 2026-08-06 — Fondamenta (componenti comuni, curriculum e generatori del Grado 1).
- 2026-08-13 — Gradi 1-5 completi, selettore del grado; esportazione PDF e progressi.
- 2026-08-27 — Gradi 6-9 completi.
- 2026-08-31 — ESLint e Vitest; Grado 10.
- 2026-09-01 — Gradi 11-13 completi.
- 2026-09-02 — Login Supabase e sync cloud; varietà degli enunciati Gradi 1-4.
- 2026-11-15 — Check del progetto (test, lint, build, testi). `PLAN.md` diviso nella cartella `PLAN/`; create `ADR/` e `audit/`; README riscritto. Nuove tappe 05-09 dai risultati del check.
- 2026-12-17 — Nuovo check del progetto ([audit](../audit/2026-12-17-progetto-audit.md)): test, lint, build ok; accenti Gradi 1-4 registrati come fatti; aggiunti alle tappe 05 e 06 testi del curriculum, dipendenze vulnerabili e sourcemap.
- 2026-12-17 — Dipendenze aggiornate: react-router-dom 6.30.6, jspdf 4.2.1; avvisi di sicurezza da 38 a 4. PDF identico al precedente.
- 2026-12-17 — Nuova direzione: backend, chat tutor Mistral, stile proprio senza Bootstrap. Nuove tappe 10-15 e ADR 0005-0007 (proposte); Tappa 04 in pausa dopo il Grado 5.
- 2026-12-17 — Grado 5 completato (varianti e accenti, 4 giri di Codex); Tappa 04 in pausa.
- 2026-12-17 — Tappa 10 completata: validatore tollerante (virgola, unità facoltativa, "circa", spazi intorno ai simboli). PDF provato dall'utente: ok.
- 2026-12-17 — Visione dell'utente: ruoli studente/insegnante, soluzioni solo sul server, Centro ripasso per grado. Nuove tappe 11.1, 16, 17 e ADR 0008-0010.
- 2026-12-17 — Decisi: selettore del grado in due passi (scuola, poi anno) nella Tappa 14; conferma del genitore sotto i 14 anni nella Tappa 11.
- 2026-12-17 — Tappa 11, parte locale: server Express + Prisma 7 + Better Auth in `server/`, Postgres in Docker, ruoli ed età, conferma del genitore, progressi dal server, Supabase tolto dal frontend. 22 test del server; prova nel browser riuscita.
- 2026-12-17 — Nuova Tappa 18: archivio degli esercizi senza duplicati (idea dell'utente, procedimento da definire).
- 2026-12-17 — Tolta da Supabase la vecchia tabella `public.AAA1_user_progress` (vuota) e la sua funzione, con il via dell'utente; tolta la cartella `supabase/schema/`.
- 2026-12-17 — Archivio degli esercizi: analisi con misure (546 combinazioni) e decisioni dell'utente. Nuove tappe 19 (identità stabile), 20 (copertura didattica), 21 (storico e selezione); Tappa 18 riscritta; `makeExercise` unico spostato dalla 15 alla 19; ADR 0013-0014.
- 2026-12-17 — Ordine di lavoro in quattro fasi (qualità degli esercizi prima di chat e interfaccia), approvato dall'utente. Nessuna scadenza. Seme dell'archivio da AI esterne verificato da Claude: nuova Tappa 22, ADR 0015. Report sullo stato e sullo sviluppo futuro salvato in audit/.
- 2026-12-17 — Anteprima del nuovo stile (Tappa 13 anticipata su richiesta dell'utente): `src/styles/theme.css` di Codex sopra Bootstrap, controllato negli screenshot.
- 2026-12-17 — Rilettura tecnica esterna verificata da Claude (audit): confermate 10 combinazioni ambigue, opzioni doppie nelle tabelline, flag `correct` nel browser, progressi non isolati tra account. Nuova Tappa 23 (correzioni didattiche); criticità aggiunte alle tappe 11, 11.1, 12, 17, 18, 19, 20, 22; ADR 0014 precisato.
- 2026-12-18 — Tappa 11 completata in locale: progressi separati tra ospite e account, salvataggio sul server solo dopo il caricamento, domanda esplicita per portare i progressi dell'ospite in un account vuoto (ADR 0016). 26 test nuovi, prova nel browser con due account. Collegamento a Supabase rimandato dall'utente: per ora Docker.
- 2026-12-18 — Tappa 23 completata: domande ambigue 10 → 0, opzioni doppie 51 → 0, risposta giusta sempre prima 2 → 0; trovati e corretti anche classificazione media del Grado 1 (risposta sempre "nessuno"), vero/falso con "true"/"false" e grammatica dell'orientamento. Test globale `coerenza.test.js`, soluzioni in qualunque ordine (ADR 0017). Lavoro di Codex in tre giri.
- 2026-12-18 — Tappa 11.1 completata: generatori e validatore spostati in `server/`, schede in corso nel database con scadenza a 7 giorni, rotte per scheda, sfida e controllo (aperte agli ospiti, con limite di richieste), formato pubblico senza risposte, HTML ricostruito (ADR 0018). Frontend collegato da Codex in un giro. Nessuna risposta nel browser (verificato nella scheda Rete), bundle da 1,13 MB a 839 kB.
- 2026-12-18 — Problemi aperti della Tappa 11.1 sistemati su richiesta dell'utente: tetto di controlli per scheda (20) e per sfida (5) nel database, `TRUST_PROXY` per l'hosting (ADR 0019), risposta dello studente nel PDF anche per le scelte multiple, tipi del frontend allineati al formato pubblico.
- 2026-12-18 — Tappa 22 avviata su richiesta dell'utente: cartella `seme-esercizi/`, formato dei lotti (un grado, 20 esercizi, solo testo, ADR 0020) e prompt pronti per i 13 gradi, creati da uno script dal curriculum.
- 2026-12-18 — Prompt del seme aggiornati su richiesta dell'utente: percorso esatto del file del lotto (`seme-esercizi/in-arrivo/`) e divieto assoluto di modifiche altrove, con controllo di perimetro (ADR 0021).
- 2026-12-18 — Script dei controlli automatici dei lotti del seme (`server/scripts/controlla-lotto.js`), scritto mentre bigPickle generava i primi lotti; conversione della virgola decimale per il validatore.
- 2026-12-18 — Prompt del ripasso per l'agente dei lotti (`seme-esercizi/prompt/ripasso.md`): correzione degli errori del controllo automatico e nuova verifica matematica, modifiche solo ai propri lotti.
- 2026-12-18 — Verifica dei primi 13 lotti del seme (opencode / big-pickle, 260 esercizi): perimetro ok, 0 errori automatici, okay completo per i Gradi 3 e 6, 25 esercizi da correggere negli altri 11; report in `seme-esercizi/report/`.
- 2026-12-18 — Seme: lotti dei Gradi 3 e 6 in `approvati/` con l'okay dell'utente; i 25 esercizi da correggere degli altri 11 lotti corretti da Claude a mano e ricontrollati (0 errori, okay completo), in attesa dell'okay.
- 2026-12-18 — Seme: con l'okay dell'utente gli 11 lotti corretti spostati in `approvati/`; tutti i 13 primi lotti (260 esercizi) approvati.
- 2026-12-18 — Controlli dei lotti del seme: frazioni non ridotte (errore nella risposta, avviso nelle opzioni e negli esercizi sulle frazioni equivalenti), opzioni con lo stesso valore, `^` e `->`; 6 test nuovi. Trovato un difetto sfuggito nel lotto approvato del Grado 6 (es. 5).
- 2026-12-18 — Lotto approvato del Grado 6, esercizio 5: opzione "2/5" (stesso valore di "4/10") cambiata in "4/5" con l'okay dell'utente; ricontrollo 0 errori, nota nel report.
- 2026-12-18 — Fine sessione: aggiornati conteggio dei test in Stato attuale, README del seme (dove stanno i controlli) ed Esito della Tappa 22.
