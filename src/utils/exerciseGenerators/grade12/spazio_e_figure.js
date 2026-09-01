import { randomInt, randomChoice } from '../../random.js';
import { DIFFICULTY } from '../../../data/constants.js';

const makeExercise = (topicId, i, { question, answer, difficulty, hints, type = 'aperta', generator }) => ({
  id: `exercise_${topicId}_${i}_${Date.now()}`,
  topicId: topicId,
  type: type,
  question: question,
  answer: { type: 'string', value: answer },
  difficulty: difficulty,
  points: difficulty === DIFFICULTY.LOW ? 2 : difficulty === DIFFICULTY.MID ? 3 : 4,
  estimatedTime: 5,
  hints: hints || [],
  solution: `La risposta corretta e: ${answer}`,
  metadata: { author: 'ClearMath Generator', createdAt: new Date().toISOString(), version: '1.0', generator, seed: randomInt(1000, 9999) }
});

// rad===1 -> "coef"; coef===1 -> "√rad"; altrimenti "coef√rad"
const formatRadicalTerm = (coef, rad) => (rad === 1 ? `${coef}` : coef === 1 ? `√${rad}` : `${coef}√${rad}`);

// Cateto opposto/adiacente a un angolo notevole, espresso come (coefficiente, radicando) del cateto = m * coef * √rad
const OPPOSTO_INFO = { 30: { rad: 1 }, 45: { rad: 2 }, 60: { rad: 3 } };
const ADIACENTE_INFO = { 30: { rad: 3 }, 45: { rad: 2 }, 60: { rad: 1 } };

export function generateTriangoliRettangoliExercises(topicId, difficulty = DIFFICULTY.LOW, count = 10) {
  const exercises = [];
  for (let i = 0; i < count; i++) {
    const m = randomInt(2, 10);
    const ipotenusa = 2 * m;
    const angoloPool = difficulty === DIFFICULTY.LOW ? [30] : [30, 45, 60];
    const alfa = randomChoice(angoloPool);
    const tipoLato = difficulty === DIFFICULTY.HIGH ? randomChoice(['opposto', 'adiacente']) : 'opposto';
    const info = tipoLato === 'opposto' ? OPPOSTO_INFO[alfa] : ADIACENTE_INFO[alfa];
    const risultato = formatRadicalTerm(m, info.rad);
    const question = `In un triangolo rettangolo con ipotenusa ${ipotenusa} e un angolo acuto di ${alfa}°, calcola la lunghezza del cateto ${tipoLato} a tale angolo.`;
    const answer = risultato;
    const hints = ['cateto opposto = ipotenusa × sin(angolo); cateto adiacente = ipotenusa × cos(angolo)'];
    exercises.push(makeExercise(topicId, i, { question, answer, difficulty, hints, generator: 'generateTriangoliRettangoliExercises' }));
  }
  return exercises;
}

// Teorema dei seni: 2R = a / sinA, con sinA = coef*√rad/den
const SIN_INFO = {
  30: { coef: 1, rad: 1, den: 2 }, 90: { coef: 1, rad: 1, den: 1 }, 150: { coef: 1, rad: 1, den: 2 },
  45: { coef: 1, rad: 2, den: 2 }, 135: { coef: 1, rad: 2, den: 2 },
  60: { coef: 1, rad: 3, den: 2 }, 120: { coef: 1, rad: 3, den: 2 }
};

function generateTeoremaSeniExercise(topicId, i, difficulty) {
  const angoliPool = difficulty === DIFFICULTY.LOW ? [30, 90, 150] : difficulty === DIFFICULTY.MID ? [30, 90, 150, 45, 135] : [30, 90, 150, 45, 135, 60, 120];
  const angA = randomChoice(angoliPool);
  const info = SIN_INFO[angA];
  const usaMultiploDiTre = info.rad === 3;
  const a = usaMultiploDiTre ? randomInt(1, 6) * 3 : randomInt(3, 15);
  const coefFinale = (a * info.den) / (info.coef * info.rad);
  const answer = info.rad === 1 ? `${coefFinale}` : `${coefFinale}√${info.rad}`;
  const question = `In un triangolo, il lato a = ${a} e opposto all'angolo A = ${angA}°. Calcola il diametro 2R della circonferenza circoscritta al triangolo, usando il teorema dei seni (a/sinA = 2R).`;
  const hints = ['2R = a / sin(A)'];
  return makeExercise(topicId, i, { question, answer, difficulty, hints, generator: 'generateTeoremaSeniCosenoExercises' });
}

