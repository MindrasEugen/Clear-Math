/**
 * Generatori di Esercizi per Grado 5 - Nucleo Spazio e Figure
 * Basato sul programma ministeriale italiano
 *
 * Argomenti coperti:
 * - Aree di triangoli e figure piane
 * - Il cerchio
 * - Poligoni regolari e apotema
 * - Geometria solida
 * - Volume e capacita
 */

import { randomInt, randomChoice } from '../../random.js';
import { DIFFICULTY } from '../../../data/constants.js';
import { createExerciseFactory } from '../../makeExercise.js';

// Costruzione comune degli esercizi (Tappa 19): qui solo le differenze di questo file
const makeExercise = createExerciseFactory({ estimatedTime: 4, type: 'calcolo' });

// ============================================================================
// GENERATORE: AREE DI TRIANGOLI E FIGURE PIANE
// ============================================================================

export function generateTriangoliAreaExercises(topicId, difficulty = DIFFICULTY.LOW, count = 10) {
  const exercises = [];

  for (let i = 0; i < count; i++) {
    let question, answer, hints, template;

    if (difficulty === DIFFICULTY.LOW) {
      const variant = randomChoice(['area_triangolo', 'base_triangolo']);
      switch (variant) {
        case 'area_triangolo': {
          const base = randomInt(4, 20);
          const altezza = randomInt(3, 15);
          question = `Un triangolo ha base ${base} cm e altezza ${altezza} cm. Qual è la sua area?`;
          answer = ((base * altezza) / 2).toString() + ' cm2';
          hints = ['Area del triangolo = (base x altezza) / 2'];
          template = {
            key: 'grado5.spazio.triangoli_area.area_triangolo',
            family: 'calcolo_diretto',
            params: { base, altezza }
          };
          break;
        }
        case 'base_triangolo': {
          const base = randomInt(4, 20);
          const altezza = randomInt(3, 15);
          question = `Un triangolo ha area ${(base * altezza) / 2} cm2 e altezza ${altezza} cm. ` +
            'Quanto misura la base?';
          answer = `${base} cm`;
          hints = ['Moltiplica l’area per 2 e dividi per l’altezza'];
          template = {
            key: 'grado5.spazio.triangoli_area.base_triangolo',
            family: 'dato_mancante',
            params: { area: (base * altezza) / 2, altezza }
          };
          break;
        }
      }

    } else if (difficulty === DIFFICULTY.MID) {
      const variant = randomChoice(['area_trapezio', 'altezza_trapezio']);
      switch (variant) {
        case 'area_trapezio': {
          const b1 = randomInt(5, 15);
          const b2 = randomInt(4, b1 - 1);
          const altezza = randomInt(3, 12);
          question = `Un trapezio ha base maggiore ${b1} cm, base minore ${b2} cm ` +
            `e altezza ${altezza} cm. Qual è la sua area?`;
          answer = (((b1 + b2) * altezza) / 2).toString() + ' cm2';
          hints = ['Area del trapezio = (base maggiore + base minore) x altezza / 2'];
          template = {
            key: 'grado5.spazio.triangoli_area.area_trapezio',
            family: 'calcolo_diretto',
            params: { b1, b2, altezza }
          };
          break;
        }
        case 'altezza_trapezio': {
          const b1 = randomInt(6, 15);
          const b2 = randomInt(3, b1 - 1);
          const altezza = randomInt(3, 12);
          question = `Un trapezio ha basi di ${b1} cm e ${b2} cm e area ${(b1 + b2) * altezza / 2} cm2. ` +
            'Quanto misura la sua altezza?';
          answer = `${altezza} cm`;
          hints = ['Moltiplica l’area per 2 e dividi per la somma delle basi'];
          template = {
            key: 'grado5.spazio.triangoli_area.altezza_trapezio',
            family: 'dato_mancante',
            params: { b1, b2, area: (b1 + b2) * altezza / 2 }
          };
          break;
        }
      }

    } else {
      const variant = randomChoice(['area_rombo', 'diagonale_rombo']);
      switch (variant) {
        case 'area_rombo': {
          const d1 = randomInt(4, 20);
          const d2 = randomInt(4, 20);
          question = `Un rombo ha diagonali di ${d1} cm e ${d2} cm. Qual è la sua area?`;
          answer = ((d1 * d2) / 2).toString() + ' cm2';
          hints = ['Area del rombo = (diagonale maggiore x diagonale minore) / 2'];
          template = {
            key: 'grado5.spazio.triangoli_area.area_rombo',
            family: 'calcolo_diretto',
            params: { d1, d2 }
          };
          break;
        }
        case 'diagonale_rombo': {
          const d1 = randomInt(4, 20);
          const d2 = randomInt(4, 20);
          question = `Un rombo ha area ${d1 * d2 / 2} cm2 e una diagonale di ${d1} cm. ` +
            'Quanto misura l’altra diagonale?';
          answer = `${d2} cm`;
          hints = ['Moltiplica l’area per 2 e dividi per la diagonale nota'];
          template = {
            key: 'grado5.spazio.triangoli_area.diagonale_rombo',
            family: 'dato_mancante',
            params: { area: d1 * d2 / 2, d1 }
          };
          break;
        }
      }
    }

    exercises.push(makeExercise(topicId, i, { question, answer, difficulty, hints, generator: 'generateTriangoliAreaExercises', template }));
  }

  return exercises;
}

