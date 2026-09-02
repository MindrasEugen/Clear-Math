/**
 * Generatori di Esercizi per Grado 3 - Nucleo Spazio e Figure
 * Basato sul programma ministeriale italiano
 *
 * Argomenti coperti:
 * - Rette incidenti, parallele, perpendicolari
 * - Gli angoli (retto, acuto, ottuso, piatto, giro)
 * - I poligoni
 * - Classificazione dei triangoli
 * - Il perimetro
 */

import { randomInt, randomChoice } from '../../random.js';
import { DIFFICULTY } from '../../../data/constants.js';

function makeExercise(topicId, i, { question, answer, difficulty, hints, type = 'aperta', answerType = 'string', options, generator }) {
  const ex = {
    id: `exercise_${topicId}_${i}_${Date.now()}`,
    topicId: topicId,
    type: options ? 'multipla' : type,
    question: question,
    answer: { type: options ? 'multiple_choice' : answerType, value: answer },
    difficulty: difficulty,
    points: difficulty === DIFFICULTY.LOW ? 2 : difficulty === DIFFICULTY.MID ? 3 : 4,
    estimatedTime: 3,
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
  if (options) ex.options = options;
  return ex;
}

// ============================================================================
// GENERATORE: RETTE INCIDENTI, PARALLELE, PERPENDICOLARI
// ============================================================================

export function generateRetteExercises(topicId, difficulty = DIFFICULTY.LOW, count = 10) {
  const exercises = [];

  for (let i = 0; i < count; i++) {
    let question, answer, hints;

    if (difficulty === DIFFICULTY.LOW) {
      const variant = randomChoice(['definizione', 'vero_falso']);
      const tipo = randomChoice(['incidenti', 'parallele', 'perpendicolari']);
      const definizioni = {
        incidenti: 'due rette che si incontrano in un solo punto',
        parallele: 'due rette che non si incontrano mai, mantenendo sempre la stessa distanza',
        perpendicolari: 'due rette che si incontrano formando un angolo retto (90 gradi)'
      };

      switch (variant) {
        case 'definizione': {
          question = `Come si chiamano ${definizioni[tipo]}?`;
          answer = tipo;
          hints = ['Pensa a come si comportano le due rette tra loro'];
          break;
        }
        case 'vero_falso': {
          const isTrue = randomInt(0, 1) === 0;
          const altriTipi = ['incidenti', 'parallele', 'perpendicolari'].filter(t => t !== tipo);
          const claimedTipo = isTrue ? tipo : randomChoice(altriTipi);
          question = `Due rette ${definizioni[tipo]} si chiamano rette ${claimedTipo}. E corretto?`;
          answer = isTrue ? 'vero' : 'falso';
          hints = ['Confronta la definizione con il nome proposto'];
          break;
        }
      }

    } else if (difficulty === DIFFICULTY.MID) {
      const variant = randomChoice(['esempio', 'angolo_incidenti']);

      switch (variant) {
        case 'esempio': {
          const esempi = ['i binari di un treno', 'le righe di un quaderno', 'i due bracci di una croce', 'i lati opposti di un rettangolo'];
          const esempio = randomChoice(esempi);
          question = `Le rette rappresentate da ${esempio} sono parallele o perpendicolari?`;
          answer = esempio.includes('croce') ? 'perpendicolari' : 'parallele';
          hints = ['Le rette parallele non si incrociano mai, le perpendicolari formano un angolo retto'];
          break;
        }
        case 'angolo_incidenti': {
          question = 'Due rette incidenti formano sempre esattamente un angolo retto: e vero?';
          answer = 'falso';
          hints = ['Le rette incidenti si incontrano in un punto, ma l\'angolo formato puo essere qualsiasi valore, non solo 90 gradi. Solo le perpendicolari formano sempre un angolo retto'];
          break;
        }
      }

    } else {
      const variant = randomChoice(['spiega_riconoscimento', 'angoli_perpendicolari']);

      switch (variant) {
        case 'spiega_riconoscimento': {
          question = 'Disegna due rette perpendicolari e spiega come riconosci l\'angolo retto che formano.';
          answer = 'L\'angolo retto misura 90 gradi ed e riconoscibile con una squadra';
          hints = ['Usa una squadra per verificare che l\'angolo sia di 90 gradi'];
          break;
        }
        case 'angoli_perpendicolari': {
          question = 'Due rette perpendicolari si incontrano in un punto, formando 4 angoli. Quanto misura ciascuno di questi angoli?';
          answer = '90 gradi ciascuno';
          hints = ['Le rette perpendicolari dividono il piano intorno al punto di incontro in 4 angoli retti uguali'];
          break;
        }
      }
    }

    exercises.push(makeExercise(topicId, i, { question, answer, difficulty, hints, generator: 'generateRetteExercises' }));
  }

  return exercises;
}

// ============================================================================
// GENERATORE: GLI ANGOLI
// ============================================================================

export function generateAngoliExercises(topicId, difficulty = DIFFICULTY.LOW, count = 10) {
  const exercises = [];
  const angoli = { retto: 90, acuto: null, ottuso: null, piatto: 180, giro: 360 };

  for (let i = 0; i < count; i++) {
    let question, answer, hints, options;

    if (difficulty === DIFFICULTY.LOW) {
      const variant = randomChoice(['nome_a_gradi', 'gradi_a_nome']);
      const tipo = randomChoice(['retto', 'piatto', 'giro']);

      switch (variant) {
        case 'nome_a_gradi': {
          question = `Quanti gradi misura un angolo ${tipo}?`;
          answer = angoli[tipo].toString();
          hints = ['Retto = 90°, piatto = 180°, giro = 360°'];
          break;
        }
        case 'gradi_a_nome': {
          question = `Un angolo misura ${angoli[tipo]} gradi. Come si chiama questo angolo?`;
          answer = tipo;
          hints = ['Retto = 90°, piatto = 180°, giro = 360°'];
          break;
        }
      }

    } else if (difficulty === DIFFICULTY.MID) {
      const variant = randomChoice(['classifica', 'confronta']);

      switch (variant) {
        case 'classifica': {
          const gradi = randomInt(1, 180);
          let tipo;
          if (gradi < 90) tipo = 'acuto';
          else if (gradi === 90) tipo = 'retto';
          else if (gradi < 180) tipo = 'ottuso';
          else tipo = 'piatto';
          question = `Un angolo misura ${gradi} gradi. Che tipo di angolo e?`;
          answer = tipo;
          options = [
            { id: 'acuto', label: 'acuto (< 90°)', correct: tipo === 'acuto' },
            { id: 'retto', label: 'retto (= 90°)', correct: tipo === 'retto' },
            { id: 'ottuso', label: 'ottuso (tra 90° e 180°)', correct: tipo === 'ottuso' },
            { id: 'piatto', label: 'piatto (= 180°)', correct: tipo === 'piatto' }
          ];
          hints = ['Acuto: minore di 90°. Retto: uguale a 90°. Ottuso: tra 90° e 180°. Piatto: uguale a 180°'];
          break;
        }
        case 'confronta': {
          const g1 = randomInt(1, 179);
          let g2 = randomInt(1, 179);
          while (g2 === g1) g2 = randomInt(1, 179);
          question = `Un primo angolo misura ${g1} gradi, un secondo angolo misura ${g2} gradi. Quale dei due e piu ampio?`;
          answer = g1 > g2 ? `il primo (${g1}°)` : `il secondo (${g2}°)`;
          hints = ['Confronta direttamente i gradi: il valore piu alto indica l\'angolo piu ampio'];
          break;
        }
      }

    } else {
      const variant = randomChoice(['supplementari', 'complementari']);

      switch (variant) {
        case 'supplementari': {
          const a1 = randomInt(20, 80);
          question = `Due angoli formano un angolo piatto. Se il primo misura ${a1} gradi, quanto misura il secondo?`;
          answer = (180 - a1).toString();
          hints = ['La somma di due angoli che formano un angolo piatto e 180 gradi'];
          break;
        }
        case 'complementari': {
          const a1 = randomInt(10, 80);
          question = `Due angoli sono complementari (la loro somma e 90 gradi). Se il primo misura ${a1} gradi, quanto misura il secondo?`;
          answer = (90 - a1).toString();
          hints = ['La somma di due angoli complementari e 90 gradi'];
          break;
        }
      }
    }

    exercises.push(makeExercise(topicId, i, { question, answer, difficulty, hints, options, generator: 'generateAngoliExercises' }));
  }

  return exercises;
}

// ============================================================================
// GENERATORE: I POLIGONI
// ============================================================================

export function generatePoligoniExercises(topicId, difficulty = DIFFICULTY.LOW, count = 10) {
  const exercises = [];
  const poligoni = { triangolo: 3, quadrilatero: 4, pentagono: 5, esagono: 6, ettagono: 7, ottagono: 8 };
  const nomi = Object.keys(poligoni);

  for (let i = 0; i < count; i++) {
    let question, answer, hints;

    if (difficulty === DIFFICULTY.LOW) {
      const variant = randomChoice(['nome_a_lati', 'lati_a_nome']);
      const nome = randomChoice(nomi);

      switch (variant) {
        case 'nome_a_lati': {
          question = `Quanti lati ha un ${nome}?`;
          answer = poligoni[nome].toString();
          hints = ['Il nome del poligono spesso indica il numero di lati (es. "penta" = 5)'];
          break;
        }
        case 'lati_a_nome': {
          question = `Come si chiama il poligono con ${poligoni[nome]} lati?`;
          answer = nome;
          hints = ['Il nome del poligono spesso indica il numero di lati (es. "penta" = 5)'];
          break;
        }
      }

    } else if (difficulty === DIFFICULTY.MID) {
      const variant = randomChoice(['identifica', 'vero_falso_vertici']);
      const nome = randomChoice(nomi);
      const lati = poligoni[nome];

      switch (variant) {
        case 'identifica': {
          question = `Un poligono ha ${lati} lati e ${lati} vertici. Come si chiama?`;
          answer = nome;
          hints = ['In un poligono il numero di lati e uguale al numero di vertici'];
          break;
        }
        case 'vero_falso_vertici': {
          question = `In un ${nome} (${lati} lati), il numero di vertici e diverso dal numero di lati: e vero?`;
          answer = 'falso';
          hints = ['In ogni poligono, il numero di vertici e sempre uguale al numero di lati'];
          break;
        }
      }

    } else {
      const variant = randomChoice(['diagonali', 'confronto_diagonali']);

      switch (variant) {
        case 'diagonali': {
          const nome = randomChoice(nomi);
          const lati = poligoni[nome];
          const diagonali = Math.round((lati * (lati - 3)) / 2);
          question = `Quante diagonali ha un ${nome} (${lati} lati)? (formula: n(n-3)/2)`;
          answer = diagonali.toString();
          hints = [`Applica la formula: ${lati} x (${lati}-3) / 2`];
          break;
        }
        case 'confronto_diagonali': {
          const nome1 = randomChoice(nomi);
          let nome2 = randomChoice(nomi);
          while (nome2 === nome1) nome2 = randomChoice(nomi);
          const lati1 = poligoni[nome1];
          const lati2 = poligoni[nome2];
          const diag1 = Math.round((lati1 * (lati1 - 3)) / 2);
          const diag2 = Math.round((lati2 * (lati2 - 3)) / 2);
          question = `Quale poligono ha piu diagonali: un ${nome1} o un ${nome2}?`;
          answer = diag1 > diag2 ? nome1 : diag1 < diag2 ? nome2 : 'hanno lo stesso numero di diagonali';
          hints = [`Calcola le diagonali di entrambi con la formula n(n-3)/2: ${nome1} ha ${diag1}, ${nome2} ha ${diag2}`];
          break;
        }
      }
    }

    exercises.push(makeExercise(topicId, i, { question, answer, difficulty, hints, generator: 'generatePoligoniExercises' }));
  }

  return exercises;
}

// ============================================================================
// GENERATORE: CLASSIFICAZIONE DEI TRIANGOLI
// ============================================================================

export function generateClassificazioneTriangoliExercises(topicId, difficulty = DIFFICULTY.LOW, count = 10) {
  const exercises = [];

  for (let i = 0; i < count; i++) {
    let question, answer, hints;

    if (difficulty === DIFFICULTY.LOW) {
      const variant = randomChoice(['definizione', 'vero_falso']);
      const tipo = randomChoice(['equilatero', 'isoscele', 'scaleno']);
      const definizioni = {
        equilatero: 'tutti e tre i lati uguali',
        isoscele: 'due lati uguali e uno diverso',
        scaleno: 'tutti i lati diversi tra loro'
      };

      switch (variant) {
        case 'definizione': {
          question = `Un triangolo con ${definizioni[tipo]} come si chiama (classificazione per lati)?`;
          answer = tipo;
          hints = ['Pensa a quanti lati sono uguali'];
          break;
        }
        case 'vero_falso': {
          const isTrue = randomInt(0, 1) === 0;
          const altriTipi = ['equilatero', 'isoscele', 'scaleno'].filter(t => t !== tipo);
          const claimedTipo = isTrue ? tipo : randomChoice(altriTipi);
          question = `Un triangolo con ${definizioni[tipo]} si chiama triangolo ${claimedTipo}. E corretto?`;
          answer = isTrue ? 'vero' : 'falso';
          hints = ['Pensa a quanti lati sono uguali'];
          break;
        }
      }

    } else if (difficulty === DIFFICULTY.MID) {
      const variant = randomChoice(['definizione', 'vero_falso']);
      const tipo = randomChoice(['acutangolo', 'rettangolo', 'ottusangolo']);
      const definizioni = {
        acutangolo: 'tutti gli angoli acuti (minori di 90°)',
        rettangolo: 'un angolo retto (90°)',
        ottusangolo: 'un angolo ottuso (maggiore di 90°)'
      };

      switch (variant) {
        case 'definizione': {
          question = `Un triangolo con ${definizioni[tipo]} come si chiama (classificazione per angoli)?`;
          answer = tipo;
          hints = ['Pensa alla misura dei suoi angoli'];
          break;
        }
        case 'vero_falso': {
          const isTrue = randomInt(0, 1) === 0;
          const altriTipi = ['acutangolo', 'rettangolo', 'ottusangolo'].filter(t => t !== tipo);
          const claimedTipo = isTrue ? tipo : randomChoice(altriTipi);
          question = `Un triangolo con ${definizioni[tipo]} si chiama triangolo ${claimedTipo}. E corretto?`;
          answer = isTrue ? 'vero' : 'falso';
          hints = ['Pensa alla misura dei suoi angoli'];
          break;
        }
      }

    } else {
      const variant = randomChoice(['classifica_lati', 'lato_mancante_isoscele']);

      switch (variant) {
        case 'classifica_lati': {
          const l1 = randomInt(3, 10);
          const l2 = randomChoice([l1, randomInt(3, 10)]);
          let l3 = randomInt(3, 10);
          while (l1 + l2 <= l3 || l1 + l3 <= l2 || l2 + l3 <= l1) l3 = randomInt(3, 10);
          let tipo;
          if (l1 === l2 && l2 === l3) tipo = 'equilatero';
          else if (l1 === l2 || l2 === l3 || l1 === l3) tipo = 'isoscele';
          else tipo = 'scaleno';
          question = `Un triangolo ha lati di ${l1} cm, ${l2} cm e ${l3} cm. Come si classifica in base ai lati?`;
          answer = tipo;
          hints = ['Confronta le lunghezze dei tre lati'];
          break;
        }
        case 'lato_mancante_isoscele': {
          const latoUguale = randomInt(4, 12);
          const latoBase = randomInt(3, 10);
          const perimetro = latoUguale * 2 + latoBase;
          question = `Un triangolo isoscele ha due lati uguali e un perimetro di ${perimetro} cm. Se un lato uguale misura ${latoUguale} cm, quanto misura la base?`;
          answer = latoBase.toString() + ' cm';
          hints = [`Sottrai dal perimetro il doppio del lato uguale: ${perimetro} - 2x${latoUguale}`];
          break;
        }
      }
    }

    exercises.push(makeExercise(topicId, i, { question, answer, difficulty, hints, generator: 'generateClassificazioneTriangoliExercises' }));
  }

  return exercises;
}

// ============================================================================
// GENERATORE: IL PERIMETRO
// ============================================================================

export function generatePerimetroExercises(topicId, difficulty = DIFFICULTY.LOW, count = 10) {
  const exercises = [];

  for (let i = 0; i < count; i++) {
    let question, answer, hints;

    if (difficulty === DIFFICULTY.LOW) {
      const variant = randomChoice(['calcola_perimetro', 'trova_lato']);

      switch (variant) {
        case 'calcola_perimetro': {
          const lato = randomInt(3, 15);
          question = `Un quadrato ha il lato di ${lato} cm. Quanto misura il suo perimetro?`;
          answer = (lato * 4).toString() + ' cm';
          hints = ['Il perimetro del quadrato e lato x 4'];
          break;
        }
        case 'trova_lato': {
          const lato = randomInt(3, 15);
          const perimetro = lato * 4;
          question = `Un quadrato ha un perimetro di ${perimetro} cm. Quanto misura il lato?`;
          answer = lato.toString() + ' cm';
          hints = [`Dividi il perimetro per 4: ${perimetro} : 4`];
          break;
        }
      }

    } else if (difficulty === DIFFICULTY.MID) {
      const variant = randomChoice(['calcola_perimetro', 'trova_altezza']);

      switch (variant) {
        case 'calcola_perimetro': {
          const base = randomInt(4, 20);
          const altezza = randomInt(3, 15);
          question = `Un rettangolo ha base ${base} cm e altezza ${altezza} cm. Quanto misura il suo perimetro?`;
          answer = ((base + altezza) * 2).toString() + ' cm';
          hints = ['Il perimetro del rettangolo e (base + altezza) x 2'];
          break;
        }
        case 'trova_altezza': {
          const base = randomInt(4, 20);
          const altezza = randomInt(3, 15);
          const perimetro = (base + altezza) * 2;
          question = `Un rettangolo ha base ${base} cm e un perimetro di ${perimetro} cm. Quanto misura l'altezza?`;
          answer = altezza.toString() + ' cm';
          hints = [`Il perimetro e (base + altezza) x 2, quindi altezza = perimetro/2 - base`];
          break;
        }
      }

    } else {
      const variant = randomChoice(['perimetro_triangolo', 'confronto_perimetri']);

      switch (variant) {
        case 'perimetro_triangolo': {
          const lati = Array.from({ length: 3 }, () => randomInt(3, 20));
          question = `Un triangolo scaleno ha lati di ${lati.join(' cm, ')} cm. Quanto misura il perimetro?`;
          answer = lati.reduce((a, b) => a + b, 0).toString() + ' cm';
          hints = ['Il perimetro e la somma di tutti i lati'];
          break;
        }
        case 'confronto_perimetri': {
          const latoQuadrato = randomInt(5, 15);
          const baseRett = randomInt(4, 12);
          const altezzaRett = randomInt(4, 12);
          const perimQuadrato = latoQuadrato * 4;
          const perimRett = (baseRett + altezzaRett) * 2;
          question = `Un quadrato ha lato ${latoQuadrato} cm, un rettangolo ha base ${baseRett} cm e altezza ${altezzaRett} cm. Quale delle due figure ha il perimetro maggiore?`;
          answer = perimQuadrato > perimRett ? 'il quadrato' : perimQuadrato < perimRett ? 'il rettangolo' : 'hanno lo stesso perimetro';
          hints = [`Calcola entrambi i perimetri: quadrato = ${perimQuadrato} cm, rettangolo = ${perimRett} cm`];
          break;
        }
      }
    }

    exercises.push(makeExercise(topicId, i, { question, answer, difficulty, hints, type: 'calcolo', generator: 'generatePerimetroExercises' }));
  }

  return exercises;
}

// ============================================================================
// FUNZIONE DI ESPORTAZIONE PRINCIPALE
// ============================================================================

export function generateGrade3SpazioEFigureExercises(topicId, difficulty = DIFFICULTY.LOW, count = 10) {
  const topicGenerators = {
    'grado3_spazio_rette': generateRetteExercises,
    'grado3_spazio_angoli': generateAngoliExercises,
    'grado3_spazio_poligoni': generatePoligoniExercises,
    'grado3_spazio_classificazione_triangoli': generateClassificazioneTriangoliExercises,
    'grado3_spazio_perimetro': generatePerimetroExercises
  };

  const generator = topicGenerators[topicId];

  if (generator) {
    return generator(topicId, difficulty, count);
  }

  console.warn(`Nessun generatore trovato per l'argomento: ${topicId}`);
  return generateRetteExercises(topicId, difficulty, count);
}
