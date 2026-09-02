/**
 * Generatori di Esercizi per Grado 4 - Nucleo Relazioni e Funzioni
 * Basato sul programma ministeriale italiano
 *
 * Argomenti coperti:
 * - Sistema Monetario Europeo (Euro)
 * - Sistema Metrico Decimale
 * - Problemi con frazioni e percentuali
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
// GENERATORE: SISTEMA MONETARIO EUROPEO
// ============================================================================

export function generateEuroExercises(topicId, difficulty = DIFFICULTY.LOW, count = 10) {
  const exercises = [];
  const oggetti = ['quaderni', 'penne', 'zaini', 'giochi'];

  for (let i = 0; i < count; i++) {
    let question, answer, hints;
    const oggetto = randomChoice(oggetti);

    if (difficulty === DIFFICULTY.LOW) {
      const variant = randomChoice(['costo_totale', 'quanti_comprare']);

      switch (variant) {
        case 'costo_totale': {
          const prezzoUnitario = randomInt(2, 20);
          const quantita = randomInt(2, 8);
          question = `Un ${oggetto.slice(0, -1)} costa ${prezzoUnitario} euro. Quanto costano ${quantita} ${oggetto}?`;
          answer = (prezzoUnitario * quantita).toString() + ' euro';
          hints = [`Moltiplica il costo unitario per la quantita: ${prezzoUnitario} x ${quantita}`];
          break;
        }
        case 'quanti_comprare': {
          const prezzoUnitario = randomInt(2, 10);
          const quantitaAcquistabile = randomInt(2, 8);
          const budget = prezzoUnitario * quantitaAcquistabile;
          question = `Un ${oggetto.slice(0, -1)} costa ${prezzoUnitario} euro. Hai ${budget} euro. Quanti ${oggetto} puoi comprare al massimo?`;
          answer = quantitaAcquistabile.toString();
          hints = [`Dividi il budget per il prezzo unitario: ${budget} : ${prezzoUnitario}`];
          break;
        }
      }

    } else if (difficulty === DIFFICULTY.MID) {
      const variant = randomChoice(['costo_unitario', 'resto']);

      switch (variant) {
        case 'costo_unitario': {
          const costoTotale = randomInt(20, 100);
          const quantita = randomInt(2, 10);
          question = `${quantita} ${oggetto} costano in totale ${costoTotale} euro. Qual e il costo unitario?`;
          answer = (costoTotale / quantita).toString() + ' euro';
          hints = [`Dividi il costo totale per la quantita: ${costoTotale} : ${quantita}`];
          break;
        }
        case 'resto': {
          const prezzoUnitario = randomInt(3, 15);
          const quantita = randomInt(2, 6);
          const spesa = prezzoUnitario * quantita;
          const pagato = spesa + randomInt(1, 20);
          question = `Compri ${quantita} ${oggetto} a ${prezzoUnitario} euro l'una e paghi con ${pagato} euro. Quanto resto ricevi?`;
          answer = (pagato - spesa).toString() + ' euro';
          hints = [`Calcola la spesa totale (${quantita} x ${prezzoUnitario}), poi sottrai da ${pagato}`];
          break;
        }
      }

    } else {
      const variant = randomChoice(['guadagno_totale', 'guadagno_unitario']);

      switch (variant) {
        case 'guadagno_totale': {
          const costoAcquisto = randomInt(5, 15);
          const costoVendita = costoAcquisto + randomInt(2, 10);
          const quantita = randomInt(5, 20);
          question = `Un negoziante compra ${oggetto} a ${costoAcquisto} euro l'una e le rivende a ${costoVendita} euro l'una. Qual e il guadagno totale vendendo ${quantita} ${oggetto}?`;
          answer = ((costoVendita - costoAcquisto) * quantita).toString() + ' euro';
          hints = [`Il guadagno unitario e ${costoVendita} - ${costoAcquisto}, poi moltiplica per ${quantita}`];
          break;
        }
        case 'guadagno_unitario': {
          const costoAcquisto = randomInt(5, 15);
          const quantita = randomInt(5, 20);
          const guadagnoTotale = randomInt(20, 100);
          question = `Un negoziante compra ${quantita} ${oggetto} a ${costoAcquisto} euro l'una. Le rivende tutte guadagnando in totale ${guadagnoTotale} euro. Qual e il guadagno per ogni singolo ${oggetto.slice(0, -1)}?`;
          answer = (guadagnoTotale / quantita).toString() + ' euro';
          hints = [`Dividi il guadagno totale per la quantita venduta: ${guadagnoTotale} : ${quantita}`];
          break;
        }
      }
    }

    exercises.push(makeExercise(topicId, i, { question, answer, difficulty, hints, generator: 'generateEuroExercises' }));
  }

  return exercises;
}

// ============================================================================
// GENERATORE: SISTEMA METRICO DECIMALE
// ============================================================================

export function generateSistemaMetricoExercises(topicId, difficulty = DIFFICULTY.LOW, count = 10) {
  const exercises = [];

  for (let i = 0; i < count; i++) {
    let question, answer, hints;

    if (difficulty === DIFFICULTY.LOW) {
      const variant = randomChoice(['km_a_metri', 'metri_a_km']);

      switch (variant) {
        case 'km_a_metri': {
          const km = randomInt(1, 20);
          question = `Converti in metri: ${km} km`;
          answer = (km * 1000).toString() + ' m';
          hints = ['1 km = 1000 m'];
          break;
        }
        case 'metri_a_km': {
          const km = randomInt(1, 20);
          const m = km * 1000;
          question = `Converti in chilometri: ${m} m`;
          answer = km.toString() + ' km';
          hints = ['1000 m = 1 km'];
          break;
        }
      }

    } else if (difficulty === DIFFICULTY.MID) {
      const exerciseType = randomChoice(['massa', 'capacita']);
      if (exerciseType === 'massa') {
        const kg = randomInt(1, 20);
        question = `Converti in grammi: ${kg} kg`;
        answer = (kg * 1000).toString() + ' g';
        hints = ['1 kg = 1000 g'];
      } else {
        const hl = randomInt(1, 10);
        question = `Converti in litri: ${hl} hl (ettolitri)`;
        answer = (hl * 100).toString() + ' l';
        hints = ['1 ettolitro = 100 litri'];
      }

    } else {
      const variant = randomChoice(['somma_unita', 'scomponi_mm']);
      const m = randomInt(1, 5);
      const cm = randomInt(10, 99);
      const mm = randomInt(1, 9);
      const totaleInMm = m * 1000 + cm * 10 + mm;

      switch (variant) {
        case 'somma_unita': {
          question = `Converti in millimetri e somma: ${m} m + ${cm} cm + ${mm} mm`;
          answer = totaleInMm.toString() + ' mm';
          hints = ['1 m = 1000 mm, 1 cm = 10 mm'];
          break;
        }
        case 'scomponi_mm': {
          question = `Un segmento misura ${totaleInMm} mm. Quanti metri interi contiene?`;
          answer = m.toString() + ' m (con ' + (totaleInMm - m * 1000) + ' mm rimanenti)';
          hints = [`Dividi ${totaleInMm} per 1000 e prendi la parte intera`];
          break;
        }
      }
    }

    exercises.push(makeExercise(topicId, i, { question, answer, difficulty, hints, generator: 'generateSistemaMetricoExercises' }));
  }

  return exercises;
}

// ============================================================================
// GENERATORE: PROBLEMI CON FRAZIONI E PERCENTUALI
// ============================================================================

export function generateProblemiFrazioniExercises(topicId, difficulty = DIFFICULTY.LOW, count = 10) {
  const exercises = [];
  const nomi = ['Anna', 'Luca', 'Sara', 'Marco'];

  for (let i = 0; i < count; i++) {
    let question, answer, hints;
    const nome = randomChoice(nomi);

    if (difficulty === DIFFICULTY.LOW) {
      const variant = randomChoice(['pagine_lette', 'pagine_mancanti']);
      const den = randomChoice([2, 4]);
      const totale = den * randomInt(3, 15);

      switch (variant) {
        case 'pagine_lette': {
          question = `${nome} ha letto 1/${den} di un libro di ${totale} pagine. Quante pagine ha letto?`;
          answer = (totale / den).toString() + ' pagine';
          hints = [`Dividi ${totale} per ${den}`];
          break;
        }
        case 'pagine_mancanti': {
          const lette = totale / den;
          question = `${nome} ha letto 1/${den} di un libro di ${totale} pagine. Quante pagine gli mancano da leggere?`;
          answer = (totale - lette).toString() + ' pagine';
          hints = [`Calcola quante pagine ha letto (${totale} : ${den}), poi sottrai da ${totale}`];
          break;
        }
      }

    } else if (difficulty === DIFFICULTY.MID) {
      const variant = randomChoice(['speso_diretto', 'confronto_spese']);

      switch (variant) {
        case 'speso_diretto': {
          const perc = randomChoice([10, 25, 50]);
          const totale = randomInt(4, 20) * 10;
          question = `${nome} ha speso il ${perc}% dei suoi ${totale} euro di risparmi. Quanto ha speso?`;
          answer = ((totale * perc) / 100).toString() + ' euro';
          hints = [`Calcola il ${perc}% di ${totale}`];
          break;
        }
        case 'confronto_spese': {
          const totale1 = randomInt(4, 20) * 10;
          const perc1 = randomChoice([10, 25, 50]);
          const totale2 = randomInt(4, 20) * 10;
          const perc2 = randomChoice([10, 25, 50]);
          const speso1 = (totale1 * perc1) / 100;
          const speso2 = (totale2 * perc2) / 100;
          question = `${nome} ha ${totale1} euro e ne spende il ${perc1}%. Il suo amico ha ${totale2} euro e ne spende il ${perc2}%. Chi spende di piu in valore assoluto?`;
          answer = speso1 > speso2 ? nome : speso1 < speso2 ? 'il suo amico' : 'spendono la stessa cifra';
          hints = [`Calcola entrambe le spese: ${nome} spende ${speso1} euro, l'amico spende ${speso2} euro`];
          break;
        }
      }

    } else {
      const variant = randomChoice(['rimanenza', 'trova_originale']);
      const perc = randomChoice([10, 25, 50]);
      const totaleOriginale = randomInt(4, 20) * 10;
      const speso = (totaleOriginale * perc) / 100;
      const rimasto = totaleOriginale - speso;

      switch (variant) {
        case 'rimanenza': {
          question = `${nome} aveva ${totaleOriginale} euro e ne ha spesi il ${perc}%. Quanti euro gli rimangono?`;
          answer = rimasto.toString() + ' euro';
          hints = [`Calcola lo speso (${perc}% di ${totaleOriginale}), poi sottrai dal totale`];
          break;
        }
        case 'trova_originale': {
          question = `${nome} ha speso il ${perc}% dei suoi risparmi e gli sono rimasti ${rimasto} euro. Quanto aveva all'inizio?`;
          answer = totaleOriginale.toString() + ' euro';
          hints = [`I ${rimasto} euro rimasti sono il ${100 - perc}% del totale originale`];
          break;
        }
      }
    }

    exercises.push(makeExercise(topicId, i, { question, answer, difficulty, hints, generator: 'generateProblemiFrazioniExercises' }));
  }

  return exercises;
}

// ============================================================================
// FUNZIONE DI ESPORTAZIONE PRINCIPALE
// ============================================================================

export function generateGrade4RelazioniEFunzioniExercises(topicId, difficulty = DIFFICULTY.LOW, count = 10) {
  const topicGenerators = {
    'grado4_relazioni_euro': generateEuroExercises,
    'grado4_relazioni_sistema_metrico': generateSistemaMetricoExercises,
    'grado4_relazioni_problemi_frazioni': generateProblemiFrazioniExercises
  };

  const generator = topicGenerators[topicId];

  if (generator) {
    return generator(topicId, difficulty, count);
  }

  console.warn(`Nessun generatore trovato per l'argomento: ${topicId}`);
  return generateEuroExercises(topicId, difficulty, count);
}
