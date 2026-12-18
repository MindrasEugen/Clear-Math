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

const gcd = (a, b) => { let x = Math.abs(a), y = Math.abs(b); while (y !== 0) [x, y] = [y, x % y]; return x; };
export const reduceFraction = (num, den) => {
  if (den < 0) { num = -num; den = -den; }
  if (num === 0) return '0';
  const g = gcd(num, den);
  const n = num / g, d = den / g;
  return d === 1 ? `${n}` : `${n}/${d}`;
};

const randomNonZero = (min, max) => { let n = randomInt(min, max); while (n === 0) n = randomInt(min, max); return n; };

// Coefficiente davanti a una label (es. 'x', 'x²', "y'"): omette il coefficiente se ±1, e il termine se 0.
const polyTerm = (coef, label) => {
  if (coef === 0) return '';
  const abs = Math.abs(coef);
  const numPart = label && abs === 1 ? '' : `${abs}`;
  return `${coef < 0 ? '-' : '+'}${numPart}${label}`;
};

// Costruisce un polinomio da una lista di [coefficiente, label] (dal grado piu alto al piu basso),
// omettendo i termini nulli e il segno '+' iniziale. Usato per polinomi, numeratori/denominatori
// di funzioni razionali, ed equazioni (caratteristica, differenziale) — evita errori di formattazione
// dei segni ripetendo sempre la stessa logica verificata in un unico punto.
export const buildPoly = (terms) => {
  const parts = terms.map(([coef, label]) => polyTerm(coef, label)).filter((p) => p !== '');
  if (parts.length === 0) return '0';
  const joined = parts.join('');
  return joined.startsWith('+') ? joined.slice(1) : joined;
};

const coeffPrefix = (v) => (v === 1 ? '' : v === -1 ? '-' : `${v}`);

export function generateLimitiAlgebraExercises(topicId, difficulty = DIFFICULTY.LOW, count = 10) {
  const exercises = [];
  for (let i = 0; i < count; i++) {
    let question, answer, hints;
    if (difficulty === DIFFICULTY.LOW) {
      const a = randomNonZero(-6, 6);
      const b = randomInt(-6, 6);
      const c = randomInt(-6, 6);
      const x0 = randomInt(-5, 5);
      question = `Calcola lim(x→${x0}) [${buildPoly([[a, 'x²'], [b, 'x'], [c, '']])}].`;
      answer = `${a * x0 * x0 + b * x0 + c}`;
      hints = ['Se la funzione e continua nel punto, il limite si calcola per sostituzione diretta'];
    } else if (difficulty === DIFFICULTY.MID) {
      const variante = randomChoice(['quadrati', 'doppia_radice']);
      if (variante === 'quadrati') {
        const k = randomInt(2, 9);
        const num = buildPoly([[1, 'x²'], [-(k * k), '']]);
        const den = buildPoly([[1, 'x'], [-k, '']]);
        question = `Calcola lim(x→${k}) (${num})/(${den}).`;
        answer = `${2 * k}`;
      } else {
        let a2 = randomInt(-8, 8), b2 = randomInt(-8, 8);
        while (b2 === a2) b2 = randomInt(-8, 8);
        const num = buildPoly([[1, 'x²'], [-(a2 + b2), 'x'], [a2 * b2, '']]);
        const den = buildPoly([[1, 'x'], [-a2, '']]);
        question = `Calcola lim(x→${a2}) (${num})/(${den}).`;
        answer = `${a2 - b2}`;
      }
      hints = ['Forma indeterminata 0/0: fattorizza numeratore e denominatore e semplifica prima di sostituire'];
    } else {
      const a = randomNonZero(-9, 9);
      const b = randomNonZero(-9, 9);
      const p = randomInt(-5, 5), q = randomInt(-5, 5), r = randomInt(-5, 5), s = randomInt(-5, 5);
      const num = buildPoly([[a, 'x²'], [p, 'x'], [q, '']]);
      const den = buildPoly([[b, 'x²'], [r, 'x'], [s, '']]);
      question = `Calcola lim(x→∞) (${num})/(${den}).`;
      answer = reduceFraction(a, b);
      hints = ['Il limite all\'infinito di una funzione razionale con numeratore e denominatore dello stesso grado e il rapporto dei coefficienti direttivi'];
    }
    exercises.push(makeExercise(topicId, i, { question, answer, difficulty, hints, generator: 'generateLimitiAlgebraExercises' }));
  }
  return exercises;
}

