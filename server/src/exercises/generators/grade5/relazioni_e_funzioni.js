/**
 * Generatori di Esercizi per Grado 5 - Nucleo Relazioni e Funzioni
 * Basato sul programma ministeriale italiano
 *
 * Argomenti coperti:
 * - Equivalenze avanzate (superficie, volume)
 * - Peso lordo, netto e tara
 * - Scala di ingrandimento e riduzione
 * - Problemi complessi
 */

import { randomInt, randomChoice } from '../../random.js';
import { DIFFICULTY } from '../../../data/constants.js';
import { createExerciseFactory } from '../../makeExercise.js';

// Costruzione comune degli esercizi (Tappa 19): qui solo le differenze di questo file
const makeExercise = createExerciseFactory({ estimatedTime: 4 });

// ============================================================================
// GENERATORE: EQUIVALENZE AVANZATE
// ============================================================================

export function generateEquivalenzeAvanzateExercises(topicId, difficulty = DIFFICULTY.LOW, count = 10) {
  const exercises = [];

  for (let i = 0; i < count; i++) {
    let question, answer, hints, template;

    if (difficulty === DIFFICULTY.LOW) {
      const variant = randomChoice(['metri_in_centimetri', 'centimetri_in_metri']);
      const m2 = randomInt(1, 20);
      switch (variant) {
        case 'metri_in_centimetri': {
          question = `Converti in cm2: ${m2} m2`;
          answer = (m2 * 10000).toString() + ' cm2';
          hints = ['1 m2 = 10.000 cm2'];
          template = {
            key: 'grado5.relazioni.equivalenze_avanzate.metri_in_centimetri',
            family: 'conversione',
            params: { m2 }
          };
          break;
        }
        case 'centimetri_in_metri': {
          question = `Converti in m2: ${m2 * 10000} cm2`;
          answer = m2.toString() + ' m2';
          hints = ['1 m2 = 10.000 cm2'];
          template = {
            key: 'grado5.relazioni.equivalenze_avanzate.centimetri_in_metri',
            family: 'conversione',
            params: { cm2: m2 * 10000 }
          };
          break;
        }
      }

    } else if (difficulty === DIFFICULTY.MID) {
      const variant = randomChoice(['metri_cubi', 'decimetri_cubi']);
      const m3 = randomInt(1, 10);
      switch (variant) {
        case 'metri_cubi': {
          question = `Converti in cm3: ${m3} m3`;
          answer = (m3 * 1000000).toString() + ' cm3';
          hints = ['1 m3 = 1.000.000 cm3'];
          template = {
            key: 'grado5.relazioni.equivalenze_avanzate.metri_cubi',
            family: 'conversione',
            params: { m3 }
          };
          break;
        }
        case 'decimetri_cubi': {
          question = `Converti in dm3: ${m3 * 1000000} cm3`;
          answer = (m3 * 1000).toString() + ' dm3';
          hints = ['1 dm3 = 1.000 cm3'];
          template = {
            key: 'grado5.relazioni.equivalenze_avanzate.decimetri_cubi',
            family: 'conversione',
            params: { cm3: m3 * 1000000 }
          };
          break;
        }
      }

    } else {
      const variant = randomChoice(['ettari_in_metri', 'metri_in_ettari']);
      const ha = randomInt(1, 20);
      switch (variant) {
        case 'ettari_in_metri': {
          question = `Converti in m2: ${ha} ettari (1 ettaro = 10.000 m2)`;
          answer = (ha * 10000).toString() + ' m2';
          hints = ['1 ettaro = 10.000 m2 (un quadrato di 100 m x 100 m)'];
          template = {
            key: 'grado5.relazioni.equivalenze_avanzate.ettari_in_metri',
            family: 'conversione',
            params: { ha }
          };
          break;
        }
        case 'metri_in_ettari': {
          question = `Converti in ettari: ${ha * 10000} m2 (1 ettaro = 10.000 m2)`;
          answer = ha.toString() + ' ettari';
          hints = ['Dividi i metri quadrati per 10.000'];
          template = {
            key: 'grado5.relazioni.equivalenze_avanzate.metri_in_ettari',
            family: 'conversione',
            params: { m2: ha * 10000 }
          };
          break;
        }
      }
    }

    exercises.push(makeExercise(topicId, i, { question, answer, difficulty, hints, generator: 'generateEquivalenzeAvanzateExercises', template }));
  }

  return exercises;
}

// ============================================================================
// GENERATORE: PESO LORDO, NETTO E TARA
// ============================================================================

