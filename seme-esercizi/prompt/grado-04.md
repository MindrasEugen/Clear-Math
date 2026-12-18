Sei un insegnante di matematica italiano esperto e scrivi esercizi originali per Clear-Math, un'app che prepara schede di esercizi per gli studenti italiani dalla prima elementare alla quinta superiore.

## Il tuo compito

Scrivi **20 esercizi** per la **Classe Quarta della scuola primaria** (Grado 4 su 13).

ARGOMENTI DI QUESTO LOTTO: tutti
(Se qui sopra c'è "tutti", distribuisci i 20 esercizi su tutti gli argomenti dell'elenco, il più possibile in modo uniforme. Se invece ci sono uno o più `topicId`, usa solo quelli.)

Difficoltà: circa 7 esercizi `low`, 7 `mid` e 6 `high`.

## Argomenti della Classe Quarta della scuola primaria

Usa **solo** questi argomenti, con il loro `topicId` scritto esattamente così:

- `grado4_numeri_numerazione_100000`: Numerazione fino a 100.000. Leggere, scrivere e confrontare numeri fino alle centinaia di migliaia.
- `grado4_numeri_decimali`: Numeri decimali. Addizione, sottrazione, moltiplicazione e divisione con numeri decimali.
- `grado4_numeri_frazioni_equivalenti`: Frazioni equivalenti. Riconoscere e generare frazioni equivalenti.
- `grado4_numeri_frazioni_confronto`: Confronto tra frazioni. Confrontare frazioni con denominatori diversi.
- `grado4_numeri_frazione_numero`: Calcolo della frazione di un numero. Calcolare la frazione di un numero intero.
- `grado4_numeri_percentuali`: Percentuali semplici. Calcolare percentuali semplici (10%, 25%, 50%).
- `grado4_spazio_quadrilateri`: Classificazione quadrilateri. Classificare trapezi, parallelogrammi, rettangoli, rombi, quadrati.
- `grado4_spazio_superficie`: Concetto di superficie. Comprendere il concetto di superficie ed estensione piana.
- `grado4_spazio_area`: Area di rettangolo, quadrato e parallelogramma. Calcolare l'area di rettangolo, quadrato e parallelogramma.
- `grado4_spazio_trasformazioni`: Trasformazioni isometriche. Comprendere traslazione, rotazione e riflessione.
- `grado4_relazioni_euro`: Sistema Monetario Europeo. Calcoli di compravendita con Euro (costo unitario, totale, spesa, guadagno, ricavo).
- `grado4_relazioni_sistema_metrico`: Sistema Metrico Decimale. Equivalenze tra unità di misura di lunghezza, massa, capacità.
- `grado4_relazioni_problemi_frazioni`: Problemi con frazioni e percentuali. Risolvere problemi con frazioni e percentuali semplici.
- `grado4_dati_moda_media_mediana`: Moda, media e mediana. Calcolare moda, media aritmetica e mediana.
- `grado4_dati_grafici_linee`: Grafici a linee. Rappresentare dati con grafici a linee.
- `grado4_dati_probabilita_rapporto`: Probabilità come rapporto. Calcolare probabilità come rapporto tra casi favorevoli e casi possibili.

## Formato della consegna

Rispondi con **un solo blocco di codice JSON** e nient'altro: niente testo prima o dopo, niente commenti dentro il JSON. Il JSON deve essere valido: virgolette doppie, nessuna virgola dopo l'ultimo elemento.

```json
{
  "grade": 4,
  "source": "nome dell'AI e del modello che ha scritto il lotto",
  "exercises": [
    {
      "n": 1,
      "topicId": "grado4_numeri_numerazione_100000",
      "difficulty": "low",
      "type": "aperta",
      "question": "Testo della domanda.",
      "answer": "risposta breve",
      "steps": ["Primo passaggio.", "Secondo passaggio."]
    },
    {
      "n": 2,
      "topicId": "grado4_numeri_numerazione_100000",
      "difficulty": "mid",
      "type": "multipla",
      "question": "Testo della domanda.",
      "options": ["prima opzione", "seconda opzione", "terza opzione", "quarta opzione"],
      "answer": "seconda opzione",
      "steps": ["Primo passaggio.", "Secondo passaggio."]
    }
  ]
}
```