export function generateLimitiNotevoliExercises(topicId, difficulty = DIFFICULTY.LOW, count = 10) {
  const exercises = [];
  for (let i = 0; i < count; i++) {
    let question, answer, hints;
    if (difficulty === DIFFICULTY.LOW) {
      const k = randomInt(1, 6);
      question = `Calcola lim(x→0) sin(${k}x)/x.`;
      answer = `${k}`;
      hints = ['Limite notevole: lim(x→0) sin(x)/x = 1; riscrivi sin(kx)/x come k · sin(kx)/(kx)'];
    } else if (difficulty === DIFFICULTY.MID) {
      const variante = randomChoice(['rapporto_seni', 'coseno']);
      if (variante === 'rapporto_seni') {
        let a = randomInt(1, 8), b = randomInt(1, 8);
        while (b === a) b = randomInt(1, 8);
        question = `Calcola lim(x→0) sin(${a}x)/sin(${b}x).`;
        answer = reduceFraction(a, b);
      } else {
        const k = randomInt(1, 6);
        question = `Calcola lim(x→0) (1-cos(${k}x))/x².`;
        answer = reduceFraction(k * k, 2);
      }
      hints = ['Riconduciti ai limiti notevoli lim sin(x)/x = 1 e lim (1-cos x)/x² = 1/2'];
    } else {
      const k = randomInt(1, 5);
      question = `Calcola lim(x→∞) (1+${k}/x)^x.`;
      answer = k === 1 ? 'e' : `e^${k}`;
      hints = ['Limite notevole: lim(x→∞) (1+1/x)^x = e; generalizza con (1+k/x)^x = e^k'];
    }
    exercises.push(makeExercise(topicId, i, { question, answer, difficulty, hints, generator: 'generateLimitiNotevoliExercises' }));
  }
  return exercises;
}

export function generateContinuitaAsintotiExercises(topicId, difficulty = DIFFICULTY.LOW, count = 10) {
  const exercises = [];
  for (let i = 0; i < count; i++) {
    let question, answer, hints;
    if (difficulty === DIFFICULTY.LOW) {
      const k = randomInt(-8, 8);
      const den = buildPoly([[1, 'x'], [-k, '']]);
      question = `Determina l'equazione dell'asintoto verticale della funzione f(x) = 1/(${den}).`;
      answer = `x = ${k}`;
      hints = ['L\'asintoto verticale si trova annullando il denominatore'];
    } else if (difficulty === DIFFICULTY.MID) {
      const a = randomNonZero(-9, 9);
      const b = randomNonZero(-9, 9);
      const p = randomInt(-9, 9), q = randomInt(-9, 9);
      const num = buildPoly([[a, 'x'], [p, '']]);
      const den = buildPoly([[b, 'x'], [q, '']]);
      question = `Determina l'equazione dell'asintoto orizzontale della funzione f(x) = (${num})/(${den}).`;
      answer = `y = ${reduceFraction(a, b)}`;
      hints = ['Per x → ±∞ una funzione razionale con numeratore e denominatore dello stesso grado tende al rapporto dei coefficienti direttivi'];
    } else {
      const m = randomNonZero(-6, 6);
      const q0 = randomNonZero(-6, 6);
      const d = randomNonZero(-6, 6);
      const e = randomInt(-6, 6);
      const r = randomInt(1, 9);
      const A = d * m;
      const B = d * q0 + e * m;
      const C = e * q0 + r;
      const num = buildPoly([[A, 'x²'], [B, 'x'], [C, '']]);
      const den = buildPoly([[d, 'x'], [e, '']]);
      question = `Determina l'equazione dell'asintoto obliquo della funzione f(x) = (${num})/(${den}).`;
      answer = `y = ${buildPoly([[m, 'x'], [q0, '']])}`;
      hints = ['Esegui la divisione polinomiale tra numeratore e denominatore: il quoziente e l\'asintoto obliquo'];
    }
    exercises.push(makeExercise(topicId, i, { question, answer, difficulty, hints, generator: 'generateContinuitaAsintotiExercises' }));
  }
  return exercises;
}