export function generatePesoLordoNettoExercises(topicId, difficulty = DIFFICULTY.LOW, count = 10) {
  const exercises = [];

  for (let i = 0; i < count; i++) {
    let question, answer, hints, template;

    if (difficulty === DIFFICULTY.LOW) {
      const variant = randomChoice(['lordo', 'lordo_piu_contenitori']);
      const netto = randomInt(500, 5000);
      const tara = randomInt(50, 500);
      switch (variant) {
        case 'lordo': {
          question = `Un pacco ha peso netto ${netto} g e tara ${tara} g. Qual è il peso lordo?`;
          answer = (netto + tara).toString() + ' g';
          hints = ['Peso lordo = peso netto + tara'];
          template = {
            key: 'grado5.relazioni.peso_lordo_netto.lordo',
            family: 'calcolo_diretto',
            params: { netto, tara }
          };
          break;
        }
        case 'lordo_piu_contenitori': {
          question = `Due pacchi identici hanno ciascuno peso netto ${netto} g e tara ${tara} g. ` +
            'Quanto pesano in tutto?';
          answer = ((netto + tara) * 2).toString() + ' g';
          hints = ['Somma netto e tara, poi moltiplica per due'];
          template = {
            key: 'grado5.relazioni.peso_lordo_netto.lordo_piu_contenitori',
            family: 'problema_contesto',
            params: { netto, tara }
          };
          break;
        }
      }

    } else if (difficulty === DIFFICULTY.MID) {
      const variant = randomChoice(['netto', 'netto_piu_pacchi']);
      const lordo = randomInt(1000, 6000);
      const tara = randomInt(50, 500);
      switch (variant) {
        case 'netto': {
          question = `Un pacco ha peso lordo ${lordo} g e tara ${tara} g. Qual è il peso netto?`;
          answer = (lordo - tara).toString() + ' g';
          hints = ['Peso netto = peso lordo - tara'];
          template = {
            key: 'grado5.relazioni.peso_lordo_netto.netto',
            family: 'calcolo_diretto',
            params: { lordo, tara }
          };
          break;
        }
        case 'netto_piu_pacchi': {
          question = `Tre pacchi identici pesano ciascuno ${lordo} g lordi e hanno ciascuno tara ${tara} g. ` +
            'Qual è il peso netto totale?';
          answer = ((lordo - tara) * 3).toString() + ' g';
          hints = ['Trova il netto di un pacco e moltiplica per tre'];
          template = {
            key: 'grado5.relazioni.peso_lordo_netto.netto_piu_pacchi',
            family: 'problema_contesto',
            params: { lordo, tara }
          };
          break;
        }
      }

    } else {
      const variant = randomChoice(['tara', 'tara_singola']);
      const lordo = randomInt(1000, 6000);
      const netto = randomInt(500, lordo - 100);
      switch (variant) {
        case 'tara': {
          question = `Un pacco ha peso lordo ${lordo} g e peso netto ${netto} g. Qual è la tara?`;
          answer = (lordo - netto).toString() + ' g';
          hints = ['Tara = peso lordo - peso netto'];
          template = {
            key: 'grado5.relazioni.peso_lordo_netto.tara',
            family: 'calcolo_diretto',
            params: { lordo, netto }
          };
          break;
        }
        case 'tara_singola': {
          question = `Due pacchi identici pesano insieme ${lordo * 2} g lordi e ${netto * 2} g netti. ` +
            'Qual è la tara di un pacco?';
          answer = (lordo - netto).toString() + ' g';
          hints = ['Sottrai il netto totale dal lordo totale e dividi per due'];
          template = {
            key: 'grado5.relazioni.peso_lordo_netto.tara_singola',
            family: 'problema_contesto',
            params: { lordoTotale: lordo * 2, nettoTotale: netto * 2 }
          };
          break;
        }
      }
    }

    exercises.push(makeExercise(topicId, i, { question, answer, difficulty, hints, generator: 'generatePesoLordoNettoExercises', template }));
  }

  return exercises;
}

// ============================================================================
// GENERATORE: SCALA DI INGRANDIMENTO E RIDUZIONE
// ============================================================================

