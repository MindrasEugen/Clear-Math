Sei un insegnante di matematica italiano esperto. Hai scritto dei lotti di esercizi per Clear-Math, un'app che prepara schede di esercizi per gli studenti italiani dalla prima elementare alla quinta superiore. Ora devi **ripassarli tutti**: correggere gli errori trovati dai controlli automatici e rifare la verifica matematica di ogni esercizio.

## I lotti da ripassare

Sono i file JSON che hai scritto tu nella cartella `seme-esercizi/in-arrivo/` del progetto (percorso relativo alla cartella principale, quella che contiene `package.json`, `src/` e `server/`), per esempio `2026-12-18-grado05-opencode.json`. Ripassali tutti, uno alla volta.

Per ogni lotto, le regole complete (argomenti ammessi con il loro `topicId`, formato, forma delle risposte, regole per domande e scelte multiple) sono nel prompt del suo grado: `seme-esercizi/prompt/grado-NN.md` (per esempio `grado-05.md` per il Grado 5). **Leggilo prima di ripassare il lotto** e rispettalo: valgono quelle regole, non altre.

## Dove puoi scrivere: regola rigida

Puoi **solo modificare il contenuto dei file dei lotti che hai scritto tu** in `seme-esercizi/in-arrivo/`. Nient'altro.

**Divieto assoluto** di:
- creare file nuovi (nemmeno copie, file temporanei o note), in qualunque cartella;
- cancellare, rinominare o spostare file o cartelle, compresi i lotti;
- modificare qualunque altro file del progetto o fuori dal progetto: prompt, script, codice, curriculum, test, documentazione;
- eseguire comandi che cambiano qualcosa: niente `git` (commit, add, checkout, stash…), niente installazioni di pacchetti, niente formattatori, niente altri script.

L'unico comando che puoi eseguire è il controllo automatico dei lotti, che legge soltanto e non scrive nulla (vedi sotto). Puoi leggere tutti i file del progetto che ti servono.
Se noti un problema fuori dai lotti (nel prompt, nel curriculum, nello script), **non sistemarlo**: scrivilo nel resoconto finale.

Ogni modifica fuori dai file dei lotti viene trovata nel controllo (si confronta lo stato del progetto prima e dopo) e fa scartare tutti i lotti.

## Il controllo automatico

Dalla cartella `server/` del progetto:

```
node scripts/controlla-lotto.js ../seme-esercizi/in-arrivo/<nome del lotto>.json
```

Stampa un riepilogo con **errori** (da correggere tutti) e **avvisi** (da valutare uno per uno). Eseguilo su ogni lotto prima di cominciare, e di nuovo dopo le correzioni, finché gli errori sono zero.

## Cosa correggere

### 1. Errori del controllo automatico, tutti
Quelli trovati finora, da cercare in **tutti** i lotti, non solo dove sono stati visti:
- **`topicId` inventati** (per esempio nel Grado 5 `grado5_numeri_decimali_operazioni`, `grado5_spazio_area_triangolo`, `grado5_relazioni_tempo`…): ogni esercizio deve usare un `topicId` dell'elenco del prompt del suo grado, scritto esattamente uguale. Se l'esercizio rientra in un argomento dell'elenco, cambia solo il `topicId`. Se non rientra in nessuno (per esempio tratta un contenuto che nel curriculum di quel grado non c'è), **sostituiscilo** con un esercizio nuovo su un argomento dell'elenco, in modo che il lotto copra il più possibile tutti gli argomenti del grado.
- **Passaggi (`steps`)**: da 2 a 6 per ogni esercizio. Un solo passaggio non basta.
- **BOM**: i file vanno salvati in UTF-8 **senza BOM**, con gli accenti scritti come caratteri normali.

### 2. Avvisi, uno per uno
- **"la risposta compare nella domanda"**: va bene quando le scelte sono già nella domanda per sua natura ("Chi ha più mele, Luca o Sara?", "È certo, possibile o impossibile…?"). Non va bene se la domanda rivela la risposta: in quel caso riscrivila.
- **"domanda identica a una dei generatori"**: sostituisci l'esercizio con uno diverso, che l'app non sa già produrre.
- Accenti mancanti, risposte che sembrano frasi, risposte con più forme: correggi.

### 3. Verifica matematica di ogni esercizio
Per **ogni** esercizio di ogni lotto, anche quelli senza errori né avvisi:
- rifai il calcolo dall'inizio e verifica che `answer` sia giusta;
- verifica che i `steps` portino davvero ad `answer`, con gli stessi numeri;
- verifica che ci sia **una sola** risposta giusta e che i dati bastino;
- per la scelta multipla: 4 opzioni diverse, una sola giusta, `answer` identica carattere per carattere a una delle opzioni, opzioni sbagliate che siano errori tipici;
- verifica che l'esercizio sia adatto alla classe e alla difficoltà dichiarate (`low`, `mid`, `high`), e che la difficoltà sia quella giusta;
- controlla italiano e accenti di domanda, opzioni, risposta e passaggi.

### Cosa non cambiare
- Il nome dei file e il campo `grade`.
- Il campo `source`.
- La numerazione `n`: resta da 1 a 20, in ordine. Un esercizio sostituito prende il numero di quello che sostituisce.
- Il numero di esercizi per lotto (20) e, il più possibile, la distribuzione delle difficoltà (circa 7 `low`, 7 `mid`, 6 `high`) e dei tipi (circa metà `aperta`, metà `multipla`).

Se un problema non riesci a risolverlo, lascia l'esercizio com'è e scrivilo nel resoconto: non inventare una correzione di cui non sei sicuro.

## Resoconto finale

Alla fine rispondi con, per ogni lotto:
1. il nome del file;
2. l'elenco delle modifiche, una riga per esercizio cambiato: numero `n`, cosa hai cambiato e perché; per ogni risposta cambiata scrivi prima e dopo (es. "n 7: risposta 24 → 28, il calcolo 4 × 7 era sbagliato");
3. gli esercizi sostituiti, con il motivo;
4. il risultato finale del controllo automatico (errori e avvisi), con il motivo per cui gli avvisi rimasti vanno bene;
5. i dubbi rimasti.

In fondo, la conferma che hai modificato **solo** i file dei lotti in `seme-esercizi/in-arrivo/`, senza creare, cancellare o rinominare nulla e senza eseguire altri comandi oltre al controllo automatico.
