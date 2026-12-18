# 0020 — Formato dei lotti del seme e prompt per le AI esterne

**Stato:** accettata
**Data:** 2026-12-18
**Commit:** `da7b6b9`

## Contesto
L'[ADR 0015](0015-seme-dell-archivio-da-ai-esterne-verificato.md) ha deciso che il seme dell'archivio arriva da AI esterne, a lotti verificati da Claude. Prima della prima generazione servivano una cartella dedicata, il formato dei lotti e il prompt (richiesta dell'utente, 2026-12-18). Tappa: [PLAN/32-tappa-22-esercizi-esterni.md](../PLAN/32-tappa-22-esercizi-esterni.md).

## Decisione
- **Cartella `seme-esercizi/`** nella radice, con `prompt/`, `in-arrivo/`, `report/`, `approvati/`, `strumenti/` (dettaglio nel suo [README](../seme-esercizi/README.md)).
- **Un lotto = un grado, 20 esercizi**, in un file JSON `AAAA-MM-GG-gradoNN-<ai>.json`, con `grade`, `source` (AI e modello) ed `exercises`. Ogni esercizio: `n`, `topicId`, `difficulty` (`low`/`mid`/`high`), `type` (`aperta`/`multipla`), `question`, `options` (4, solo per la scelta multipla), `answer`, `steps`. Chiavi in inglese come nel codice, così l'importazione non deve tradurle.
- **Risposte nella forma che il validatore sa confrontare** ([Tappa 10](../PLAN/19-tappa-10-validatore.md)): breve, una sola forma, decimali con la virgola, nessun separatore delle migliaia, `Vero`/`Falso`, soluzioni multiple come `x = 2, x = -3`; per la scelta multipla identica a un'opzione.
- **Solo testo:** niente immagini, figure, grafici o tabelle; formattazione limitata a pochi simboli e ai tag `sup`, `sub`, `b` (sottoinsieme dei tag ammessi dalla pulizia dell'HTML, [ADR 0018](0018-schede-nel-database-e-generatori-nel-server.md)).
- **Famiglia di ragionamento assegnata da Claude**, non dall'AI: l'elenco delle famiglie nascerà nella [Tappa 19](../PLAN/29-tappa-19-identita-esercizi.md).
- **Un prompt pronto per grado**, creato da uno script (`seme-esercizi/strumenti/genera-prompt.js`) dal modello unico e dal curriculum: l'elenco degli argomenti con i `topicId` giusti è sempre allineato all'app. Lo script corregge gli accenti mancanti nelle descrizioni del curriculum.

## Conseguenze
- Le AI ricevono sempre gli stessi argomenti e le stesse regole; un lotto si controlla in modo automatico appena gli script esistono.
- Negativa: niente esercizi con figure. Le domande di geometria e statistica descrivono i dati a parole, e alcune forme utili (leggere un grafico) restano ai generatori.
- Negativa: 20 esercizi per lotto su 9-18 argomenti danno 1-2 esercizi per argomento; per coprire bene un argomento servono più lotti o lotti mirati (riga `ARGOMENTI DI QUESTO LOTTO`).
- Negativa: il formato vale per la prima versione; se cambia (per esempio per aggiungere le figure), i lotti già approvati vanno convertiti.