export function generateScalaExercises(topicId, difficulty = DIFFICULTY.LOW, count = 10) {
  const exercises = [];

  for (let i = 0; i < count; i++) {
    let question, answer, hints, template;

    if (difficulty === DIFFICULTY.LOW) {
      const variant = randomChoice(['distanza_reale_cm', 'distanza_mappa_cm']);
      const scala = randomChoice([100, 1000, 10000]);
      const cmMappa = randomInt(2, 20);
      const distanzaRealeCm = cmMappa * scala;
      switch (variant) {
        case 'distanza_reale_cm': {
          question = `Su una mappa in scala 1:${scala}, una distanza misura ${cmMappa} cm. ` +
            'Quanti cm rappresenta nella realtà?';
          answer = distanzaRealeCm.toString() + ' cm';
          hints = [`Moltiplica ${cmMappa} per ${scala}`];
          template = {
            key: 'grado5.relazioni.scala.distanza_reale_cm',
            family: 'calcolo_diretto',
            params: { scala, cmMappa }
          };
          break;
        }
        case 'distanza_mappa_cm': {
          question = `Una distanza reale di ${distanzaRealeCm} cm è disegnata in scala 1:${scala}. ` +
            'Quanti cm misura sulla mappa?';
          answer = cmMappa.toString() + ' cm';
          hints = [`Dividi la distanza reale per ${scala}`];
          template = {
            key: 'grado5.relazioni.scala.distanza_mappa_cm',
            family: 'dato_mancante',
            params: { distanzaRealeCm, scala }
          };
          break;
        }
      }

    } else if (difficulty === DIFFICULTY.MID) {
      const variant = randomChoice(['distanza_reale_m', 'distanza_mappa_m']);
      const scala = randomChoice([1000, 5000, 10000, 100000]);
      const cmMappa = randomInt(2, 20);
      const distanzaRealeM = (cmMappa * scala) / 100;
      switch (variant) {
        case 'distanza_reale_m': {
          question = `Su una mappa in scala 1:${scala}, una distanza misura ${cmMappa} cm. ` +
            'Quanti metri rappresenta nella realtà?';
          answer = distanzaRealeM.toString() + ' m';
          hints = [`Calcola ${cmMappa} x ${scala}, poi converti in metri dividendo per 100`];
          template = {
            key: 'grado5.relazioni.scala.distanza_reale_m',
            family: 'calcolo_diretto',
            params: { scala, cmMappa }
          };
          break;
        }
        case 'distanza_mappa_m': {
          question = `Una distanza reale di ${distanzaRealeM} m è rappresentata in scala 1:${scala}. ` +
            'Quanti cm misura sulla mappa?';
          answer = cmMappa.toString() + ' cm';
          hints = ['Converti i metri in centimetri e dividi per il denominatore della scala'];
          template = {
            key: 'grado5.relazioni.scala.distanza_mappa_m',
            family: 'dato_mancante',
            params: { distanzaRealeM, scala }
          };
          break;
        }
      }

    } else {
      const variant = randomChoice(['distanza_mappa_km', 'scala_da_distanze']);
      const scala = randomChoice([25000, 50000, 100000]);
      const distanzaRealeKm = randomInt(1, 20);
      const cmMappa = (distanzaRealeKm * 100000) / scala;
      switch (variant) {
        case 'distanza_mappa_km': {
          question = `Su una mappa in scala 1:${scala}, quanti cm rappresentano ` +
            `una distanza reale di ${distanzaRealeKm} km?`;
          answer = cmMappa.toString() + ' cm';
          hints = [`Converti ${distanzaRealeKm} km in cm (x 100.000), poi dividi per ${scala}`];
          template = {
            key: 'grado5.relazioni.scala.distanza_mappa_km',
            family: 'dato_mancante',
            params: { scala, distanzaRealeKm }
          };
          break;
        }
        case 'scala_da_distanze': {
          question = `Su una mappa ${cmMappa} cm rappresentano ${distanzaRealeKm} km reali. ` +
            'Qual è la scala? Scrivila nella forma 1:n.';
          answer = `1:${scala}`;
          hints = ['Converti i km in cm e dividi per i cm sulla mappa'];
          template = {
            key: 'grado5.relazioni.scala.scala_da_distanze',
            family: 'dato_mancante',
            params: { cmMappa, distanzaRealeKm }
          };
          break;
        }
      }
    }

    exercises.push(makeExercise(topicId, i, { question, answer, difficulty, hints, generator: 'generateScalaExercises', template }));
  }

  return exercises;
}

// ============================================================================
// GENERATORE: PROBLEMI COMPLESSI
// ============================================================================