export function generateDerivateFondamentaliExercises(topicId, difficulty = DIFFICULTY.LOW, count = 10) {
  const exercises = [];
  for (let i = 0; i < count; i++) {
    let question, answer, hints;
    if (difficulty === DIFFICULTY.LOW) {
      const a = randomNonZero(-9, 9);
      const b = randomInt(-9, 9), c = randomInt(-9, 9), d = randomInt(-9, 9);
      const fx = buildPoly([[a, 'x³'], [b, 'x²'], [c, 'x'], [d, '']]);
      question = `Calcola la derivata di f(x) = ${fx}.`;
      answer = buildPoly([[3 * a, 'x²'], [2 * b, 'x'], [c, '']]);
      hints = ['Deriva termine per termine: la derivata di x^n e n·x^(n-1)'];
    } else if (difficulty === DIFFICULTY.MID) {
      const a = randomNonZero(-9, 9), b = randomInt(-9, 9);
      const c = randomNonZero(-9, 9), d = randomInt(-9, 9);
      const fattore1 = buildPoly([[a, 'x'], [b, '']]);
      const fattore2 = buildPoly([[c, 'x'], [d, '']]);
      question = `Calcola la derivata di f(x) = (${fattore1})(${fattore2}) usando la regola del prodotto.`;
      answer = buildPoly([[2 * a * c, 'x'], [a * d + b * c, '']]);
      hints = ['f\'(x) = a(cx+d) + c(ax+b) = 2ac·x + (ad+bc)'];
    } else {
      const a = randomNonZero(-6, 6), b = randomInt(-6, 6);
      const n = randomInt(2, 4);
      const base = buildPoly([[a, 'x'], [b, '']]);
      question = `Calcola la derivata di f(x) = (${base})^${n} usando la regola della catena.`;
      answer = `${coeffPrefix(n * a)}(${base})^${n - 1}`;
      hints = ['Regola della catena: la derivata di (ax+b)^n e n·a·(ax+b)^(n-1)'];
    }
    exercises.push(makeExercise(topicId, i, { question, answer, difficulty, hints, generator: 'generateDerivateFondamentaliExercises' }));
  }
  return exercises;
}

export function generateStudioFunzioneExercises(topicId, difficulty = DIFFICULTY.LOW, count = 10) {
  const exercises = [];
  for (let i = 0; i < count; i++) {
    let question, answer, hints;
    if (difficulty === DIFFICULTY.LOW) {
      const h = randomInt(-6, 6);
      const c = randomInt(-5, 5);
      const b = -2 * h;
      const fx = buildPoly([[1, 'x²'], [b, 'x'], [c, '']]);
      question = `Data f(x) = ${fx}, determina il punto stazionario e stabilisci se e un massimo o un minimo relativo (studia il segno di f'(x)).`;
      answer = `x = ${h}, minimo relativo`;
      hints = ['f\'(x) = 2x + b si annulla in x = -b/2; se f\'passa da negativa a positiva e un minimo'];
    } else if (difficulty === DIFFICULTY.MID) {
      const a = randomChoice([1, -1, 2, -2]);
      const h = randomInt(-6, 6);
      const c = randomInt(-5, 5);
      const b = -2 * a * h;
      const fx = buildPoly([[a, 'x²'], [b, 'x'], [c, '']]);
      question = `Data f(x) = ${fx}, determina il punto stazionario e stabilisci se e un massimo o un minimo relativo (studia il segno di f'(x)).`;
      answer = `x = ${h}, ${a > 0 ? 'minimo' : 'massimo'} relativo`;
      hints = ['f\'(x) = 2ax + b si annulla in x = -b/(2a); il segno di a determina se e un massimo o un minimo'];
    } else {
      const k = randomInt(1, 5);
      const fx = buildPoly([[1, 'x³'], [-3 * k * k, 'x']]);
      const fPrimaStr = buildPoly([[3, 'x²'], [-3 * k * k, '']]);
      question = `Data f(x) = ${fx}, determina i punti stazionari e stabilisci se sono massimi o minimi relativi (studia il segno di f'(x) = ${fPrimaStr}).`;
      answer = `x = -${k} massimo relativo, x = ${k} minimo relativo`;
      hints = ['f\'(x) = 3(x-k)(x+k): positiva per |x|>k, negativa per |x|<k'];
    }
    exercises.push(makeExercise(topicId, i, { question, answer, difficulty, hints, generator: 'generateStudioFunzioneExercises' }));
  }
  return exercises;
}

