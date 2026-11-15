/**
 * Generatori di Esercizi per Grado 4 - Nucleo Spazio e Figure
 * Basato sul programma ministeriale italiano
 *
 * Argomenti coperti:
 * - Classificazione quadrilateri
 * - Concetto di superficie
 * - Area di rettangolo, quadrato e parallelogramma
 * - Trasformazioni isometriche
 */

import { randomInt, randomChoice } from '../../random.js';
import { DIFFICULTY } from '../../../data/constants.js';

function makeExercise(topicId, i, { question, answer, difficulty, hints, type = 'aperta', generator }) {
  return {
    id: `exercise_${topicId}_${i}_${Date.now()}`,
    topicId: topicId,
    type: type,
    question: question,
    answer: { type: 'string', value: answer },
    difficulty: difficulty,
    points: difficulty === DIFFICULTY.LOW ? 2 : difficulty === DIFFICULTY.MID ? 3 : 4,
    estimatedTime: 3,
    hints: hints || [],
    solution: `La risposta corretta è: ${answer}`,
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
// GENERATORE: CLASSIFICAZIONE QUADRILATERI
// ============================================================================

export function generateQuadrilateriExercises(topicId, difficulty = DIFFICULTY.LOW, count = 10) {
  const exercises = [];
  const quadrilateri = {
    quadrato: 'quattro lati uguali e quattro angoli retti',
    rettangolo: 'lati opposti uguali e quattro angoli retti',
    rombo: 'quattro lati uguali ma angoli non retti',
    parallelogramma: 'lati opposti paralleli e uguali',
    trapezio: 'solo una coppia di lati paralleli'
  };
  const nomi = Object.keys(quadrilateri);

  for (let i = 0; i < count; i++) {
    let question, answer, hints;

    if (difficulty === DIFFICULTY.LOW) {
      const variant = randomChoice(['definizione', 'vero_falso']);
      const nome = randomChoice(nomi);

      switch (variant) {
        case 'definizione': {
          question = `Quale quadrilatero ha ${quadrilateri[nome]}?`;
          answer = nome;
          hints = ['Pensa a lati e angoli caratteristici'];
          break;
        }
        case 'vero_falso': {
          const isTrue = randomInt(0, 1) === 0;
          const altriNomi = nomi.filter(n => n !== nome);
          const claimedNome = isTrue ? nome : randomChoice(altriNomi);
          question = `Un quadrilatero con ${quadrilateri[nome]} si chiama ${claimedNome}. È corretto?`;
          answer = isTrue ? 'vero' : 'falso';
          hints = ['Pensa a lati e angoli caratteristici'];
          break;
        }
      }

    } else if (difficulty === DIFFICULTY.MID) {
      const variant = randomChoice(['differenza', 'proprieta']);

      switch (variant) {
        case 'differenza': {
          const n1 = randomChoice(nomi);
          let n2 = randomChoice(nomi);
          while (n2 === n1) n2 = randomChoice(nomi);
          question = `Qual è la differenza tra ${n1} e ${n2}?`;
          answer = `${n1}: ${quadrilateri[n1]}; ${n2}: ${quadrilateri[n2]}`;
          hints = ['Confronta lati e angoli delle due figure'];
          break;
        }
        case 'proprieta': {
          const nome = randomChoice(nomi);
          question = `Descrivi le proprietà principali (lati e angoli) di un ${nome}.`;
          answer = quadrilateri[nome];
          hints = ['Pensa se i lati sono uguali, se sono paralleli, e se gli angoli sono retti'];
          break;
        }
      }

    } else {
      const variant = randomChoice(['quadrato_speciale', 'rettangolo_parallelogramma']);

      switch (variant) {
        case 'quadrato_speciale': {
          question = 'Il quadrato è un caso particolare di quale altro quadrilatero (in realtà di due)?';
          answer = 'rettangolo (ha angoli retti) e rombo (ha lati uguali)';
          hints = ['Il quadrato eredita proprietà sia dal rettangolo che dal rombo'];
          break;
        }
        case 'rettangolo_parallelogramma': {
          question = 'È vero che ogni rettangolo è anche un parallelogramma? Spiega perché.';
          answer = 'sì, perché il rettangolo ha lati opposti paralleli e uguali, che è proprio la definizione di parallelogramma';
          hints = ['Controlla se il rettangolo soddisfa la definizione di parallelogramma'];
          break;
        }
      }
    }

    exercises.push(makeExercise(topicId, i, { question, answer, difficulty, hints, generator: 'generateQuadrilateriExercises' }));
  }

  return exercises;
}

// ============================================================================
// GENERATORE: CONCETTO DI SUPERFICIE
// ============================================================================

export function generateSuperficieExercises(topicId, difficulty = DIFFICULTY.LOW, count = 10) {
  const exercises = [];

  for (let i = 0; i < count; i++) {
    let question, answer, hints;

    if (difficulty === DIFFICULTY.LOW) {
      const variant = randomChoice(['griglia', 'quadratini_necessari']);

      switch (variant) {
        case 'griglia': {
          const lato = randomInt(2, 8);
          question = `Un quadratino ha il lato di 1 cm. Se copri una superficie con ${lato * lato} quadratini disposti in una griglia ${lato}x${lato}, quanti cm² misura la superficie?`;
          answer = (lato * lato).toString() + ' cm2';
          hints = ['Ogni quadratino da 1 cm di lato copre 1 cm2 di superficie'];
          break;
        }
        case 'quadratini_necessari': {
          const righe = randomInt(2, 8);
          const colonne = randomInt(2, 8);
          question = `Vuoi coprire una superficie rettangolare con quadratini da 1 cm2 disposti in ${righe} righe e ${colonne} colonne. Quanti quadratini ti servono?`;
          answer = (righe * colonne).toString();
          hints = [`Moltiplica righe x colonne: ${righe} x ${colonne}`];
          break;
        }
      }

    } else if (difficulty === DIFFICULTY.MID) {
      const variant = randomChoice(['griglia', 'confronto']);

      switch (variant) {
        case 'griglia': {
          const righe = randomInt(3, 10);
          const colonne = randomInt(3, 10);
          question = `Una superficie è coperta da una griglia di ${righe} righe e ${colonne} colonne di quadratini da 1 cm2. Qual è l'estensione totale?`;
          answer = (righe * colonne).toString() + ' cm2';
          hints = [`Moltiplica righe x colonne: ${righe} x ${colonne}`];
          break;
        }
        case 'confronto': {
          const r1 = randomInt(3, 10);
          const c1 = randomInt(3, 10);
          const r2 = randomInt(3, 10);
          const c2 = randomInt(3, 10);
          const sup1 = r1 * c1;
          const sup2 = r2 * c2;
          question = `Una prima superficie è coperta da una griglia ${r1}x${c1}, una seconda da una griglia ${r2}x${c2} (quadratini da 1 cm2). Quale superficie è maggiore?`;
          answer = sup1 > sup2 ? 'la prima' : sup1 < sup2 ? 'la seconda' : 'sono uguali';
          hints = [`Calcola entrambe le estensioni: prima = ${sup1} cm2, seconda = ${sup2} cm2`];
          break;
        }
      }

    } else {
      const variant = randomChoice(['perimetro_vs_superficie', 'unita_misura']);

      switch (variant) {
        case 'perimetro_vs_superficie': {
          question = 'Spiega la differenza tra perimetro e superficie (area) di una figura piana.';
          answer = 'Il perimetro misura il contorno (in cm o m), la superficie misura l\'estensione interna (in cm2 o m2)';
          hints = ['Il perimetro è una lunghezza, la superficie è un\'area'];
          break;
        }
        case 'unita_misura': {
          question = 'Perché le unità di misura della superficie (cm2, m2) hanno un esponente "2", a differenza di quelle del perimetro (cm, m)?';
          answer = 'Perché la superficie è una misura bidimensionale (lunghezza x larghezza), mentre il perimetro è una misura di una sola dimensione (una lunghezza)';
          hints = ['Pensa a quante dimensioni misuri: una sola per il perimetro, due per la superficie'];
          break;
        }
      }
    }

    exercises.push(makeExercise(topicId, i, { question, answer, difficulty, hints, generator: 'generateSuperficieExercises' }));
  }

  return exercises;
}

// ============================================================================
// GENERATORE: AREA DI RETTANGOLO, QUADRATO E PARALLELOGRAMMA
// ============================================================================

export function generateAreaExercises(topicId, difficulty = DIFFICULTY.LOW, count = 10) {
  const exercises = [];

  for (let i = 0; i < count; i++) {
    let question, answer, hints;

    if (difficulty === DIFFICULTY.LOW) {
      const variant = randomChoice(['calcola_area', 'trova_lato']);

      switch (variant) {
        case 'calcola_area': {
          const lato = randomInt(3, 15);
          question = `Un quadrato ha il lato di ${lato} cm. Qual è la sua area?`;
          answer = (lato * lato).toString() + ' cm2';
          hints = ['Area del quadrato = lato x lato'];
          break;
        }
        case 'trova_lato': {
          const lato = randomChoice([3, 4, 5, 6, 7, 8, 9, 10, 11, 12]);
          const area = lato * lato;
          question = `Un quadrato ha un'area di ${area} cm2. Quanto misura il lato?`;
          answer = lato.toString() + ' cm';
          hints = [`Trova un numero che moltiplicato per se stesso dà ${area}`];
          break;
        }
      }

    } else if (difficulty === DIFFICULTY.MID) {
      const variant = randomChoice(['calcola_area', 'trova_altezza']);

      switch (variant) {
        case 'calcola_area': {
          const base = randomInt(4, 20);
          const altezza = randomInt(3, 15);
          question = `Un rettangolo ha base ${base} cm e altezza ${altezza} cm. Qual è la sua area?`;
          answer = (base * altezza).toString() + ' cm2';
          hints = ['Area del rettangolo = base x altezza'];
          break;
        }
        case 'trova_altezza': {
          const base = randomInt(4, 20);
          const altezza = randomInt(3, 15);
          const area = base * altezza;
          question = `Un rettangolo ha base ${base} cm e un'area di ${area} cm2. Quanto misura l'altezza?`;
          answer = altezza.toString() + ' cm';
          hints = [`Dividi l'area per la base: ${area} : ${base}`];
          break;
        }
      }

    } else {
      const variant = randomChoice(['calcola_area', 'confronto_rettangolo']);

      switch (variant) {
        case 'calcola_area': {
          const base = randomInt(5, 20);
          const altezza = randomInt(3, 15);
          question = `Un parallelogramma ha base ${base} cm e altezza (relativa alla base) ${altezza} cm. Qual è la sua area?`;
          answer = (base * altezza).toString() + ' cm2';
          hints = ['Area del parallelogramma = base x altezza (come il rettangolo)'];
          break;
        }
        case 'confronto_rettangolo': {
          const base = randomInt(5, 20);
          const altezza = randomInt(3, 15);
          question = `Un rettangolo e un parallelogramma hanno entrambi base ${base} cm e altezza ${altezza} cm. Quale dei due ha l'area maggiore?`;
          answer = 'hanno la stessa area';
          hints = ['La formula area = base x altezza vale sia per il rettangolo che per il parallelogramma'];
          break;
        }
      }
    }

    exercises.push(makeExercise(topicId, i, { question, answer, difficulty, hints, type: 'calcolo', generator: 'generateAreaExercises' }));
  }

  return exercises;
}

// ============================================================================
// GENERATORE: TRASFORMAZIONI ISOMETRICHE
// ============================================================================

export function generateTrasformazioniExercises(topicId, difficulty = DIFFICULTY.LOW, count = 10) {
  const exercises = [];

  for (let i = 0; i < count; i++) {
    let question, answer, hints;

    if (difficulty === DIFFICULTY.LOW) {
      const variant = randomChoice(['definizione', 'vero_falso']);
      const tipo = randomChoice(['traslazione', 'rotazione', 'riflessione']);
      const definizioni = {
        traslazione: 'una figura viene spostata senza ruotare né cambiare forma',
        rotazione: 'una figura viene fatta ruotare attorno a un punto fisso',
        riflessione: 'una figura viene "ribaltata" come in uno specchio'
      };

      switch (variant) {
        case 'definizione': {
          question = `Come si chiama la trasformazione in cui ${definizioni[tipo]}?`;
          answer = tipo;
          hints = ['Pensa a come si muove la figura'];
          break;
        }
        case 'vero_falso': {
          const isTrue = randomInt(0, 1) === 0;
          const altriTipi = ['traslazione', 'rotazione', 'riflessione'].filter(t => t !== tipo);
          const claimedTipo = isTrue ? tipo : randomChoice(altriTipi);
          question = `La trasformazione in cui ${definizioni[tipo]} si chiama ${claimedTipo}. È corretto?`;
          answer = isTrue ? 'vero' : 'falso';
          hints = ['Pensa a come si muove la figura'];
          break;
        }
      }

    } else if (difficulty === DIFFICULTY.MID) {
      const variant = randomChoice(['proprieta_invarianti', 'orientamento']);

      switch (variant) {
        case 'proprieta_invarianti': {
          question = 'Quali proprietà della figura originale restano invariate in tutte le trasformazioni isometriche (traslazione, rotazione, riflessione)?';
          answer = 'forma e dimensioni (lunghezze dei lati e ampiezza degli angoli)';
          hints = ['"Isometrico" significa che le misure non cambiano'];
          break;
        }
        case 'orientamento': {
          question = 'Quale tra traslazione, rotazione e riflessione è l\'unica che può invertire l\'orientamento di una figura (come nello specchio)?';
          answer = 'riflessione';
          hints = ['Pensa a quale trasformazione crea un\'immagine speculare'];
          break;
        }
      }

    } else {
      const variant = randomChoice(['esempio_reale', 'esempio_reale_2']);

      switch (variant) {
        case 'esempio_reale': {
          const oggetto = randomChoice(['una lancetta dell\'orologio', 'un\'immagine riflessa in uno specchio', 'un pezzo degli scacchi spostato in avanti']);
          let tipo;
          if (oggetto.includes('lancetta')) tipo = 'rotazione';
          else if (oggetto.includes('specchio')) tipo = 'riflessione';
          else tipo = 'traslazione';
          question = `Che trasformazione descrive il movimento di ${oggetto}?`;
          answer = tipo;
          hints = ['Osserva se il movimento è uno spostamento, una rotazione o un ribaltamento'];
          break;
        }
        case 'esempio_reale_2': {
          const oggetto = randomChoice(['una porta che si apre sui cardini', 'un ascensore che sale', 'la tua immagine in una vetrina']);
          let tipo;
          if (oggetto.includes('cardini')) tipo = 'rotazione';
          else if (oggetto.includes('vetrina')) tipo = 'riflessione';
          else tipo = 'traslazione';
          question = `Che trasformazione descrive il movimento di ${oggetto}?`;
          answer = tipo;
          hints = ['Osserva se il movimento è uno spostamento, una rotazione o un ribaltamento'];
          break;
        }
      }
    }

    exercises.push(makeExercise(topicId, i, { question, answer, difficulty, hints, generator: 'generateTrasformazioniExercises' }));
  }

  return exercises;
}

// ============================================================================
// FUNZIONE DI ESPORTAZIONE PRINCIPALE
// ============================================================================

export function generateGrade4SpazioEFigureExercises(topicId, difficulty = DIFFICULTY.LOW, count = 10) {
  const topicGenerators = {
    'grado4_spazio_quadrilateri': generateQuadrilateriExercises,
    'grado4_spazio_superficie': generateSuperficieExercises,
    'grado4_spazio_area': generateAreaExercises,
    'grado4_spazio_trasformazioni': generateTrasformazioniExercises
  };

  const generator = topicGenerators[topicId];

  if (generator) {
    return generator(topicId, difficulty, count);
  }

  console.warn(`Nessun generatore trovato per l'argomento: ${topicId}`);
  return generateQuadrilateriExercises(topicId, difficulty, count);
}
