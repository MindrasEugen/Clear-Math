# Tappa 20 — Monitoraggio permanente della copertura didattica

Ultima modifica: 2026-12-17

## Obiettivo
Uno strumento interno, sempre disponibile, che misura in modo oggettivo la varietà dei generatori e dell'archivio e indica le aree didattiche da migliorare. Base: lo script di misura del 2026-12-17 (546 combinazioni, 2.000 esercizi ciascuna: il 43% produce al massimo 100 esercizi diversi, 170 combinazioni hanno un solo modello di domanda). Vedi [ADR 0014](../ADR/0014-archivio-ibrido-degli-esercizi.md).

## Attività
- [ ] Comando del progetto (es. `pnpm coverage:didattica`) che per ogni grado × argomento × difficoltà misura, sui generatori: famiglie, modelli, esercizi diversi su N generati, distribuzione tra i modelli, frequenza delle collisioni (quanti esercizi generati erano già usciti)
- [ ] Dopo la [Tappa 18](28-tappa-18-archivio-esercizi.md), le stesse misure sull'archivio: esercizi unici archiviati e loro distribuzione tra famiglie e modelli
- [ ] Dopo la [Tappa 21](31-tappa-21-storico-e-selezione.md): percentuale di esercizi riproposti agli studenti (dati aggregati, mai per singolo utente)
- [ ] Report leggibile (tabella Markdown o pagina interna) ordinato dalle combinazioni più povere: guida le priorità della [Tappa 04](13-tappa-04-varieta-gradi-5-13.md)
- [ ] Soglie minime come test (es. ogni combinazione ha almeno 2 famiglie e 3 modelli), attivate grado per grado quando il grado è consolidato
- [ ] Tra le misure permanenti anche la qualità: domande ambigue (stessa domanda, risposte attese diverse), opzioni doppie, risposta attesa rifiutata dal validatore ([audit](../audit/2026-12-17-rilettura-tecnica-esterna-audit.md); prima versione nella [Tappa 23](33-tappa-23-correzioni-didattiche.md))

## Come verificare
- Il comando gira su tutti i gradi e riproduce i numeri del 2026-12-17 (stesso campione, stesso seme).
- Il report elenca le combinazioni con un solo modello; dopo un arricchimento della Tappa 04 il numero scende.
- `pnpm test` verde con le soglie attive sui gradi consolidati.

## Esito
Da fare.

## Decisioni prese
- Monitoraggio permanente, richiesto dall'utente il 2026-12-17: le misure guidano lo sviluppo, non sono un controllo una tantum.

## Problemi aperti
- Il numero di esercizi diversi dipende dalla dimensione del campione: per le combinazioni ricche è una stima per difetto. Le collisioni sono la misura più affidabile di quanto una combinazione sia vicina all'esaurimento.