// Terne (a, b, C, c) per il teorema del coseno con c intero, trovate per enumerazione (mai calcolate a mano)
const CARNOT_TRIPLES = { 60: [], 90: [], 120: [] };
(function buildCarnotTriples() {
  const cosByAngle = { 60: 0.5, 90: 0, 120: -0.5 };
  for (const C of [60, 90, 120]) {
    const cosC = cosByAngle[C];
    for (let a = 2; a <= 20; a++) {
      for (let b = 2; b <= 20; b++) {
        const val = a * a + b * b - 2 * a * b * cosC;
        const c = Math.sqrt(val);
        if (Number.isInteger(c)) CARNOT_TRIPLES[C].push([a, b, c]);
      }
    }
  }
})();

function generateTeoremaCosenoExercise(topicId, i, difficulty) {
  const angoliPool = difficulty === DIFFICULTY.LOW ? [90] : difficulty === DIFFICULTY.MID ? [90, 60] : [90, 60, 120];
  const C = randomChoice(angoliPool);
  const [a, b, c] = randomChoice(CARNOT_TRIPLES[C]);
  const question = `In un triangolo, i lati AB = ${a} e AC = ${b} formano un angolo di ${C}°. Calcola la lunghezza del lato BC usando il Teorema del Coseno (Carnot).`;
  const answer = `${c}`;
  const hints = ['c² = a² + b² - 2ab·cos(C)'];
  return makeExercise(topicId, i, { question, answer, difficulty, hints, generator: 'generateTeoremaSeniCosenoExercises' });
}

export function generateTeoremaSeniCosenoExercises(topicId, difficulty = DIFFICULTY.LOW, count = 10) {
  const exercises = [];
  for (let i = 0; i < count; i++) {
    const tipo = randomChoice(['seni', 'coseno']);
    exercises.push(tipo === 'seni' ? generateTeoremaSeniExercise(topicId, i, difficulty) : generateTeoremaCosenoExercise(topicId, i, difficulty));
  }
  return exercises;
}

const randomNonZeroVector = (min, max) => {
  let v;
  do { v = [randomInt(min, max), randomInt(min, max), randomInt(min, max)]; } while (v[0] === 0 && v[1] === 0 && v[2] === 0);
  return v;
};

function generateVettoreNonParalleloNonPerpendicolare(v1, min, max) {
  for (let tentativi = 0; tentativi < 20; tentativi++) {
    const v2 = randomNonZeroVector(min, max);
    const dot = v1[0] * v2[0] + v1[1] * v2[1] + v1[2] * v2[2];
    if (dot === 0) continue;
    // proporzionale se esiste k tale che v2 = k*v1: confronta rapporti sulle componenti non nulle di v1
    let k = null, proporzionale = true;
    for (let idx = 0; idx < 3; idx++) {
      if (v1[idx] !== 0) {
        const candidateK = v2[idx] / v1[idx];
        if (k === null) k = candidateK;
        else if (Math.abs(candidateK - k) > 1e-9) { proporzionale = false; break; }
      } else if (v2[idx] !== 0) {
        proporzionale = false;
        break;
      }
    }
    if (proporzionale && k !== null) {
      // v1 componenti nulle devono avere v2 componenti nulle per essere proporzionale (gia verificato sopra)
      continue;
    }
    return v2;
  }
  // fallback estremamente improbabile: forza un vettore chiaramente non parallelo ne perpendicolare
  return [v1[0] + 1, v1[1] + 2, v1[2] + 5];
}