export function generateProblemiComplessiExercises(topicId, difficulty = DIFFICULTY.LOW, count = 10) {
  const exercises = [];
  const nomi = ['Anna', 'Luca', 'Sara', 'Marco'];

  for (let i = 0; i < count; i++) {
    let question, answer, hints, template;
    const nome = randomChoice(nomi);

    if (difficulty === DIFFICULTY.LOW) {
      const variant = randomChoice(['divisione', 'totale']);
      const parti = randomInt(2, 4);
      const totale = parti * randomInt(5, 20);
      switch (variant) {
        case 'divisione': {
          question = `${nome} divide ${totale} euro in ${parti} parti uguali per i suoi amici. ` +
            'Quanto riceve ciascuno?';
          answer = (totale / parti).toString() + ' euro';
          hints = [`Dividi ${totale} per ${parti}`];
          template = {
            key: 'grado5.relazioni.problemi_complessi.divisione',
            family: 'problema_contesto',
            params: { totale, parti }
          };
          break;
        }
        case 'totale': {
          question = `${nome} dà ${totale / parti} euro a ciascuno di ${parti} amici. ` +
            'Quanti euro dà in tutto?';
          answer = totale.toString() + ' euro';
          hints = ['Moltiplica la quota di ciascuno per il numero di amici'];
          template = {
            key: 'grado5.relazioni.problemi_complessi.totale',
            family: 'problema_contesto',
            params: { quota: totale / parti, parti }
          };
          break;
        }
      }

    } else if (difficulty === DIFFICULTY.MID) {
      const variant = randomChoice(['distanza', 'durata']);
      const velocita = randomInt(40, 100);
      const tempo = randomInt(2, 6);
      switch (variant) {
        case 'distanza': {
          question = `${nome} viaggia a ${velocita} km/h per ${tempo} ore. Quanti km percorre?`;
          answer = (velocita * tempo).toString() + ' km';
          hints = ['Distanza = velocità x tempo'];
          template = {
            key: 'grado5.relazioni.problemi_complessi.distanza',
            family: 'problema_contesto',
            params: { velocita, tempo }
          };
          break;
        }
        case 'durata': {
          question = `${nome} percorre ${velocita * tempo} km a ${velocita} km/h costanti. Quante ore impiega?`;
          answer = tempo.toString() + ' ore';
          hints = ['Dividi la distanza per la velocità'];
          template = {
            key: 'grado5.relazioni.problemi_complessi.durata',
            family: 'problema_contesto',
            params: { distanza: velocita * tempo, velocita }
          };
          break;
        }
      }

    } else {
      const variant = randomChoice(['acconto', 'rata']);
      const partenza = randomInt(50, 200);
      const rate = randomInt(3, 8);
      const importoRata = randomInt(10, 30);
      const totalePagato = rate * importoRata;
      switch (variant) {
        case 'acconto': {
          question = `${nome} paga un debito di ${partenza + totalePagato} euro con ${rate} rate ` +
            `da ${importoRata} euro e un acconto iniziale. Quanto vale l'acconto?`;
          answer = partenza.toString() + ' euro';
          hints = [`Il totale meno le rate (${rate} x ${importoRata}) dà l'acconto`];
          template = {
            key: 'grado5.relazioni.problemi_complessi.acconto',
            family: 'problema_contesto',
            params: { debito: partenza + totalePagato, rate, importoRata }
          };
          break;
        }
        case 'rata': {
          question = `${nome} paga ${partenza + totalePagato} euro con un acconto di ${partenza} euro ` +
            `e ${rate} rate uguali. Quanto vale ciascuna rata?`;
          answer = importoRata.toString() + ' euro';
          hints = ['Sottrai l’acconto dal totale e dividi per il numero di rate'];
          template = {
            key: 'grado5.relazioni.problemi_complessi.rata',
            family: 'problema_contesto',
            params: { totale: partenza + totalePagato, acconto: partenza, rate }
          };
          break;
        }
      }
    }

    exercises.push(makeExercise(topicId, i, { question, answer, difficulty, hints, generator: 'generateProblemiComplessiExercises', template }));
  }

  return exercises;
}

// ============================================================================
// FUNZIONE DI ESPORTAZIONE PRINCIPALE
// ============================================================================

export function generateGrade5RelazioniEFunzioniExercises(topicId, difficulty = DIFFICULTY.LOW, count = 10) {
  const topicGenerators = {
    'grado5_relazioni_equivalenze_avanzate': generateEquivalenzeAvanzateExercises,
    'grado5_relazioni_peso_lordo_netto': generatePesoLordoNettoExercises,
    'grado5_relazioni_scala': generateScalaExercises,
    'grado5_relazioni_problemi_complessi': generateProblemiComplessiExercises
  };

  const generator = topicGenerators[topicId];

  if (generator) {
    return generator(topicId, difficulty, count);
  }

  console.warn(`Nessun generatore trovato per l'argomento: ${topicId}`);
  return generateEquivalenzeAvanzateExercises(topicId, difficulty, count);
}