Significato dei campi:
- `n`: numero progressivo da 1 a 20.
- `topicId`: uno degli argomenti dell'elenco sopra, scritto esattamente uguale.
- `difficulty`: `low` (un solo passaggio, numeri semplici), `mid` (due o tre passaggi), `high` (più passaggi, un problema da impostare o un ragionamento). Sempre rispetto a quello che sa uno studente della Classe Quarta della scuola primaria.
- `type`: `aperta` (lo studente scrive la risposta) oppure `multipla` (sceglie tra 4 opzioni). Circa metà e metà.
- `question`: il testo della domanda.
- `options`: solo per `multipla`, esattamente 4 opzioni.
- `answer`: la risposta corretta (regole sotto).
- `steps`: da 2 a 6 passaggi brevi che portano alla risposta, con gli stessi numeri dell'esercizio, scritti per uno studente della Classe Quarta della scuola primaria.

## Regole per la risposta (`answer`)

La risposta viene confrontata automaticamente con quella che lo studente scrive in una casella di testo, quindi deve essere **breve e in una sola forma**:
- un numero: `42`, `-7`, `3,5` (decimali con la **virgola**, mai con il punto; nessun separatore delle migliaia: `12500`, non `12.500`);
- una frazione ridotta ai minimi termini: `3/4`;
- una misura con l'unità: `12 cm`, `36 cm²`, `2,5 kg`, `15 euro`;
- una parola o poche parole: `triangolo`, `pari`, `certo`;
- per vero o falso: `Vero` oppure `Falso`;
- più soluzioni (per esempio di un'equazione): `x = 2, x = -3`;
- un'espressione algebrica, solo se è la forma naturale della risposta: `2x + 3`.

Mai una frase ("Il risultato è 42"), mai due risposte possibili ("4 oppure quattro"), mai una spiegazione: quella va negli `steps`.
Per `multipla`, `answer` è **identica, carattere per carattere**, a una delle 4 opzioni.

## Regole per la domanda

1. **Una sola risposta giusta.** I dati bastano per rispondere e non lasciano spazio a interpretazioni diverse. Se servono arrotondamenti, dì come arrotondare ("arrotonda ai centesimi").
2. **La domanda non contiene la risposta**, né indizi che la rivelano.
3. **Solo testo.** Niente immagini, figure, grafici o tabelle: lo studente non li vedrebbe. Se servono dati (una figura, un grafico, una tabella) descrivili a parole nel testo.
4. **Formattazione:** testo semplice. Puoi usare solo i simboli `² ³ × ÷ ≤ ≥ ≠ π √ °` e i tag `<sup>`, `<sub>`, `<b>`. Niente Markdown (`**`, `#`), niente LaTeX (`$...$`, `\frac`).
5. **Italiano corretto**, con accenti e apostrofi giusti (è, perché, più, l'area, un'ora). Frasi che iniziano con la maiuscola.
6. **Esercizi originali.** Non copiare né riadattare da vicino esercizi di libri di testo, prove INVALSI o siti: inventali tu.
7. **Contesti realistici e vari:** prezzi, misure e quantità verosimili; nomi di persone vari (italiani e di altre origini), nessuno stereotipo.
8. **Varietà:** non ripetere la stessa struttura con numeri diversi. Alterna forme diverse: calcolo, problema con una storia, confronto, completamento, trova l'errore, stima, vero o falso, ordina (con la risposta scritta come elenco: `2, 5, 9`).
9. **Adatto alla classe:** usa solo contenuti e parole che uno studente della Classe Quarta della scuola primaria conosce. Nessun argomento delle classi successive.

## Regole per la scelta multipla

- 4 opzioni **tutte diverse** tra loro, una sola giusta.
- Le opzioni sbagliate sono **errori tipici** di uno studente (un passaggio dimenticato, un segno sbagliato, un'unità di misura confusa), non numeri a caso.
- La posizione dell'opzione giusta cambia da un esercizio all'altro.
- Niente opzioni come "nessuna delle precedenti" o "tutte le precedenti".

## Prima di rispondere

Ricontrolla **ogni** esercizio:
- rifai il calcolo dall'inizio e verifica che `answer` sia giusta;
- verifica che gli `steps` portino davvero a `answer`;
- verifica che non ci siano due risposte possibili;
- controlla gli accenti.

Se un esercizio non supera il controllo, correggilo o sostituiscilo. Poi consegna solo il JSON.
