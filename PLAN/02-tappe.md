# Tappe

Ultima modifica: 2026-12-18

| # | Tappa | Stato |
|---|---|---|
| 01 | [Curriculum e generatori, Gradi 1-13](10-tappa-01-curriculum-gradi-1-13.md) | ☑ |
| 02 | [Login opzionale e sync cloud](11-tappa-02-login-sync-cloud.md) | ☑ |
| 03 | [Varietà degli enunciati, Gradi 1-4](12-tappa-03-varieta-gradi-1-4.md) | ☑ |
| 04 | [Varietà degli enunciati, Gradi 5-13](13-tappa-04-varieta-gradi-5-13.md) | ◐ |
| 05 | [Accenti nei testi degli esercizi](14-tappa-05-accenti-testi.md) | ◐ |
| 06 | [Pulizia della configurazione e degli avvisi](15-tappa-06-pulizia.md) | ◐ |
| 07 | [Bundle più leggero (code-splitting)](16-tappa-07-code-splitting.md) | ☐ |
| 08 | [Test dedicati per i gradi scoperti](17-tappa-08-test-gradi-scoperti.md) | ☐ |
| 09 | [PDF con simboli matematici veri](18-tappa-09-pdf-font-unicode.md) | ☐ |
| 10 | [Validatore delle risposte più tollerante](19-tappa-10-validatore.md) | ☑ |
| 11 | [Backend Express e progressi dal server](20-tappa-11-backend.md) | ☑ |
| 12 | [Chat tutor con Mistral](21-tappa-12-chat-tutor.md) | ☐ |
| 13 | [Stile proprio (design system)](22-tappa-13-design-system.md) | ◐ |
| 14 | [Nuova interfaccia, via Bootstrap](23-tappa-14-interfaccia.md) | ☐ |
| 15 | [Riordino dei generatori](24-tappa-15-riordino-generatori.md) | ☐ |
| 11.1 | [Esercizi generati e controllati dal server](25-tappa-11-1-esercizi-dal-server.md) | ☑ |
| 16 | [Centro ripasso legato al grado](26-tappa-16-ripasso-per-grado.md) | ☐ |
| 17 | [Area insegnante: soluzioni e passaggi](27-tappa-17-area-insegnante.md) | ☐ |
| 18 | [Archivio degli esercizi senza duplicati](28-tappa-18-archivio-esercizi.md) | ☐ |
| 19 | [Identità stabile degli esercizi](29-tappa-19-identita-esercizi.md) | ☐ |
| 20 | [Monitoraggio della copertura didattica](30-tappa-20-copertura-didattica.md) | ☐ |
| 21 | [Storico individuale e selezione degli esercizi](31-tappa-21-storico-e-selezione.md) | ☐ |
| 22 | [Esercizi esterni (AI) verificati per il seme dell'archivio](32-tappa-22-esercizi-esterni.md) | ◐ |
| 23 | [Correzioni didattiche urgenti](33-tappa-23-correzioni-didattiche.md) | ☑ |

**Ordine di lavoro** (aggiornato il 2026-12-17, quattro fasi approvate dall'utente; motivazioni nel [report](../audit/2026-12-17-stato-e-sviluppo-futuro-audit.md)). Già fatto: Tappa 04 fino al Grado 5, Tappa 10, Tappa 11 in locale (Supabase rimandato dall'utente il 2026-12-18), Tappa 23, Tappa 11.1.

1. **Fondamenta sicure:** 11 (con l'isolamento dei progressi tra account) → 23 → 11.1 → 19. Le soluzioni escono davvero dal browser; ogni esercizio ha un'identità stabile.
2. **Qualità degli esercizi:** 20 → ripresa della 04 con la 05 (Gradi 6-13, con i `params` della 19) → 18 → 22 → 21. Prima si misura, poi si arricchiscono i generatori grado per grado, poi l'archivio si popola (anche con gli esercizi esterni verificati) e arriva lo storico. La verifica dei lotti di esercizi esterni (22) può partire in qualunque momento: i lotti approvati restano come file finché la tabella dell'archivio non esiste.
3. **Esperienza:** 16 → 13 → 14. Il design arriva quando le funzioni sono stabili.
4. **AI e insegnanti:** 12 → 17. Si appoggiano a id stabili, passaggi e archivio.

Poi la 15. Le tappe 06-09 si inseriscono dove servono (la 07 dopo la 14, quando il bundle è stabile).
