/**
 * Generatori di Esercizi per Grado 3 - Nucleo Relazioni e Funzioni
 * Basato sul programma ministeriale italiano
 *
 * Argomenti coperti:
 * - Unita di misura convenzionali (lunghezza, peso, capacita)
 * - Problemi aritmetici a due operazioni
 * - Diagrammi di flusso e schemi a albero
 */

import { randomInt, randomChoice } from '../../random.js';
import { DIFFICULTY } from '../../../data/constants.js';

function makeExercise(topicId, i, { question, answer, difficulty, hints, generator }) {
  return {
    id: `exercise_${topicId}_${i}_${Date.now()}`,
    topicId: topicId,
    type: 'aperta',
    question: question,
    answer: { type: 'string', value: answer },
    difficulty: difficulty,
    points: difficulty === DIFFICULTY.LOW ? 2 : difficulty === DIFFICULTY.MID ? 3 : 4,
    estimatedTime: 4,
    hints: hints || [],
    solution: `La risposta corretta e: ${answer}`,
    metadata: {
      author: 'ClearMath Generator',
      createdAt: new Date().toISOString(),
      version: '1.0',
      generator: generator,
      seed: randomInt(1000, 9999)
    }
  };
}

// ============================================================================
// GENERATORE: UNITA DI MISURA CONVENZIONALI
// ============================================================================

export function generateUnitaMisuraExercises(topicId, difficulty = DIFFICULTY.LOW, count = 10) {
  const exercises = [];

  for (let i = 0; i < count; i++) {
    let question, answer, hints;

    if (difficulty === DIFFICULTY.LOW) {
      const variant = randomChoice(['grandezza_a_unita', 'simbolo_a_grandezza']);
      const unita = randomChoice([
        { grandezza: 'lunghezza', unitaBase: 'metro', simbolo: 'm' },
        { grandezza: 'peso', unitaBase: 'grammo', simbolo: 'g' },
        { grandezza: 'capacita', unitaBase: 'litro', simbolo: 'l' }
      ]);

      switch (variant) {
        case 'grandezza_a_unita': {
          question = `Qual e l'unita di misura convenzionale base per la ${unita.grandezza}?`;
          answer = `${unita.unitaBase} (${unita.simbolo})`;
          hints = ['Pensa alle unita che usi per misurare distanze, pesi o liquidi'];
          break;
        }
        case 'simbolo_a_grandezza': {
          question = `Il simbolo "${unita.simbolo}" indica l'unita di misura del/della ${unita.grandezza}. Qual e la grandezza misurata?`;
          answer = unita.grandezza;
          hints = ['m = lunghezza, g = peso, l = capacita'];
          break;
        }
      }

    } else if (difficulty === DIFFICULTY.MID) {
      const variant = randomChoice(['metri_a_cm', 'cm_a_metri']);

      switch (variant) {
        case 'metri_a_cm': {
          const metri = randomInt(1, 20);
          question = `Quanti centimetri ci sono in ${metri} metri?`;
          answer = (metri * 100).toString() + ' cm';
          hints = ['1 metro = 100 centimetri'];
          break;
        }
        case 'cm_a_metri': {
          const metri = randomInt(1, 20);
          const cm = metri * 100;
          question = `Quanti metri ci sono in ${cm} centimetri?`;
          answer = metri.toString() + ' m';
          hints = ['100 centimetri = 1 metro'];
          break;
        }
      }

    } else {
      const exerciseType = randomChoice(['kg_g', 'l_ml']);
      if (exerciseType === 'kg_g') {
        const kg = randomInt(1, 10);
        const g = randomInt(0, 9) * 100;
        question = `Converti in grammi: ${kg} kg e ${g} g`;
        answer = (kg * 1000 + g).toString() + ' g';
        hints = ['1 kg = 1000 g'];
      } else {
        const l = randomInt(1, 10);
        const ml = randomInt(0, 9) * 100;
        question = `Converti in millilitri: ${l} l e ${ml} ml`;
        answer = (l * 1000 + ml).toString() + ' ml';
        hints = ['1 litro = 1000 ml'];
      }
    }

    exercises.push(makeExercise(topicId, i, { question, answer, difficulty, hints, generator: 'generateUnitaMisuraExercises' }));
  }

  return exercises;
}

// ============================================================================
// GENERATORE: PROBLEMI A DUE OPERAZIONI
// ============================================================================