export function generateRettePianiSpazioExercises(topicId, difficulty = DIFFICULTY.LOW, count = 10) {
  const exercises = [];
  const range = difficulty === DIFFICULTY.HIGH ? [-8, 8] : [-5, 5];
  for (let i = 0; i < count; i++) {
    const v1 = randomNonZeroVector(range[0], range[1]);
    const casiPool = difficulty === DIFFICULTY.LOW ? ['parallele', 'nessuna'] : ['parallele', 'perpendicolari', 'nessuna'];
    const caso = randomChoice(casiPool);
    let v2, risposta;
    if (caso === 'parallele') {
      const k = randomChoice([2, 3, -2, -3]);
      v2 = [k * v1[0], k * v1[1], k * v1[2]];
      risposta = 'parallele';
    } else if (caso === 'perpendicolari') {
      if (v1[0] === 0 && v1[1] === 0) {
        // v1 = (0, 0, z1): qualunque vettore con componente z nulla e perpendicolare
        let a, b;
        do { a = randomInt(range[0], range[1]); b = randomInt(range[0], range[1]); } while (a === 0 && b === 0);
        v2 = [a, b, 0];
      } else {
        v2 = [v1[1], -v1[0], 0];
      }
      risposta = 'perpendicolari';
    } else {
      v2 = generateVettoreNonParalleloNonPerpendicolare(v1, range[0], range[1]);
      risposta = 'nessuna delle due';
    }
    const question = `Le rette r ed s hanno vettori direttori v_r = (${v1[0]}, ${v1[1]}, ${v1[2]}) e v_s = (${v2[0]}, ${v2[1]}, ${v2[2]}). Stabilisci se le rette sono parallele, perpendicolari, o nessuna delle due cose.`;
    const hints = ['Parallele se v_s = k·v_r per qualche k; perpendicolari se v_r · v_s = 0'];
    exercises.push(makeExercise(topicId, i, { question, answer: risposta, difficulty, hints, generator: 'generateRettePianiSpazioExercises' }));
  }
  return exercises;
}

const SOLIDI_CONO_TRIPLE = [[3, 4, 5], [6, 8, 10], [5, 12, 13], [8, 15, 17], [9, 12, 15], [7, 24, 25]];

export function generateSolidiRotazioneExercises(topicId, difficulty = DIFFICULTY.LOW, count = 10) {
  const exercises = [];
  for (let i = 0; i < count; i++) {
    let question, answer, hints;
    if (difficulty === DIFFICULTY.LOW) {
      const r = randomInt(2, 10), h = randomInt(2, 10);
      const tipo = randomChoice(['volume', 'superficie']);
      if (tipo === 'volume') {
        question = `Calcola il volume di un cilindro con raggio di base ${r} e altezza ${h} (esprimi il risultato come multiplo di π).`;
        answer = `${r * r * h}π`;
        hints = ['V = πr²h'];
      } else {
        question = `Calcola la superficie totale di un cilindro con raggio di base ${r} e altezza ${h} (esprimi il risultato come multiplo di π).`;
        answer = `${2 * r * (r + h)}π`;
        hints = ['St = 2πr(r + h)'];
      }
    } else if (difficulty === DIFFICULTY.MID) {
      const [p, q, apotema] = randomChoice(SOLIDI_CONO_TRIPLE);
      const [r, h] = randomChoice([[p, q], [q, p]]);
      question = `Un cono ha raggio di base ${r}, altezza ${h} e apotema (generatrice) ${apotema}. Calcola la superficie laterale del cono (esprimi il risultato come multiplo di π).`;
      answer = `${r * apotema}π`;
      hints = ['Sl = πr·a (dove a e l\'apotema, cioe la generatrice del cono)'];
    } else {
      const r = randomInt(1, 6) * 3;
      const tipo = randomChoice(['volume', 'superficie']);
      if (tipo === 'volume') {
        question = `Calcola il volume di una sfera con raggio ${r} (esprimi il risultato come multiplo di π).`;
        answer = `${(4 * r * r * r) / 3}π`;
        hints = ['V = (4/3)πr³'];
      } else {
        question = `Calcola la superficie di una sfera con raggio ${r} (esprimi il risultato come multiplo di π).`;
        answer = `${4 * r * r}π`;
        hints = ['S = 4πr²'];
      }
    }
    exercises.push(makeExercise(topicId, i, { question, answer, difficulty, hints, generator: 'generateSolidiRotazioneExercises' }));
  }
  return exercises;
}

export function generateGrade12SpazioEFigureExercises(topicId, difficulty = DIFFICULTY.LOW, count = 10) {
  if (topicId === 'grado12_spazio_triangoli_rettangoli') return generateTriangoliRettangoliExercises(topicId, difficulty, count);
  if (topicId === 'grado12_spazio_teorema_seni_coseno') return generateTeoremaSeniCosenoExercises(topicId, difficulty, count);
  if (topicId === 'grado12_spazio_rette_piani_spazio') return generateRettePianiSpazioExercises(topicId, difficulty, count);
  if (topicId === 'grado12_spazio_solidi_rotazione') return generateSolidiRotazioneExercises(topicId, difficulty, count);
  return [];
}
export default generateGrade12SpazioEFigureExercises;
