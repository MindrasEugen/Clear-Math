import { describe, it, expect } from 'vitest';
import {
  generateLimitiAlgebraExercises,
  generateLimitiNotevoliExercises,
  generateContinuitaAsintotiExercises,
  generateDerivateFondamentaliExercises,
  generateStudioFunzioneExercises,
  generateConcavitaFlessiExercises,
  generateIntegraliIndefinitiExercises,
  generateIntegraliDefinitiExercises,
  generateEquazioniDifferenzialiExercises,
  buildPoly,
  reduceFraction
} from '../relazioni_e_funzioni.js';
import { DIFFICULTY } from '../../../../data/constants.js';

// Parser generico e indipendente per polinomi/espressioni prodotte da buildPoly, riscritto da zero
// (scansione carattere per carattere via regex globale, non riusa la logica di costruzione) in modo
// da poter verificare la matematica dei generatori senza fidarsi della loro stessa formattazione.
const normalizeSign = (str) => (str.startsWith('-') ? str : `+${str}`);
const parseTerms = (str) => {
  const normalized = normalizeSign(str);
  const re = /([+-])(\d+)?(x³|x²|x|y''|y'|y|t²|t)?/g;
  const result = {};
  let m;
  while ((m = re.exec(normalized)) !== null) {
    if (m[0] === '') { re.lastIndex++; continue; }
    const sign = m[1] === '-' ? -1 : 1;
    const numPart = m[2] === undefined ? 1 : Number(m[2]);
    const label = m[3] || 'const';
    result[label] = (result[label] || 0) + sign * numPart;
  }
  return result;
};
const evalQuadratic = (coeffs, x) => (coeffs['x²'] || 0) * x * x + (coeffs['x'] || 0) * x + (coeffs['const'] || 0);
const parseFraction = (str) => {
  const m = str.match(/^(-?\d+)(?:\/(\d+))?$/);
  expect(m).not.toBeNull();
  return Number(m[1]) / (m[2] ? Number(m[2]) : 1);
};

describe('buildPoly (helper interno) - verifica su casi noti', () => {
  it('formatta correttamente segni e termini nulli', () => {
    expect(buildPoly([[3, 'x²'], [5, 'x'], [-2, '']])).toBe('3x²+5x-2');
    expect(buildPoly([[1, 'x²'], [0, 'x'], [-4, '']])).toBe('x²-4');
    expect(buildPoly([[-1, 'x'], [0, '']])).toBe('-x');
    expect(buildPoly([[0, 'x²'], [0, 'x'], [0, '']])).toBe('0');
    expect(buildPoly([[1, "y''"], [-3, "y'"], [2, 'y']])).toBe("y''-3y'+2y");
  });
});

describe('parseTerms (helper di test) - autoverifica', () => {
  it('decodifica correttamente l\'output di buildPoly', () => {
    expect(parseTerms('3x²+5x-2')).toEqual({ 'x²': 3, x: 5, const: -2 });
    expect(parseTerms('x²-4')).toEqual({ 'x²': 1, const: -4 });
    expect(parseTerms('-x')).toEqual({ x: -1 });
  });
});

describe('Grade 13 - Nucleo Relazioni e Funzioni', () => {
  describe('generateLimitiAlgebraExercises', () => {
    const TOPIC = 'grado13_relazioni_limiti_algebra';

    it('struttura valida (50 esercizi)', () => {
      const exercises = generateLimitiAlgebraExercises(TOPIC, DIFFICULTY.LOW, 50);
      expect(exercises).toHaveLength(50);
      exercises.forEach((ex) => {
        expect(ex.question).toBeTruthy();
        expect(ex.answer.value).toBeTruthy();
        expect(ex.topicId).toBe(TOPIC);
      });
    });

    it('LOW: sostituzione diretta in un polinomio', () => {
      const exercises = generateLimitiAlgebraExercises(TOPIC, DIFFICULTY.LOW, 100);
      exercises.forEach((ex) => {
        const m = ex.question.match(/lim\(x→(-?\d+)\) \[(.+)\]\./);
        expect(m).not.toBeNull();
        const x0 = Number(m[1]);
        const coeffs = parseTerms(m[2]);
        expect(Number(ex.answer.value)).toBe(evalQuadratic(coeffs, x0));
      });
    });

    it('MID: forma 0/0 - il rapporto vicino al punto tende al valore dichiarato', () => {
      const exercises = generateLimitiAlgebraExercises(TOPIC, DIFFICULTY.MID, 100);
      exercises.forEach((ex) => {
        const m = ex.question.match(/lim\(x→(-?\d+)\) \((.+)\)\/\((.+)\)\./);
        expect(m).not.toBeNull();
        const x0 = Number(m[1]);
        const num = parseTerms(m[2]);
        const den = parseTerms(m[3]);
        const xNear = x0 + 0.0001;
        const ratio = evalQuadratic(num, xNear) / evalQuadratic(den, xNear);
        expect(Math.abs(ratio - Number(ex.answer.value))).toBeLessThan(0.01);
      });
    });

    it('HIGH: limite a infinito = rapporto dei coefficienti direttivi', () => {
      const exercises = generateLimitiAlgebraExercises(TOPIC, DIFFICULTY.HIGH, 100);
      exercises.forEach((ex) => {
        const m = ex.question.match(/lim\(x→∞\) \((.+)\)\/\((.+)\)\./);
        expect(m).not.toBeNull();
        const num = parseTerms(m[1]);
        const den = parseTerms(m[2]);
        expect(ex.answer.value).toBe(reduceFraction(num['x²'], den['x²']));
        const xBig = 1e8;
        const ratioBig = evalQuadratic(num, xBig) / evalQuadratic(den, xBig);
        expect(Math.abs(ratioBig - num['x²'] / den['x²'])).toBeLessThan(1e-4);
      });
    });
  });

  describe('generateLimitiNotevoliExercises', () => {
    const TOPIC = 'grado13_relazioni_limiti_notevoli';

    it('struttura valida (50 esercizi)', () => {
      const exercises = generateLimitiNotevoliExercises(TOPIC, DIFFICULTY.LOW, 50);
      expect(exercises).toHaveLength(50);
      exercises.forEach((ex) => {
        expect(ex.question).toBeTruthy();
        expect(ex.answer.value).toBeTruthy();
      });
    });

    it('LOW: lim sin(kx)/x = k', () => {
      const exercises = generateLimitiNotevoliExercises(TOPIC, DIFFICULTY.LOW, 100);
      exercises.forEach((ex) => {
        const m = ex.question.match(/sin\((\d+)x\)\/x/);
        expect(m).not.toBeNull();
        const k = Number(m[1]);
        const h = 1e-6;
        expect(Math.abs(Math.sin(k * h) / h - Number(ex.answer.value))).toBeLessThan(1e-4);
      });
    });

    it('MID: sin(ax)/sin(bx) -> a/b, oppure (1-cos(kx))/x² -> k²/2', () => {
      const exercises = generateLimitiNotevoliExercises(TOPIC, DIFFICULTY.MID, 150);
      exercises.forEach((ex) => {
        const seni = ex.question.match(/sin\((\d+)x\)\/sin\((\d+)x\)/);
        const coseno = ex.question.match(/\(1-cos\((\d+)x\)\)\/x²/);
        if (seni) {
          const a = Number(seni[1]), b = Number(seni[2]);
          const h = 1e-6;
          const approx = Math.sin(a * h) / Math.sin(b * h);
          expect(Math.abs(approx - parseFraction(ex.answer.value))).toBeLessThan(1e-3);
        } else if (coseno) {
          const k = Number(coseno[1]);
          const h = 1e-3;
          const approx = (1 - Math.cos(k * h)) / (h * h);
          expect(Math.abs(approx - parseFraction(ex.answer.value))).toBeLessThan(1e-2);
        } else {
          throw new Error(`Formato domanda non riconosciuto: ${ex.question}`);
        }
      });
    });

    it('HIGH: lim (1+k/x)^x = e^k', () => {
      const exercises = generateLimitiNotevoliExercises(TOPIC, DIFFICULTY.HIGH, 50);
      exercises.forEach((ex) => {
        const m = ex.question.match(/\(1\+(\d+)\/x\)\^x/);
        expect(m).not.toBeNull();
        const k = Number(m[1]);
        expect(ex.answer.value).toBe(k === 1 ? 'e' : `e^${k}`);
        const numericValue = ex.answer.value === 'e' ? Math.E : Math.exp(Number(ex.answer.value.split('^')[1]));
        const approx = Math.pow(1 + k / 1e7, 1e7);
        expect(Math.abs(approx - numericValue) / numericValue).toBeLessThan(0.01);
      });
    });
  });

  describe('generateContinuitaAsintotiExercises', () => {
    const TOPIC = 'grado13_relazioni_continuita_asintoti';

    it('struttura valida (50 esercizi)', () => {
      const exercises = generateContinuitaAsintotiExercises(TOPIC, DIFFICULTY.LOW, 50);
      expect(exercises).toHaveLength(50);
      exercises.forEach((ex) => {
        expect(ex.question).toBeTruthy();
        expect(ex.answer.value).toBeTruthy();
      });
    });

    it('LOW: asintoto verticale = zero del denominatore', () => {
      const exercises = generateContinuitaAsintotiExercises(TOPIC, DIFFICULTY.LOW, 100);
      exercises.forEach((ex) => {
        const m = ex.question.match(/1\/\((.+)\)\./);
        expect(m).not.toBeNull();
        const den = parseTerms(m[1]);
        const root = -(den['const'] || 0) / (den['x'] || 1);
        expect(ex.answer.value).toBe(`x = ${root}`);
      });
    });

    it('MID: asintoto orizzontale = rapporto dei coefficienti direttivi', () => {
      const exercises = generateContinuitaAsintotiExercises(TOPIC, DIFFICULTY.MID, 100);
      exercises.forEach((ex) => {
        const m = ex.question.match(/f\(x\) = \((.+)\)\/\((.+)\)\./);
        expect(m).not.toBeNull();
        const num = parseTerms(m[1]);
        const den = parseTerms(m[2]);
        expect(ex.answer.value).toBe(`y = ${reduceFraction(num['x'], den['x'])}`);
      });
    });

    it('HIGH: asintoto obliquo verificato numericamente per x grande', () => {
      const exercises = generateContinuitaAsintotiExercises(TOPIC, DIFFICULTY.HIGH, 100);
      exercises.forEach((ex) => {
        const mq = ex.question.match(/f\(x\) = \((.+)\)\/\((.+)\)\./);
        expect(mq).not.toBeNull();
        const num = parseTerms(mq[1]);
        const den = parseTerms(mq[2]);
        const ma = ex.answer.value.match(/^y = (.+)$/);
        expect(ma).not.toBeNull();
        const line = parseTerms(ma[1]);
        const f = (x) => evalQuadratic(num, x) / ((den['x'] || 0) * x + (den['const'] || 0));
        const lineVal = (x) => (line['x'] || 0) * x + (line['const'] || 0);
        const xBig = 1e6;
        expect(Math.abs(f(xBig) - lineVal(xBig))).toBeLessThan(0.01);
      });
    });
  });

  describe('generateDerivateFondamentaliExercises', () => {
    const TOPIC = 'grado13_relazioni_derivate_fondamentali';

    it('struttura valida (50 esercizi)', () => {
      const exercises = generateDerivateFondamentaliExercises(TOPIC, DIFFICULTY.LOW, 50);
      expect(exercises).toHaveLength(50);
      exercises.forEach((ex) => {
        expect(ex.question).toBeTruthy();
        expect(ex.answer.value).toBeTruthy();
      });
    });

    it('LOW: derivata di un polinomio di 3° grado', () => {
      const exercises = generateDerivateFondamentaliExercises(TOPIC, DIFFICULTY.LOW, 100);
      exercises.forEach((ex) => {
        const m = ex.question.match(/f\(x\) = (.+)\./);
        expect(m).not.toBeNull();
        const c = parseTerms(m[1]);
        const expected = buildPoly([[3 * (c['x³'] || 0), 'x²'], [2 * (c['x²'] || 0), 'x'], [c['x'] || 0, '']]);
        expect(ex.answer.value).toBe(expected);
      });
    });

    it('MID: regola del prodotto', () => {
      const exercises = generateDerivateFondamentaliExercises(TOPIC, DIFFICULTY.MID, 100);
      exercises.forEach((ex) => {
        const m = ex.question.match(/f\(x\) = \((.+?)\)\((.+?)\) usando/);
        expect(m).not.toBeNull();
        const f1 = parseTerms(m[1]), f2 = parseTerms(m[2]);
        const a = f1['x'] || 0, b = f1['const'] || 0, c = f2['x'] || 0, d = f2['const'] || 0;
        const expected = buildPoly([[2 * a * c, 'x'], [a * d + b * c, '']]);
        expect(ex.answer.value).toBe(expected);
      });
    });

    it('HIGH: regola della catena, verificata numericamente come derivata reale', () => {
      const exercises = generateDerivateFondamentaliExercises(TOPIC, DIFFICULTY.HIGH, 100);
      exercises.forEach((ex) => {
        const mq = ex.question.match(/f\(x\) = \((.+)\)\^(\d+) usando/);
        expect(mq).not.toBeNull();
        const base = parseTerms(mq[1]);
        const n = Number(mq[2]);
        const a = base['x'] || 0, b = base['const'] || 0;
        const f = (x) => Math.pow(a * x + b, n);
        const ma = ex.answer.value.match(/^(-?\d*)\((.+)\)\^(\d+)$/);
        expect(ma).not.toBeNull();
        const coeffStr = ma[1];
        const coeff = coeffStr === '' ? 1 : coeffStr === '-' ? -1 : Number(coeffStr);
        const ansBase = parseTerms(ma[2]);
        const ansExp = Number(ma[3]);
        const fPrimeClaimed = (x) => coeff * Math.pow((ansBase['x'] || 0) * x + (ansBase['const'] || 0), ansExp);
        const x0 = 2.7, h = 1e-5;
        const numericDeriv = (f(x0 + h) - f(x0 - h)) / (2 * h);
        expect(Math.abs(numericDeriv - fPrimeClaimed(x0))).toBeLessThan(Math.max(1, Math.abs(numericDeriv)) * 0.01);
      });
    });
  });

  describe('generateStudioFunzioneExercises', () => {
    const TOPIC = 'grado13_relazioni_studio_funzione';

    it('struttura valida (50 esercizi)', () => {
      const exercises = generateStudioFunzioneExercises(TOPIC, DIFFICULTY.LOW, 50);
      expect(exercises).toHaveLength(50);
      exercises.forEach((ex) => {
        expect(ex.question).toBeTruthy();
        expect(ex.answer.value).toBeTruthy();
      });
    });

    it('LOW/MID: il punto stazionario e il tipo (massimo/minimo) sono coerenti con f\'(x)=2ax+b', () => {
      [DIFFICULTY.LOW, DIFFICULTY.MID].forEach((diff) => {
        const exercises = generateStudioFunzioneExercises(TOPIC, diff, 100);
        exercises.forEach((ex) => {
          const m = ex.question.match(/f\(x\) = (.+), determina/);
          expect(m).not.toBeNull();
          const coeffs = parseTerms(m[1]);
          const a = coeffs['x²'] || 0, b = coeffs['x'] || 0;
          const hExpected = -b / (2 * a);
          const tipoExpected = a > 0 ? 'minimo' : 'massimo';
          const ma = ex.answer.value.match(/^x = (-?\d+), (minimo|massimo) relativo$/);
          expect(ma).not.toBeNull();
          expect(Number(ma[1]) + 0).toBe(hExpected + 0);
          expect(ma[2]).toBe(tipoExpected);
          // verifica indipendente del segno di f' immediatamente a sinistra/destra del punto
          const fPrime = (x) => 2 * a * x + b;
          const signBefore = Math.sign(fPrime(hExpected - 0.5));
          const signAfter = Math.sign(fPrime(hExpected + 0.5));
          if (tipoExpected === 'minimo') { expect(signBefore).toBeLessThan(0); expect(signAfter).toBeGreaterThan(0); }
          else { expect(signBefore).toBeGreaterThan(0); expect(signAfter).toBeLessThan(0); }
        });
      });
    });

    it('HIGH: punti stazionari della cubica x³-3k²x', () => {
      const exercises = generateStudioFunzioneExercises(TOPIC, DIFFICULTY.HIGH, 100);
      exercises.forEach((ex) => {
        const m = ex.question.match(/f\(x\) = (.+), determina/);
        expect(m).not.toBeNull();
        const coeffs = parseTerms(m[1]);
        const xCoeff = coeffs['x'] || 0; // = -3k^2
        const kSquared = -xCoeff / 3;
        expect(Number.isInteger(kSquared)).toBe(true);
        const k = Math.sqrt(kSquared);
        expect(Number.isInteger(k)).toBe(true);
        expect(ex.answer.value).toBe(`x = -${k} massimo relativo, x = ${k} minimo relativo`);
        const fPrime = (x) => 3 * x * x + xCoeff;
        expect(fPrime(-k - 0.1)).toBeGreaterThan(0);
        expect(fPrime(-k + 0.1)).toBeLessThan(0);
        expect(fPrime(k - 0.1)).toBeLessThan(0);
        expect(fPrime(k + 0.1)).toBeGreaterThan(0);
      });
    });
  });

  describe('generateConcavitaFlessiExercises', () => {
    const TOPIC = 'grado13_relazioni_concavita_flessi';

    it('struttura valida (50 esercizi)', () => {
      const exercises = generateConcavitaFlessiExercises(TOPIC, DIFFICULTY.LOW, 50);
      expect(exercises).toHaveLength(50);
      exercises.forEach((ex) => {
        expect(ex.question).toBeTruthy();
        expect(ex.answer.value).toBeTruthy();
      });
    });

    it('il punto di flesso e coerente con f\'\'(x)=6x+2·coeff(x²), e concordi tra coeff(x²) e coeff(x)', () => {
      [DIFFICULTY.LOW, DIFFICULTY.MID, DIFFICULTY.HIGH].forEach((diff) => {
        const exercises = generateConcavitaFlessiExercises(TOPIC, diff, 60);
        exercises.forEach((ex) => {
          const m = ex.question.match(/f\(x\) = (.+), determina/);
          expect(m).not.toBeNull();
          const coeffs = parseTerms(m[1]);
          const x2Coeff = coeffs['x²'] || 0; // = -3h
          const xCoeff = coeffs['x'] || 0; // = 3h^2, deve essere coerente con lo stesso h
          const h = -x2Coeff / 3;
          expect(Number.isInteger(h)).toBe(true);
          expect(xCoeff).toBe(3 * h * h);
          const fSecond = (x) => 6 * x + 2 * x2Coeff;
          expect(Math.abs(fSecond(h))).toBeLessThan(1e-9);
          expect(fSecond(h - 1)).toBeLessThan(0);
          expect(fSecond(h + 1)).toBeGreaterThan(0);
          if (diff === DIFFICULTY.HIGH) {
            expect(ex.answer.value).toBe(`x = ${h} (flesso), concava verso il basso per x < ${h}, verso l'alto per x > ${h}`);
          } else {
            expect(ex.answer.value).toBe(`x = ${h}`);
          }
        });
      });
    });
  });

  describe('generateIntegraliIndefinitiExercises', () => {
    const TOPIC = 'grado13_relazioni_integrali_indefiniti';

    it('struttura valida (50 esercizi)', () => {
      const exercises = generateIntegraliIndefinitiExercises(TOPIC, DIFFICULTY.LOW, 50);
      expect(exercises).toHaveLength(50);
      exercises.forEach((ex) => {
        expect(ex.question).toBeTruthy();
        expect(ex.answer.value).toBeTruthy();
      });
    });

    it('LOW: integrale di una potenza', () => {
      const exercises = generateIntegraliIndefinitiExercises(TOPIC, DIFFICULTY.LOW, 100);
      exercises.forEach((ex) => {
        const m = ex.question.match(/∫x\^(\d+) dx/);
        expect(m).not.toBeNull();
        const n = Number(m[1]);
        expect(ex.answer.value).toBe(n === 0 ? 'x + C' : `x^${n + 1}/${n + 1} + C`);
      });
    });

    it('MID: integrale di un polinomio (linearita)', () => {
      const exercises = generateIntegraliIndefinitiExercises(TOPIC, DIFFICULTY.MID, 100);
      exercises.forEach((ex) => {
        const m = ex.question.match(/∫\((.+)\) dx/);
        expect(m).not.toBeNull();
        const coeffs = parseTerms(m[1]);
        const A = coeffs['x²'] || 0, B = coeffs['x'] || 0, C = coeffs['const'] || 0;
        expect(A % 3 === 0).toBe(true);
        expect(B % 2 === 0).toBe(true);
        const expected = `${buildPoly([[A / 3, 'x³'], [B / 2, 'x²'], [C, 'x']])} + C`;
        expect(ex.answer.value).toBe(expected);
      });
    });

    it('HIGH: integrazione per sostituzione lineare, verificata come antiderivata reale', () => {
      const exercises = generateIntegraliIndefinitiExercises(TOPIC, DIFFICULTY.HIGH, 100);
      exercises.forEach((ex) => {
        const mq = ex.question.match(/∫\((.+)\)\^(\d+) dx usando/);
        expect(mq).not.toBeNull();
        const base = parseTerms(mq[1]);
        const a = base['x'] || 0, b = base['const'] || 0;
        const n = Number(mq[2]);
        const integrand = (x) => Math.pow(a * x + b, n);
        const ma = ex.answer.value.match(/^(-)?\((.+)\)\^(\d+)(?:\/(-?\d+))?\s\+\sC$/);
        expect(ma).not.toBeNull();
        const sign = ma[1] === '-' ? -1 : 1;
        const ansBase = parseTerms(ma[2]);
        const exp = Number(ma[3]);
        const denom = ma[4] ? Number(ma[4]) : 1;
        const F = (x) => (sign * Math.pow((ansBase['x'] || 0) * x + (ansBase['const'] || 0), exp)) / denom;
        const x0 = 1.9, h = 1e-5;
        const numericDeriv = (F(x0 + h) - F(x0 - h)) / (2 * h);
        expect(Math.abs(numericDeriv - integrand(x0))).toBeLessThan(Math.max(1, Math.abs(integrand(x0))) * 0.01);
      });
    });
  });

  describe('generateIntegraliDefinitiExercises', () => {
    const TOPIC = 'grado13_relazioni_integrali_definiti';

    it('struttura valida (50 esercizi)', () => {
      const exercises = generateIntegraliDefinitiExercises(TOPIC, DIFFICULTY.LOW, 50);
      expect(exercises).toHaveLength(50);
      exercises.forEach((ex) => {
        expect(ex.question).toBeTruthy();
        expect(ex.answer.value).toBeTruthy();
      });
    });

    it('LOW: integrale definito di x', () => {
      const exercises = generateIntegraliDefinitiExercises(TOPIC, DIFFICULTY.LOW, 100);
      exercises.forEach((ex) => {
        const m = ex.question.match(/∫\[da (-?\d+) a (-?\d+)\] x dx/);
        expect(m).not.toBeNull();
        const [p, q] = [Number(m[1]), Number(m[2])];
        expect(ex.answer.value).toBe(reduceFraction(q * q - p * p, 2));
      });
    });

    it('MID: integrale definito di x²', () => {
      const exercises = generateIntegraliDefinitiExercises(TOPIC, DIFFICULTY.MID, 100);
      exercises.forEach((ex) => {
        const m = ex.question.match(/∫\[da (-?\d+) a (-?\d+)\] x² dx/);
        expect(m).not.toBeNull();
        const [p, q] = [Number(m[1]), Number(m[2])];
        expect(ex.answer.value).toBe(reduceFraction(q ** 3 - p ** 3, 3));
      });
    });

    it('HIGH: area sotto la parabola x² tra 0 e L', () => {
      const exercises = generateIntegraliDefinitiExercises(TOPIC, DIFFICULTY.HIGH, 100);
      exercises.forEach((ex) => {
        const m = ex.question.match(/tra 0 e (\d+)\./);
        expect(m).not.toBeNull();
        const L = Number(m[1]);
        expect(ex.answer.value).toBe(reduceFraction(L ** 3, 3));
      });
    });
  });

  describe('generateEquazioniDifferenzialiExercises', () => {
    const TOPIC = 'grado13_relazioni_equazioni_differenziali';

    it('struttura valida (50 esercizi)', () => {
      const exercises = generateEquazioniDifferenzialiExercises(TOPIC, DIFFICULTY.LOW, 50);
      expect(exercises).toHaveLength(50);
      exercises.forEach((ex) => {
        expect(ex.question).toBeTruthy();
        expect(ex.answer.value).toBeTruthy();
      });
    });

    it('LOW: y\'=ky -> y=C·e^(kx)', () => {
      const exercises = generateEquazioniDifferenzialiExercises(TOPIC, DIFFICULTY.LOW, 100);
      exercises.forEach((ex) => {
        const m = ex.question.match(/y' = (-?\d+)y\./);
        expect(m).not.toBeNull();
        const k = Number(m[1]);
        const expected = k === 1 ? 'y = C·e^x' : k === -1 ? 'y = C·e^(-x)' : `y = C·e^(${k}x)`;
        expect(ex.answer.value).toBe(expected);
      });
    });

    it('MID: y\'=kx -> y=(k/2)x²+C, con k/2 sempre intero', () => {
      const exercises = generateEquazioniDifferenzialiExercises(TOPIC, DIFFICULTY.MID, 100);
      exercises.forEach((ex) => {
        const m = ex.question.match(/y' = (-?\d+)x\./);
        expect(m).not.toBeNull();
        const k = Number(m[1]);
        expect(k % 2 === 0).toBe(true);
        const mAns = ex.answer.value.match(/^y = (.+) \+ C$/);
        expect(mAns).not.toBeNull();
        const parsed = parseTerms(mAns[1]);
        expect((parsed['x²'] || 0) + 0).toBe(k / 2 + 0);
      });
    });

    it('HIGH: radici dell\'equazione caratteristica coerenti con i coefficienti e con la soluzione generale', () => {
      const exercises = generateEquazioniDifferenzialiExercises(TOPIC, DIFFICULTY.HIGH, 100);
      exercises.forEach((ex) => {
        const mRadici = ex.question.match(/con radici t=(-?\d+) e t=(-?\d+)\./);
        expect(mRadici).not.toBeNull();
        const [r1, r2] = [Number(mRadici[1]), Number(mRadici[2])];
        const mChar = ex.question.match(/equazione caratteristica (.+) = 0 con radici/);
        expect(mChar).not.toBeNull();
        const charCoeffs = parseTerms(mChar[1]);
        const b = charCoeffs['t'] || 0, c = charCoeffs['const'] || 0;
        // le radici dichiarate devono davvero annullare t^2+bt+c
        expect(r1 * r1 + b * r1 + c).toBe(0);
        expect(r2 * r2 + b * r2 + c).toBe(0);
        expect(ex.answer.value).toBe(`y = C1·e^(${r1}x) + C2·e^(${r2}x)`);
      });
    });
  });
});