export function generateProblemiDueOperazioniExercises(topicId, difficulty = DIFFICULTY.LOW, count = 10) {
  const exercises = [];
  const nomi = ['Anna', 'Luca', 'Sara', 'Marco', 'Giulia'];
  const oggetti = ['figurine', 'biglie', 'caramelle', 'matite'];

  for (let i = 0; i < count; i++) {
    let question, answer, hints;
    const nome = randomChoice(nomi);
    const oggetto = randomChoice(oggetti);

    if (difficulty === DIFFICULTY.LOW) {
      const variant = randomChoice(['sottrai_poi_aggiungi', 'aggiungi_poi_sottrai']);

      switch (variant) {
        case 'sottrai_poi_aggiungi': {
          const a = randomInt(10, 30);
          const b = randomInt(5, 15);
          const c = randomInt(5, 15);
          question = `${nome} ha ${a} ${oggetto}. Ne regala ${b} a un amico e ne compra altre ${c}. Quante ${oggetto} ha alla fine?`;
          answer = (a - b + c).toString();
          hints = [`Prima sottrai ${b}, poi aggiungi ${c}`];
          break;
        }
        case 'aggiungi_poi_sottrai': {
          const a = randomInt(10, 30);
          const b = randomInt(5, 15);
          const c = randomInt(1, a + b - 1);
          question = `${nome} ha ${a} ${oggetto}. Ne riceve altre ${b} in regalo, poi ne perde ${c}. Quante ${oggetto} ha alla fine?`;
          answer = (a + b - c).toString();
          hints = [`Prima aggiungi ${b}, poi sottrai ${c}`];
          break;
        }
      }

    } else if (difficulty === DIFFICULTY.MID) {
      const variant = randomChoice(['moltiplica_poi_sottrai', 'moltiplica_poi_aggiungi']);

      switch (variant) {
        case 'moltiplica_poi_sottrai': {
          const gruppi = randomInt(3, 8);
          const perGruppo = randomInt(3, 9);
          const regalate = randomInt(2, gruppi * perGruppo - 5);
          question = `${nome} compra ${gruppi} pacchetti da ${perGruppo} ${oggetto} ciascuno, poi ne regala ${regalate}. Quante ${oggetto} gli restano?`;
          answer = (gruppi * perGruppo - regalate).toString();
          hints = ['Prima moltiplica per trovare il totale, poi sottrai le regalate'];
          break;
        }
        case 'moltiplica_poi_aggiungi': {
          const gruppi = randomInt(3, 8);
          const perGruppo = randomInt(3, 9);
          const ricevute = randomInt(2, 15);
          question = `${nome} ha ${gruppi} pacchetti da ${perGruppo} ${oggetto} ciascuno, poi ne riceve altre ${ricevute} in regalo. Quante ${oggetto} ha in totale?`;
          answer = (gruppi * perGruppo + ricevute).toString();
          hints = ['Prima moltiplica per trovare il totale dei pacchetti, poi aggiungi quelle ricevute in regalo'];
          break;
        }
      }

    } else {
      const variant = randomChoice(['resto', 'due_prodotti']);

      switch (variant) {
        case 'resto': {
          const prezzoUnitario = randomInt(2, 10);
          const quantita = randomInt(3, 8);
          const pagato = randomInt(50, 100);
          const spesa = prezzoUnitario * quantita;
          question = `${nome} compra ${quantita} ${oggetto} a ${prezzoUnitario} euro l'una. Se paga con ${pagato} euro, quanto resto riceve?`;
          answer = (pagato - spesa).toString() + ' euro';
          hints = [`Calcola prima la spesa totale: ${quantita} x ${prezzoUnitario}, poi sottrai da ${pagato}`];
          break;
        }
        case 'due_prodotti': {
          const oggetto2 = randomChoice(oggetti.filter(o => o !== oggetto));
          const prezzo1 = randomInt(2, 8);
          const qta1 = randomInt(2, 6);
          const prezzo2 = randomInt(2, 8);
          const qta2 = randomInt(2, 6);
          const spesaTotale = prezzo1 * qta1 + prezzo2 * qta2;
          question = `${nome} compra ${qta1} ${oggetto} a ${prezzo1} euro l'una e ${qta2} ${oggetto2} a ${prezzo2} euro l'una. Quanto spende in totale?`;
          answer = spesaTotale.toString() + ' euro';
          hints = [`Calcola le due spese separatamente (${qta1}x${prezzo1} e ${qta2}x${prezzo2}), poi sommale`];
          break;
        }
      }
    }

    exercises.push(makeExercise(topicId, i, { question, answer, difficulty, hints, generator: 'generateProblemiDueOperazioniExercises' }));
  }

  return exercises;
}

