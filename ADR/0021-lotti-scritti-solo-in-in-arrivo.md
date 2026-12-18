# 0021 — I lotti del seme li scrive l'agente esterno, solo in `seme-esercizi/in-arrivo/`

**Stato:** accettata
**Data:** 2026-12-18
**Commit:** `1236f80`

## Contesto
L'[ADR 0020](0020-formato-dei-lotti-del-seme.md) prevedeva che l'utente copiasse a mano il JSON della risposta di un'AI in chat. L'utente vuole invece che gli esercizi li scriva direttamente nel progetto un agente esterno, con una regola rigida: nessuna modifica fuori dalla cartella indicata (richiesta del 2026-12-18). Tappa: [PLAN/32-tappa-22-esercizi-esterni.md](../PLAN/32-tappa-22-esercizi-esterni.md).

## Decisione
- Il prompt di ogni grado indica il percorso esatto: un solo file nuovo `seme-esercizi/in-arrivo/AAAA-MM-GG-gradoNN-<ai>.json`, senza sovrascrivere file esistenti.
- Il prompt vieta in modo assoluto ogni altra modifica: nessun file creato, cambiato, spostato o cancellato altrove (nemmeno in `in-arrivo/`), nessun comando che cambia qualcosa (`git`, installazioni, script, formattatori), nessuna "correzione" del progetto. I problemi notati vanno nel resoconto finale.
- Se l'agente non può scrivere lì, non scrive altrove: consegna il JSON nella risposta.
- **Controllo di perimetro** prima di ogni verifica: si parte con `git status` pulito e dopo deve comparire solo il file del lotto. Qualunque altra modifica scarta l'intero lotto. Claude la segnala e la annulla solo con l'okay dell'utente.
- Quando l'agente lo permette, il limite si applica anche tecnicamente: per esempio Codex con `-s workspace-write` e cartella di lavoro `seme-esercizi/in-arrivo/`.
- Resta possibile la consegna manuale con un'AI in chat.

## Conseguenze
- Meno copia e incolla, e il file arriva già nel posto giusto con il nome giusto.
- Negativa: un agente con accesso ai file può sbagliare o ignorare il divieto. Il divieto nel prompt è solo una regola di comportamento: la protezione vera sono il sandbox (quando c'è) e il controllo di perimetro con `git status`.
- Negativa: serve partire da un progetto senza modifiche in sospeso, altrimenti il controllo di perimetro non è affidabile.