// ============================================================================
// GENERATORE: IL CERCHIO
// ============================================================================

export function generateCerchioExercises(topicId, difficulty = DIFFICULTY.LOW, count = 10) {
  const exercises = [];
  const PI_GRECO = 3.14;

  for (let i = 0; i < count; i++) {
    let question, answer, hints, template;

    if (difficulty === DIFFICULTY.LOW) {
      const variant = randomChoice(['diametro', 'raggio']);
      switch (variant) {
        case 'diametro': {
          const raggio = randomInt(2, 15);
          question = `Un cerchio ha raggio ${raggio} cm. Quanto misura il diametro?`;
          answer = (raggio * 2).toString() + ' cm';
          hints = ['Il diametro è il doppio del raggio'];
          template = {
            key: 'grado5.spazio.cerchio.diametro',
            family: 'calcolo_diretto',
            params: { raggio }
          };
          break;
        }
        case 'raggio': {
          const raggio = randomInt(2, 15);
          question = `Un cerchio ha diametro ${raggio * 2} cm. Quanto misura il raggio?`;
          answer = `${raggio} cm`;
          hints = ['Il raggio è la metà del diametro'];
          template = {
            key: 'grado5.spazio.cerchio.raggio',
            family: 'dato_mancante',
            params: { diametro: raggio * 2 }
          };
          break;
        }
      }

    } else if (difficulty === DIFFICULTY.MID) {
      const variant = randomChoice(['circonferenza_raggio', 'raggio_da_circonferenza']);
      switch (variant) {
        case 'circonferenza_raggio': {
          const raggio = randomInt(2, 15);
          const circonferenza = (2 * PI_GRECO * raggio).toFixed(2);
          question = `Un cerchio ha raggio ${raggio} cm. Qual è la sua circonferenza (usa pi greco = 3,14)?`;
          answer = circonferenza + ' cm';
          hints = ['Circonferenza = 2 x pi greco x raggio'];
          template = {
            key: 'grado5.spazio.cerchio.circonferenza_raggio',
            family: 'calcolo_diretto',
            params: { raggio }
          };
          break;
        }
        case 'raggio_da_circonferenza': {
          const raggio = randomInt(2, 15);
          const circonferenza = (2 * PI_GRECO * raggio).toFixed(2);
          question = `Una circonferenza misura ${circonferenza} cm. Quanto misura il raggio ` +
            '(usa pi greco = 3,14)?';
          answer = `${raggio} cm`;
          hints = ['Dividi la circonferenza per 2 x pi greco'];
          template = {
            key: 'grado5.spazio.cerchio.raggio_da_circonferenza',
            family: 'dato_mancante',
            params: { circonferenza }
          };
          break;
        }
      }

    } else {
      const variant = randomChoice(['area_cerchio', 'raggio_da_area']);
      switch (variant) {
        case 'area_cerchio': {
          const raggio = randomInt(2, 15);
          const area = (PI_GRECO * raggio * raggio).toFixed(2);
          question = `Un cerchio ha raggio ${raggio} cm. Qual è la sua area (usa pi greco = 3,14)?`;
          answer = area + ' cm2';
          hints = ['Area del cerchio = pi greco x raggio x raggio'];
          template = {
            key: 'grado5.spazio.cerchio.area_cerchio',
            family: 'calcolo_diretto',
            params: { raggio }
          };
          break;
        }
        case 'raggio_da_area': {
          const raggio = randomInt(2, 15);
          const area = (PI_GRECO * raggio * raggio).toFixed(2);
          question = `Un cerchio ha area ${area} cm2. Quanto misura il suo raggio ` +
            '(usa pi greco = 3,14)?';
          answer = `${raggio} cm`;
          hints = ['Dividi l’area per pi greco e cerca il numero che moltiplicato per sé stesso dà il risultato'];
          template = {
            key: 'grado5.spazio.cerchio.raggio_da_area',
            family: 'dato_mancante',
            params: { area }
          };
          break;
        }
      }
    }

    exercises.push(makeExercise(topicId, i, { question, answer, difficulty, hints, generator: 'generateCerchioExercises', template }));
  }

  return exercises;
}

