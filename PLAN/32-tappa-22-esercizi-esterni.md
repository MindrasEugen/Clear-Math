# Tappa 22 — Esercizi esterni (AI) verificati per il seme dell'archivio

Ultima modifica: 2026-12-18

## Obiettivo
Il seme dell'archivio ([Tappa 18](28-tappa-18-archivio-esercizi.md)) arriva da esercizi **scritti da AI esterne**, non dai generatori (decisione dell'utente, 2026-12-17). L'utente li fa generare e li passa a Claude a lotti; Claude li verifica uno per uno; si salvano solo dopo un **okay completo** sul lotto. Così l'archivio porta anche forme di domanda che i generatori non sanno produrre. Vedi [ADR 0015](../ADR/0015-seme-dell-archivio-da-ai-esterne-verificato.md).

## Attività
- [x] Cartella `seme-esercizi/` con `prompt/`, `in-arrivo/`, `report/`, `approvati/`, `strumenti/` e il suo [README](../seme-esercizi/README.md) (2026-12-18)
- [x] Formato di consegna dei lotti (JSON), deciso il 2026-12-18 ([ADR 0020](../ADR/0020-formato-dei-lotti-del-seme.md)); la famiglia la assegna Claude, non l'AI. Proposta iniziale: per ogni esercizio grado, argomento (`topicId` del curriculum), difficoltà, tipo (aperta / scelta multipla), domanda, opzioni, risposta, passaggi ([ADR 0010](../ADR/0010-passaggi-scritti-dai-generatori.md)), famiglia di ragionamento (dall'elenco della [Tappa 19](29-tappa-19-identita-esercizi.md))
- [x] Prompt per le AI esterne (2026-12-18): modello unico `seme-esercizi/prompt/modello.md` e un prompt pronto per grado creato da `strumenti/genera-prompt.js`; scritto da Claude, con il formato, il programma del grado e le regole (italiano con accenti, numeri con la virgola, nessuna risposta dentro la domanda, esercizi originali e non copiati da libri)
- [x] Controlli automatici su ogni lotto (2026-12-18: `server/src/seed/checkBatch.js`, comando `node scripts/controlla-lotto.js <lotto>` dalla cartella `server/`, 8 test; manca solo il controllo di "risposta accettata" sulle frazioni equivalenti, non previsto dal validatore) (script, non salvano nulla): formato (Zod), argomento e difficoltà esistenti, accenti e caratteri corrotti, risposta accettata dal validatore ([Tappa 10](19-tappa-10-validatore.md)), risposta non contenuta nella domanda, doppioni dentro il lotto, con l'archivio e con i generatori
- [x] Verifica matematica di Claude su **ogni** esercizio (primi 13 lotti, 260 esercizi, 2026-12-18): risposta ricalcolata (con codice quando possibile), passaggi coerenti, adatto al grado e alla difficoltà dichiarati, famiglia corretta
- [x] Report di verifica per lotto (primi 13 lotti in `seme-esercizi/report/`, 2026-12-18): esercizi approvati, da correggere (con il motivo), scartati. Okay completo = nessun esercizio da correggere nel lotto
- [ ] Lotti approvati conservati come file nel repository (primi 13 lotti in `seme-esercizi/approvati/` dal 2026-12-18; manca l'importazione) (cronologia in git) finché la tabella dell'archivio non esiste; poi importati con origine "esterna"
- [ ] Identità degli esercizi esterni: id stabile assegnato all'importazione (non hanno `params` dei generatori), `contentHash` come per gli altri ([ADR 0013](../ADR/0013-identita-degli-esercizi-a-tre-livelli.md)); doppioni riconosciuti con il testo normalizzato prima dell'importazione
- [ ] Formato di importazione sicuro: HTML solo con l'elenco di tag ammessi, pulito al salvataggio ([audit](../audit/2026-12-17-rilettura-tecnica-esterna-audit.md), punto 8)
- [ ] Rifiutati gli esercizi con dati insufficienti, risposte ambigue, opzioni doppie o soluzione non verificata
- [ ] Doppioni cercati anche tra esercizi esterni ed esercizi dei generatori, con la stessa forma normalizzata (punto 10)

## Come verificare
- Un lotto di prova (10-20 esercizi) passa per tutti i controlli; un errore inserito apposta (risposta sbagliata, doppione, accento mancante) viene trovato.
- Nessun esercizio entra nell'archivio senza il report di verifica e l'okay dell'utente.
- Importare due volte lo stesso lotto non crea doppioni.

## Esito
In corso. 2026-12-18: cartella, formato e prompt pronti (richiesta dell'utente prima della Tappa 19). Creati `seme-esercizi/README.md`, `prompt/modello.md`, `prompt/grado-01.md` … `grado-13.md` (182 argomenti in tutto, accenti delle descrizioni corretti dallo script), `strumenti/genera-prompt.js`, cartelle vuote `in-arrivo/`, `report/`, `approvati/`. Mancano gli script dei controlli automatici e il primo lotto di prova.

2026-12-18, primi lotti: 13 lotti (Gradi 1-13, 260 esercizi) scritti da opencode / big-pickle e già ripassati dall'agente. Perimetro ok (solo i 13 file in `in-arrivo/`); controlli automatici 0 errori, 23 avvisi tutti valutati a mano. Verifica matematica di Claude su ogni esercizio: **okay completo solo per i Gradi 3 e 6**; negli altri 11 lotti 25 esercizi da correggere, nessuno scartato. Motivi: argomento sbagliato (9), due risposte giuste o opzioni dello stesso valore (4), passaggi sbagliati (3), frazioni non ridotte (3), domanda che rivela la risposta (2), testo ambiguo (2), forma della risposta (1), formato `x^2` invece di `<sup>` (3, alcuni insieme ad altri motivi). Dettaglio nei report `seme-esercizi/report/2026-12-18-gradoNN-opencode.md`.

2026-12-18, dopo i report: con l'okay dell'utente i lotti dei Gradi 3 e 6 sono in `seme-esercizi/approvati/`. I 25 esercizi da correggere li ha corretti Claude a mano (scelta dell'utente: "procedi te"), più due ritocchi nati dal secondo controllo (G1 #12 opzione "nessuna delle due", G9 #19 risposta uguale a un dato). Secondo controllo: 0 errori in tutti gli 11 lotti, okay completo; i report hanno la sezione "Secondo controllo". Con l'okay dell'utente anche gli 11 lotti corretti sono in `approvati/`: tutti i 13 lotti (260 esercizi) approvati.

## Decisioni prese
- Seme da AI esterne, verifica di Claude, salvataggio solo dopo l'okay completo (utente, 2026-12-17).
- La verifica è su ogni esercizio, non a campione.
- L'agente esterno scrive il lotto direttamente in `seme-esercizi/in-arrivo/`, con divieto assoluto di modificare altro; controllo di perimetro con `git status` prima di ogni verifica, un'altra modifica scarta il lotto (utente, 2026-12-18, [ADR 0021](../ADR/0021-lotti-scritti-solo-in-in-arrivo.md)).
- Le risposte dei lotti usano la virgola decimale (più naturale per le AI e per gli studenti), ma il validatore confronta con la forma dei generatori, che usa il punto: il controllo, e poi l'importazione, convertono "virgola tra due cifre" in punto; "virgola e spazio" resta il separatore degli elenchi. Trovato il 2026-12-18: senza conversione "2,5 kg" rifiutava "2,5" e "2.5 kg".
- Un lotto = un grado, 20 esercizi; solo testo, niente figure; risposte nella forma del validatore; chiavi JSON in inglese come nel codice ([ADR 0020](../ADR/0020-formato-dei-lotti-del-seme.md)).

## Problemi aperti
- Il controllo automatico non trova un argomento non coerente con il testo: resta alla verifica di Claude. (Frazioni non ridotte, opzioni con lo stesso valore e `^` / `->` aggiunti allo script il 2026-12-18.)
- Lotto approvato del Grado 6, esercizio 5: opzioni "4/10" e "2/5" con lo stesso valore (due distrattori uguali, la risposta resta unica). Sfuggito alla verifica a mano, trovato dal nuovo controllo. I lotti approvati non si modificano a mano: serve la decisione dell'utente.
- Argomenti non coperti dai primi lotti: `grado1_numeri_valore_posizionale`, `grado2_relazioni_tabelle`, `grado2_relazioni_problemi`, `grado7_dati_eventi_spazio_campionario`, `grado12_dati_combinazioni_binomio` (da chiedere nei prossimi lotti).
- Il primo lotto di prova dirà se il prompt va ritoccato (forme di risposta, lunghezza dei passaggi, varietà).
- Quali AI esterne: non cambia la procedura, ma va annotato nel lotto (origine) per sapere da dove viene ogni esercizio.
- Esercizi copiati da libri o siti: un'AI può riprodurli. La regola "esercizi originali" va nel prompt; Claude segnala testi che sembrano noti, ma non può garantirlo.
