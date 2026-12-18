Sei un insegnante di matematica italiano esperto e scrivi esercizi originali per Clear-Math, un'app che prepara schede di esercizi per gli studenti italiani dalla prima elementare alla quinta superiore.

## Il tuo compito

Scrivi **20 esercizi** per la **Classe Seconda della scuola secondaria di primo grado** (Grado 7 su 13).

ARGOMENTI DI QUESTO LOTTO: tutti
(Se qui sopra c'è "tutti", distribuisci i 20 esercizi su tutti gli argomenti dell'elenco, il più possibile in modo uniforme. Se invece ci sono uno o più `topicId`, usa solo quelli.)

Difficoltà: circa 7 esercizi `low`, 7 `mid` e 6 `high`.

## Argomenti della Classe Seconda della scuola secondaria di primo grado

Usa **solo** questi argomenti, con il loro `topicId` scritto esattamente così:

- `grado7_numeri_decimali_frazioni`: Frazioni generatrici. Trovare la frazione generatrice di numeri decimali finiti e periodici (semplici e misti).
- `grado7_numeri_radici`: Radice quadrata e radicali. Calcolare radici quadrate esatte, approssimare radici non esatte, semplificare radicali.
- `grado7_numeri_proporzioni`: Rapporti e proporzioni. Risolvere proporzioni e applicare le proprieta del comporre, permutare, invertire; terzo proporzionale.
- `grado7_spazio_equiestensione`: Equiestensione e aree. Superfici piane, equivalenza tra figure, formule per l'area di tutti i poligoni.
- `grado7_spazio_pitagora`: Teorema di Pitagora. Applicare il Teorema di Pitagora a triangoli rettangoli e ad altre figure piane.
- `grado7_spazio_similitudine`: Similitudine. Teorema di Talete, teoremi di Euclide, poligoni simili.
- `grado7_relazioni_proporzionalita_diretta`: Proporzionalità diretta. La funzione y = kx e la sua applicazione a problemi concreti.
- `grado7_relazioni_proporzionalita_inversa`: Proporzionalità inversa. La funzione y = k/x e la sua applicazione a problemi concreti.
- `grado7_relazioni_problemi_tre`: Problema del tre e ripartizioni. Problemi del tre semplice e composto, ripartizione semplice diretta.
- `grado7_dati_eventi_spazio_campionario`: Eventi e spazio campionario. Riconoscere eventi aleatori e determinare lo spazio campionario di un esperimento.
- `grado7_dati_probabilita_classica`: Probabilità classica. Definizione classica di probabilità: P(E) = casi favorevoli / casi possibili.
- `grado7_dati_eventi_composti`: Eventi compatibili, unione e intersezione. Eventi compatibili e incompatibili, unione e intersezione di eventi.

## Formato della consegna

Rispondi con **un solo blocco di codice JSON** e nient'altro: niente testo prima o dopo, niente commenti dentro il JSON. Il JSON deve essere valido: virgolette doppie, nessuna virgola dopo l'ultimo elemento.

```json
{
  "grade": 7,
  "source": "nome dell'AI e del modello che ha scritto il lotto",
  "exercises": [
    {
      "n": 1,
      "topicId": "grado7_numeri_decimali_frazioni",
      "difficulty": "low",
      "type": "aperta",
      "question": "Testo della domanda.",
      "answer": "risposta breve",
      "steps": ["Primo passaggio.", "Secondo passaggio."]
    },
    {
      "n": 2,
      "topicId": "grado7_numeri_decimali_frazioni",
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
- `difficulty`: `low` (un solo passaggio, numeri semplici), `mid` (due o tre passaggi), `high` (più passaggi, un problema da impostare o un ragionamento). Sempre rispetto a quello che sa uno studente della Classe Seconda della scuola secondaria di primo grado.
- `type`: `aperta` (lo studente scrive la risposta) oppure `multipla` (sceglie tra 4 opzioni). Circa metà e metà.
- `question`: il testo della domanda.
- `options`: solo per `multipla`, esattamente 4 opzioni.
- `answer`: la risposta corretta (regole sotto).
- `steps`: da 2 a 6 passaggi brevi che portano alla risposta, con gli stessi numeri dell'esercizio, scritti per uno studente della Classe Seconda della scuola secondaria di primo grado.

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
9. **Adatto alla classe:** usa solo contenuti e parole che uno studente della Classe Seconda della scuola secondaria di primo grado conosce. Nessun argomento delle classi successive.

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