// ============================================================================
// GENERATORE: POLIGONI REGOLARI E APOTEMA
// ============================================================================

export function generatePoligoniRegolariExercises(topicId, difficulty = DIFFICULTY.LOW, count = 10) {
  const exercises = [];
  const poligoni = { pentagono: 5, esagono: 6, ottagono: 8 };
  const nomi = Object.keys(poligoni);

  for (let i = 0; i < count; i++) {
    let question, answer, hints, template;

    if (difficulty === DIFFICULTY.LOW) {
      const variant = randomChoice(['perimetro', 'lato_da_perimetro']);
      switch (variant) {
        case 'perimetro': {
          const nome = randomChoice(nomi);
          const lati = poligoni[nome];
          const lato = randomInt(3, 12);
          question = `Un ${nome} regolare ha lato ${lato} cm. Qual è il suo perimetro?`;
          answer = (lati * lato).toString() + ' cm';
          hints = [`Il perimetro è il lato moltiplicato per il numero di lati (${lati})`];
          template = {
            key: 'grado5.spazio.poligoni_regolari.perimetro',
            family: 'calcolo_diretto',
            params: { nome, lato }
          };
          break;
        }
        case 'lato_da_perimetro': {
          const nome = randomChoice(nomi);
          const lati = poligoni[nome];
          const lato = randomInt(3, 12);
          question = `Un ${nome} regolare ha perimetro ${lati * lato} cm. Quanto misura un lato?`;
          answer = `${lato} cm`;
          hints = [`Dividi il perimetro per il numero di lati (${lati})`];
          template = {
            key: 'grado5.spazio.poligoni_regolari.lato_da_perimetro',
            family: 'dato_mancante',
            params: { nome, perimetro: lati * lato }
          };
          break;
        }
      }

    } else if (difficulty === DIFFICULTY.MID) {
      const variant = randomChoice(['apotema', 'numero_lati']);
      switch (variant) {
        case 'apotema': {
          question = 'Come si chiama il segmento perpendicolare dal centro al punto medio di un lato ' +
            'di un poligono regolare?';
          answer = 'apotema';
          hints = ['È la distanza dal centro a un lato'];
          template = {
            key: 'grado5.spazio.poligoni_regolari.apotema',
            family: 'conoscenza',
            params: {}
          };
          break;
        }
        case 'numero_lati': {
          // Il nome del poligono non va nella domanda: rivelerebbe la risposta
          const nome = randomChoice(nomi);
          const lato = randomInt(2, 9);
          question = `Un poligono regolare ha lato ${lato} cm e perimetro ${poligoni[nome] * lato} cm. ` +
            'Quanti lati ha?';
          answer = poligoni[nome].toString();
          hints = ['Dividi il perimetro per la lunghezza di un lato'];
          template = {
            key: 'grado5.spazio.poligoni_regolari.numero_lati',
            family: 'dato_mancante',
            params: { lato, perimetro: poligoni[nome] * lato }
          };
          break;
        }
      }

    } else {
      const variant = randomChoice(['area_poligono', 'apotema_da_area']);
      switch (variant) {
        case 'area_poligono': {
          const nome = randomChoice(nomi);
          const lati = poligoni[nome];
          const lato = randomInt(4, 10);
          const apotema = randomInt(3, 8);
          const perimetro = lati * lato;
          const area = (perimetro * apotema) / 2;
          question = `Un ${nome} regolare ha lato ${lato} cm e apotema ${apotema} cm. ` +
            'Qual è la sua area? (formula: perimetro x apotema / 2)';
          answer = area.toString() + ' cm2';
          hints = [`Perimetro = ${lati} x ${lato} = ${perimetro}, poi area = ${perimetro} x ${apotema} / 2`];
          template = {
            key: 'grado5.spazio.poligoni_regolari.area_poligono',
            family: 'calcolo_diretto',
            params: { nome, lato, apotema }
          };
          break;
        }
        case 'apotema_da_area': {
          const apotema = randomInt(3, 8);
          const perimetro = apotema * 8;
          question = `Un poligono regolare ha perimetro ${perimetro} cm e area ${perimetro * apotema / 2} cm2. ` +
            'Quanto misura l’apotema?';
          answer = `${apotema} cm`;
          hints = ['Moltiplica l’area per 2 e dividi per il perimetro'];
          template = {
            key: 'grado5.spazio.poligoni_regolari.apotema_da_area',
            family: 'dato_mancante',
            params: { perimetro, area: perimetro * apotema / 2 }
          };
          break;
        }
      }
    }

    exercises.push(makeExercise(topicId, i, { question, answer, difficulty, hints, generator: 'generatePoligoniRegolariExercises', template }));
  }

  return exercises;
}