export function generateConcavitaFlessiExercises(topicId, difficulty = DIFFICULTY.LOW, count = 10) {
  const exercises = [];
  for (let i = 0; i < count; i++) {
    const h = randomInt(-6, 6);
    const k = randomInt(-5, 5);
    const fx = buildPoly([[1, 'x³'], [-3 * h, 'x²'], [3 * h * h, 'x'], [k - h ** 3, '']]);
    let question, answer, hints;
    if (difficulty === DIFFICULTY.HIGH) {
      question = `Data f(x) = ${fx}, determina il punto di flesso e la concavita di f, studiando il segno di f''(x).`;
      answer = `x = ${h} (flesso), concava verso il basso per x < ${h}, verso l'alto per x > ${h}`;
      hints = ['f\'\'(x) = 6(x-h): negativa per x<h (concava verso il basso), positiva per x>h (concava verso l\'alto)'];
    } else {
      question = `Data f(x) = ${fx}, determina il punto di flesso studiando il segno di f''(x).`;
      answer = `x = ${h}`;
      hints = ['Il punto di flesso e dove f\'\'(x) cambia segno'];
    }
    exercises.push(makeExercise(topicId, i, { question, answer, difficulty, hints, generator: 'generateConcavitaFlessiExercises' }));
  }
  return exercises;
}

export function generateIntegraliIndefinitiExercises(topicId, difficulty = DIFFICULTY.LOW, count = 10) {
  const exercises = [];
  for (let i = 0; i < count; i++) {
    let question, answer, hints;
    if (difficulty === DIFFICULTY.LOW) {
      const n = randomInt(0, 6);
      question = `Calcola l'integrale indefinito ∫x^${n} dx.`;
      answer = n === 0 ? 'x + C' : `x^${n + 1}/${n + 1} + C`;
      hints = ['∫x^n dx = x^(n+1)/(n+1) + C, per n ≠ -1'];
    } else if (difficulty === DIFFICULTY.MID) {
      const aPrime = randomNonZero(-6, 6), bPrime = randomInt(-6, 6);
      const c = randomInt(-9, 9);
      const a = 3 * aPrime, b = 2 * bPrime;
      const fx = buildPoly([[a, 'x²'], [b, 'x'], [c, '']]);
      question = `Calcola l'integrale indefinito ∫(${fx}) dx.`;
      answer = `${buildPoly([[aPrime, 'x³'], [bPrime, 'x²'], [c, 'x']])} + C`;
      hints = ['Integra termine per termine usando la linearita dell\'integrale indefinito'];
    } else {
      const a = randomNonZero(-5, 5), b = randomInt(-5, 5);
      const n = randomInt(1, 4);
      const base = buildPoly([[a, 'x'], [b, '']]);
      const denom = a * (n + 1);
      question = `Calcola l'integrale indefinito ∫(${base})^${n} dx usando la sostituzione u=${base}.`;
      answer = denom === 1 ? `(${base})^${n + 1} + C` : denom === -1 ? `-(${base})^${n + 1} + C` : `(${base})^${n + 1}/${denom} + C`;
      hints = ['∫(ax+b)^n dx = (ax+b)^(n+1)/(a(n+1)) + C'];
    }
    exercises.push(makeExercise(topicId, i, { question, answer, difficulty, hints, generator: 'generateIntegraliIndefinitiExercises' }));
  }
  return exercises;
}

const randomOrderedPair = (min, max) => {
  let x1 = randomInt(min, max), x2 = randomInt(min, max);
  while (x2 === x1) x2 = randomInt(min, max);
  return x1 < x2 ? [x1, x2] : [x2, x1];
};

export function generateIntegraliDefinitiExercises(topicId, difficulty = DIFFICULTY.LOW, count = 10) {
  const exercises = [];
  for (let i = 0; i < count; i++) {
    let question, answer, hints;
    if (difficulty === DIFFICULTY.LOW) {
      const [p, q] = randomOrderedPair(-8, 8);
      question = `Calcola l'integrale definito ∫[da ${p} a ${q}] x dx usando il Teorema Fondamentale del Calcolo Integrale.`;
      answer = reduceFraction(q * q - p * p, 2);
      hints = ['Una primitiva di x e x²/2: applica F(q) - F(p)'];
    } else if (difficulty === DIFFICULTY.MID) {
      const [p, q] = randomOrderedPair(-6, 6);
      question = `Calcola l'integrale definito ∫[da ${p} a ${q}] x² dx.`;
      answer = reduceFraction(q ** 3 - p ** 3, 3);
      hints = ['Una primitiva di x² e x³/3: applica F(q) - F(p)'];
    } else {
      const L = randomInt(2, 10);
      question = `Calcola l'area della regione compresa tra la parabola f(x) = x² e l'asse delle ascisse, per x compreso tra 0 e ${L}.`;
      answer = reduceFraction(L ** 3, 3);
      hints = ['L\'area e l\'integrale definito di x² tra 0 e L'];
    }
    exercises.push(makeExercise(topicId, i, { question, answer, difficulty, hints, generator: 'generateIntegraliDefinitiExercises' }));
  }
  return exercises;
}