// ============================================================================
// GENERATORE: DIAGRAMMI DI FLUSSO E SCHEMI A ALBERO
// ============================================================================

export function generateDiagrammiFlussoExercises(topicId, difficulty = DIFFICULTY.LOW, count = 10) {
  const exercises = [];

  for (let i = 0; i < count; i++) {
    let question, answer, hints;

    if (difficulty === DIFFICULTY.LOW) {
      const variant = randomChoice(['addizione', 'sottrazione']);

      switch (variant) {
        case 'addizione': {
          const num = randomInt(2, 10);
          const add = randomInt(2, 10);
          question = `Segui il diagramma di flusso: INIZIO -> prendi il numero ${num} -> aggiungi ${add} -> FINE. Qual e il risultato?`;
          answer = (num + add).toString();
          hints = ['Segui le frecce del diagramma in ordine'];
          break;
        }
        case 'sottrazione': {
          const num = randomInt(10, 20);
          const sub = randomInt(2, num - 1);
          question = `Segui il diagramma di flusso: INIZIO -> prendi il numero ${num} -> sottrai ${sub} -> FINE. Qual e il risultato?`;
          answer = (num - sub).toString();
          hints = ['Segui le frecce del diagramma in ordine'];
          break;
        }
      }

    } else if (difficulty === DIFFICULTY.MID) {
      const variant = randomChoice(['moltiplica_sottrai', 'aggiungi_moltiplica']);

      switch (variant) {
        case 'moltiplica_sottrai': {
          const num = randomInt(2, 10);
          const mul = randomInt(2, 5);
          const sub = randomInt(1, 5);
          question = `Diagramma di flusso: INIZIO -> prendi ${num} -> moltiplica per ${mul} -> sottrai ${sub} -> FINE. Qual e il risultato?`;
          answer = (num * mul - sub).toString();
          hints = ['Esegui i passaggi nell\'ordine indicato dalle frecce'];
          break;
        }
        case 'aggiungi_moltiplica': {
          const num = randomInt(2, 10);
          const add = randomInt(1, 5);
          const mul = randomInt(2, 5);
          question = `Diagramma di flusso: INIZIO -> prendi ${num} -> aggiungi ${add} -> moltiplica per ${mul} -> FINE. Qual e il risultato?`;
          answer = ((num + add) * mul).toString();
          hints = ['Esegui i passaggi nell\'ordine indicato dalle frecce'];
          break;
        }
      }

    } else {
      const variant = randomChoice(['schema_albero', 'flusso_tre_passi']);

      switch (variant) {
        case 'schema_albero': {
          const num = randomInt(10, 30);
          question = `In uno schema ad albero, un numero ${num} si divide in due rami: uno raddoppia il valore, l'altro lo dimezza (se possibile). Quali sono i due risultati?`;
          answer = `${num * 2} e ${num % 2 === 0 ? num / 2 : (num / 2).toFixed(1)}`;
          hints = ['Un ramo moltiplica per 2, l\'altro divide per 2'];
          break;
        }
        case 'flusso_tre_passi': {
          const num = randomInt(2, 8);
          const mul = randomInt(2, 4);
          const add = randomInt(1, 10);
          const sub = randomInt(1, 5);
          question = `Diagramma di flusso: INIZIO -> prendi ${num} -> moltiplica per ${mul} -> aggiungi ${add} -> sottrai ${sub} -> FINE. Qual e il risultato?`;
          answer = (num * mul + add - sub).toString();
          hints = ['Esegui ogni passaggio in ordine, uno alla volta'];
          break;
        }
      }
    }

    exercises.push(makeExercise(topicId, i, { question, answer, difficulty, hints, generator: 'generateDiagrammiFlussoExercises' }));
  }

  return exercises;
}

// ============================================================================
// FUNZIONE DI ESPORTAZIONE PRINCIPALE
// ============================================================================

export function generateGrade3RelazioniEFunzioniExercises(topicId, difficulty = DIFFICULTY.LOW, count = 10) {
  const topicGenerators = {
    'grado3_relazioni_unita_misura': generateUnitaMisuraExercises,
    'grado3_relazioni_problemi_due_operazioni': generateProblemiDueOperazioniExercises,
    'grado3_relazioni_diagrammi_flusso': generateDiagrammiFlussoExercises
  };

  const generator = topicGenerators[topicId];

  if (generator) {
    return generator(topicId, difficulty, count);
  }

  console.warn(`Nessun generatore trovato per l'argomento: ${topicId}`);
  return generateUnitaMisuraExercises(topicId, difficulty, count);
}