// ============================================================================
// GENERATORE: GEOMETRIA SOLIDA
// ============================================================================

export function generateGeometriaSolidaExercises(topicId, difficulty = DIFFICULTY.LOW, count = 10) {
  const exercises = [];
  const solidi = {
    cubo: '6 facce quadrate uguali, 12 spigoli, 8 vertici',
    parallelepipedo: '6 facce rettangolari, di cui almeno una non quadrata, 12 spigoli, 8 vertici',
    piramide: 'una base poligonale e facce triangolari che si uniscono in un vertice',
    cilindro: 'due basi circolari uguali e una superficie laterale curva',
    sfera: 'tutti i punti della superficie equidistanti dal centro'
  };
  const nomi = Object.keys(solidi);

  for (let i = 0; i < count; i++) {
    let question, answer, hints, template;

    if (difficulty === DIFFICULTY.LOW) {
      const variant = randomChoice(['riconosci_solido', 'basi_cilindro']);
      switch (variant) {
        case 'riconosci_solido': {
          const nome = randomChoice(nomi);
          question = `Quale solido ha ${solidi[nome]}?`;
          answer = nome;
          hints = ['Pensa a facce, spigoli, vertici e forma della base'];
          template = {
            key: 'grado5.spazio.geometria_solida.riconosci_solido',
            family: 'classificazione',
            params: { descrizione: solidi[nome] }
          };
          break;
        }
        case 'basi_cilindro': {
          question = 'Che forma hanno le basi di un cilindro?';
          answer = 'cerchi';
          hints = ['Le due basi sono uguali e rotonde'];
          template = {
            key: 'grado5.spazio.geometria_solida.basi_cilindro',
            family: 'conoscenza',
            params: {}
          };
          break;
        }
      }

    } else if (difficulty === DIFFICULTY.MID) {
      const variant = randomChoice(['elementi_cubo', 'spigoli_piramide']);
      switch (variant) {
        case 'elementi_cubo': {
          question = 'Quanti vertici, spigoli e facce ha un cubo?';
          answer = '8 vertici, 12 spigoli, 6 facce';
          hints = ['Immagina un dado da gioco'];
          template = {
            key: 'grado5.spazio.geometria_solida.elementi_cubo',
            family: 'conoscenza',
            params: {}
          };
          break;
        }
        case 'spigoli_piramide': {
          const lati = randomChoice([3, 4, 5, 6]);
          question = `Una piramide ha una base con ${lati} lati. Quanti spigoli ha in tutto?`;
          answer = (2 * lati).toString();
          hints = ['Conta gli spigoli della base e quelli che arrivano al vertice'];
          template = {
            key: 'grado5.spazio.geometria_solida.spigoli_piramide',
            family: 'calcolo_diretto',
            params: { lati }
          };
          break;
        }
      }

    } else {
      const variant = randomChoice(['sviluppo_piano', 'facce_prisma']);
      switch (variant) {
        case 'sviluppo_piano': {
          question = 'Quanti quadrati uguali compongono lo sviluppo piano di un cubo?';
          answer = '6';
          hints = ['Ogni faccia del cubo diventa un quadrato'];
          template = {
            key: 'grado5.spazio.geometria_solida.sviluppo_piano',
            family: 'conoscenza',
            params: {}
          };
          break;
        }
        case 'facce_prisma': {
          const lati = randomChoice([3, 4, 5, 6]);
          question = `Un prisma ha una base con ${lati} lati. Quante facce ha in tutto, incluse le basi?`;
          answer = (lati + 2).toString();
          hints = ['Conta una faccia laterale per lato e aggiungi le due basi'];
          template = {
            key: 'grado5.spazio.geometria_solida.facce_prisma',
            family: 'calcolo_diretto',
            params: { lati }
          };
          break;
        }
      }
    }

    exercises.push(makeExercise(topicId, i, { question, answer, difficulty, hints, type: 'aperta', generator: 'generateGeometriaSolidaExercises', template }));
  }

  return exercises;
}

// ============================================================================
// GENERATORE: VOLUME E CAPACITA
// ============================================================================