export function generateEquazioniDifferenzialiExercises(topicId, difficulty = DIFFICULTY.LOW, count = 10) {
  const exercises = [];
  for (let i = 0; i < count; i++) {
    let question, answer, hints;
    if (difficulty === DIFFICULTY.LOW) {
      const k = randomNonZero(-5, 5);
      question = `Determina la soluzione generale dell'equazione differenziale y' = ${k}y.`;
      answer = k === 1 ? 'y = C·e^x' : k === -1 ? 'y = C·e^(-x)' : `y = C·e^(${k}x)`;
      hints = ['Equazione a variabili separabili: dy/y = k dx, integra entrambi i membri'];
    } else if (difficulty === DIFFICULTY.MID) {
      const m = randomNonZero(-6, 6);
      const k = 2 * m;
      question = `Determina la soluzione generale dell'equazione differenziale y' = ${k}x.`;
      answer = `y = ${coeffPrefix(m)}x² + C`;
      hints = ['Equazione a variabili separabili: dy = kx dx, integra entrambi i membri'];
    } else {
      let r1 = randomNonZero(-6, 6), r2 = randomNonZero(-6, 6);
      while (r2 === r1) r2 = randomNonZero(-6, 6);
      const b = -(r1 + r2), c = r1 * r2;
      const diffEq = buildPoly([[1, "y''"], [b, "y'"], [c, 'y']]);
      const charEq = buildPoly([[1, 't²'], [b, 't'], [c, '']]);
      question = `L'equazione differenziale ${diffEq} = 0 ha equazione caratteristica ${charEq} = 0 con radici t=${r1} e t=${r2}. Scrivi la soluzione generale dell'equazione differenziale.`;
      answer = `y = C1·e^(${r1}x) + C2·e^(${r2}x)`;
      hints = ['Per un\'equazione lineare del 2° ordine omogenea a coefficienti costanti con radici reali distinte t1,t2, la soluzione generale e y = C1·e^(t1 x) + C2·e^(t2 x)'];
    }
    exercises.push(makeExercise(topicId, i, { question, answer, difficulty, hints, generator: 'generateEquazioniDifferenzialiExercises' }));
  }
  return exercises;
}

export function generateGrade13RelazioniEFunzioniExercises(topicId, difficulty = DIFFICULTY.LOW, count = 10) {
  if (topicId === 'grado13_relazioni_limiti_algebra') return generateLimitiAlgebraExercises(topicId, difficulty, count);
  if (topicId === 'grado13_relazioni_limiti_notevoli') return generateLimitiNotevoliExercises(topicId, difficulty, count);
  if (topicId === 'grado13_relazioni_continuita_asintoti') return generateContinuitaAsintotiExercises(topicId, difficulty, count);
  if (topicId === 'grado13_relazioni_derivate_fondamentali') return generateDerivateFondamentaliExercises(topicId, difficulty, count);
  if (topicId === 'grado13_relazioni_studio_funzione') return generateStudioFunzioneExercises(topicId, difficulty, count);
  if (topicId === 'grado13_relazioni_concavita_flessi') return generateConcavitaFlessiExercises(topicId, difficulty, count);
  if (topicId === 'grado13_relazioni_integrali_indefiniti') return generateIntegraliIndefinitiExercises(topicId, difficulty, count);
  if (topicId === 'grado13_relazioni_integrali_definiti') return generateIntegraliDefinitiExercises(topicId, difficulty, count);
  if (topicId === 'grado13_relazioni_equazioni_differenziali') return generateEquazioniDifferenzialiExercises(topicId, difficulty, count);
  return [];
}
export default generateGrade13RelazioniEFunzioniExercises;
