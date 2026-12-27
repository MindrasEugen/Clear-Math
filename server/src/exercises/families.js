/**
 * Famiglie di ragionamento degli esercizi (Tappa 19, ADR 0013).
 *
 * La famiglia dice QUALE TIPO DI RAGIONAMENTO chiede una variante, non di che argomento parla:
 * l'argomento c'è già (topicId). Così "trova l'area del triangolo" e "calcola il 15% di 80"
 * sono entrambi calcolo_diretto, mentre "trova la base dall'area" è dato_mancante.
 * Serve al monitoraggio della copertura (Tappa 20) e a variare il tipo di sforzo nello storico
 * dello studente (Tappa 21).
 *
 * Prima classificazione proposta da Claude e approvata dall'utente il 2026-12-27; ragionamento_spaziale e
 * ragionamento_logico aggiunte con l'okay dell'utente lo stesso giorno (servivano dal Grado 1).
 * Per aggiungere una famiglia: una riga qui, con una descrizione che la distingua dalle altre.
 */
export const FAMILIES = {
  calcolo_diretto: 'Applicare un\'operazione o una formula ai dati forniti (es. area dal lato, 15% di 80).',
  dato_mancante: 'Operazione inversa: trovare un dato partendo dal risultato (es. base dall\'area, prezzo prima dello sconto).',
  confronto: 'Confrontare o ordinare quantità, o dire se una supera una soglia.',
  conversione: 'Cambiare unità di misura o forma di scrittura senza cambiare la quantità (equivalenze, frazione ↔ decimale ↔ percentuale).',
  composizione_scomposizione: 'Comporre o scomporre un numero (valore posizionale, ordini di grandezza, fattori primi).',
  classificazione: 'Decidere se un oggetto ha una proprietà o a quale categoria appartiene (primo o composto, divisibile per 3, quale solido).',
  conoscenza: 'Ricordare una definizione o una proprietà fissa (nome di un elemento, numero di facce di un solido noto).',
  problema_contesto: 'Problema a parole in una situazione reale, con più passaggi da scegliere e collegare.',
  lettura_dati: 'Leggere e combinare dati da una tabella, un grafico o una rappresentazione.',
  ragionamento_statistico: 'Giudicare come si raccolgono o si interpretano i dati (campione rappresentativo, distorsioni).',
  regolarita: 'Trovare o continuare la regola di una sequenza o di uno schema.',
  ragionamento_spaziale: 'Ragionare su posizioni, direzioni, percorsi, simmetrie e relazioni tra linee nello spazio o su una griglia.',
  ragionamento_logico: 'Usare i connettivi (non, e, o) e i quantificatori (sempre, a volte, mai, sicuramente), o trovare l\'errore in un ragionamento.'
};

/** Elenco dei nomi delle famiglie. */
export const FAMILY_NAMES = Object.keys(FAMILIES);