export function generateVolumeExercises(topicId, difficulty = DIFFICULTY.LOW, count = 10) {
  const exercises = [];

  for (let i = 0; i < count; i++) {
    let question, answer, hints, template;

    if (difficulty === DIFFICULTY.LOW) {
      const variant = randomChoice(['volume_cubo', 'spigolo_cubo']);
      switch (variant) {
        case 'volume_cubo': {
          const lato = randomInt(2, 10);
          question = `Un cubo ha lo spigolo di ${lato} cm. Qual è il suo volume?`;
          answer = (lato * lato * lato).toString() + ' cm3';
          hints = ['Volume del cubo = lato x lato x lato'];
          template = {
            key: 'grado5.spazio.volume.volume_cubo',
            family: 'calcolo_diretto',
            params: { lato }
          };
          break;
        }
        case 'spigolo_cubo': {
          const lato = randomInt(2, 10);
          question = `Un cubo ha volume ${lato ** 3} cm3. Quanto misura il suo spigolo?`;
          answer = `${lato} cm`;
          hints = ['Cerca il numero che moltiplicato per se stesso tre volte dà il volume'];
          template = {
            key: 'grado5.spazio.volume.spigolo_cubo',
            family: 'dato_mancante',
            params: { volume: lato ** 3 }
          };
          break;
        }
      }

    } else if (difficulty === DIFFICULTY.MID) {
      const variant = randomChoice(['volume_parallelepipedo', 'altezza_parallelepipedo']);
      switch (variant) {
        case 'volume_parallelepipedo': {
          const l = randomInt(2, 10);
          const larg = randomInt(2, 10);
          const h = randomInt(2, 10);
          question = `Un parallelepipedo ha dimensioni ${l} cm x ${larg} cm x ${h} cm. Qual è il suo volume?`;
          answer = (l * larg * h).toString() + ' cm3';
          hints = ['Volume del parallelepipedo = lunghezza x larghezza x altezza'];
          template = {
            key: 'grado5.spazio.volume.volume_parallelepipedo',
            family: 'calcolo_diretto',
            params: { l, larg, h }
          };
          break;
        }
        case 'altezza_parallelepipedo': {
          const areaBase = randomInt(4, 50);
          const altezza = randomInt(2, 10);
          question = `Un parallelepipedo ha area di base ${areaBase} cm2 e volume ${areaBase * altezza} cm3. ` +
            'Quanto misura la sua altezza?';
          answer = `${altezza} cm`;
          hints = ['Dividi il volume per l’area di base'];
          template = {
            key: 'grado5.spazio.volume.altezza_parallelepipedo',
            family: 'dato_mancante',
            params: { areaBase, volume: areaBase * altezza }
          };
          break;
        }
      }

    } else {
      const variant = randomChoice(['litri_in_cm3', 'cm3_in_litri']);
      switch (variant) {
        case 'litri_in_cm3': {
          const litri = randomInt(1, 20);
          question = `Un contenitore ha una capacità di ${litri} litri. A quanti cm3 corrisponde?`;
          answer = (litri * 1000).toString() + ' cm3';
          hints = ['1 litro = 1000 cm3 = 1000 ml'];
          template = {
            key: 'grado5.spazio.volume.litri_in_cm3',
            family: 'conversione',
            params: { litri }
          };
          break;
        }
        case 'cm3_in_litri': {
          const litri = randomInt(1, 20);
          question = `Un recipiente ha capacità ${litri * 1000} cm3. Quanti litri contiene?`;
          answer = `${litri} litri`;
          hints = ['1000 cm3 equivalgono a 1 litro'];
          template = {
            key: 'grado5.spazio.volume.cm3_in_litri',
            family: 'conversione',
            params: { cm3: litri * 1000 }
          };
          break;
        }
      }
    }

    exercises.push(makeExercise(topicId, i, { question, answer, difficulty, hints, generator: 'generateVolumeExercises', template }));
  }

  return exercises;
}

// ============================================================================
// FUNZIONE DI ESPORTAZIONE PRINCIPALE
// ============================================================================

export function generateGrade5SpazioEFigureExercises(topicId, difficulty = DIFFICULTY.LOW, count = 10) {
  const topicGenerators = {
    'grado5_spazio_triangoli_area': generateTriangoliAreaExercises,
    'grado5_spazio_cerchio': generateCerchioExercises,
    'grado5_spazio_poligoni_regolari': generatePoligoniRegolariExercises,
    'grado5_spazio_geometria_solida': generateGeometriaSolidaExercises,
    'grado5_spazio_volume': generateVolumeExercises
  };

  const generator = topicGenerators[topicId];

  if (generator) {
    return generator(topicId, difficulty, count);
  }

  console.warn(`Nessun generatore trovato per l'argomento: ${topicId}`);
  return generateTriangoliAreaExercises(topicId, difficulty, count);
}
