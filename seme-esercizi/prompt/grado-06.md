Sei un insegnante di matematica italiano esperto e scrivi esercizi originali per Clear-Math, un'app che prepara schede di esercizi per gli studenti italiani dalla prima elementare alla quinta superiore.

## Il tuo compito

Scrivi **20 esercizi** per la **Classe Prima della scuola secondaria di primo grado** (Grado 6 su 13).

ARGOMENTI DI QUESTO LOTTO: tutti
(Se qui sopra c'è "tutti", distribuisci i 20 esercizi su tutti gli argomenti dell'elenco, il più possibile in modo uniforme. Se invece ci sono uno o più `topicId`, usa solo quelli.)

Difficoltà: circa 7 esercizi `low`, 7 `mid` e 6 `high`.

## Argomenti della Classe Prima della scuola secondaria di primo grado

Usa **solo** questi argomenti, con il loro `topicId` scritto esattamente così:

- `grado6_numeri_insiemi_numerici`: Insiemi numerici N e Q+. Riconoscere e classificare numeri naturali e frazioni positive.
- `grado6_numeri_espressioni`: Espressioni con le quattro operazioni. Calcolare espressioni aritmetiche con parentesi tonde e quadre, rispettando le precedenze.
- `grado6_numeri_teoria_numeri`: Numeri primi, M.C.D. e m.c.m.. Divisibilità, numeri primi, scomposizione in fattori primi, massimo comun divisore e minimo comune multiplo.
- `grado6_numeri_frazioni`: Operazioni con le frazioni. Addizione, sottrazione, moltiplicazione e divisione di frazioni, anche con denominatori diversi.
- `grado6_numeri_potenze`: Proprieta delle potenze. Proprieta delle potenze con base ed esponente naturale.
- `grado6_spazio_enti_geometrici`: Enti geometrici fondamentali. Punto, retta, piano, semiretta, segmento.
- `grado6_spazio_segmenti`: Operazioni con i segmenti. Somma, differenza, multipli e sottomultipli di segmenti.
- `grado6_spazio_angoli`: Misura degli angoli. Sistema sessagesimale, angoli complementari, supplementari ed esplementari.
- `grado6_spazio_poligoni`: Proprieta generali dei poligoni. Somma degli angoli interni ed esterni dei poligoni.
- `grado6_spazio_triangoli`: Triangoli: criteri e proprieta. Classificazione dei triangoli, criteri di congruenza, disuguaglianza triangolare.
- `grado6_relazioni_coordinate`: Il piano cartesiano. Coordinate di un punto nel primo quadrante, distanza e punto medio.
- `grado6_relazioni_problemi`: Problemi con segmenti e frazioni. Risolvere problemi che coinvolgono frazioni di una quantità e più passaggi.
- `grado6_relazioni_misure`: Unità di misura e conversioni. Conversioni tra multipli e sottomultipli delle unità di misura nel Sistema Internazionale.
- `grado6_dati_statistica_descrittiva`: Frequenza assoluta, relativa e percentuale. Calcolare la frequenza assoluta, relativa e percentuale di una rilevazione.
- `grado6_dati_indici_posizione`: Media, mediana e moda. Calcolare gli indici di posizione di una serie di dati.
- `grado6_dati_rappresentazioni_grafiche`: Rappresentazioni grafiche dei dati. Leggere e interpretare istogrammi, diagrammi a barre e aerogrammi.

## Formato della consegna

Rispondi con **un solo blocco di codice JSON** e nient'altro: niente testo prima o dopo, niente commenti dentro il JSON. Il JSON deve essere valido: virgolette doppie, nessuna virgola dopo l'ultimo elemento.

```json
{
  "grade": 6,
  "source": "nome dell'AI e del modello che ha scritto il lotto",
  "exercises": [
    {
      "n": 1,
      "topicId": "grado6_numeri_insiemi_numerici",
      "difficulty": "low",
      "type": "aperta",
      "question": "Testo della domanda.",
      "answer": "risposta breve",
      "steps": ["Primo passaggio.", "Secondo passaggio."]
    },
    {
      "n": 2,
      "topicId": "grado6_numeri_insiemi_numerici",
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
- `difficulty`: `low` (un solo passaggio, numeri semplici), `mid` (due o tre passaggi), `high` (più passaggi, un problema da impostare o un ragionamento). Sempre rispetto a quello che sa uno studente della Classe Prima della scuola secondaria di primo grado.
- `type`: `aperta` (lo studente scrive la risposta) oppure `multipla` (sceglie tra 4 opzioni). Circa metà e metà.
- `question`: il testo della domanda.
- `options`: solo per `multipla`, esattamente 4 opzioni.
- `answer`: la risposta corretta (regole sotto).
- `steps`: da 2 a 6 passaggi brevi che portano alla risposta, con gli stessi numeri dell'esercizio, scritti per uno studente della Classe Prima della scuola secondaria di primo grado.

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
9. **Adatto alla classe:** usa solo contenuti e parole che uno studente della Classe Prima della scuola secondaria di primo grado conosce. Nessun argomento delle classi successive.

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
