/**
 * Controlli sull'identità degli esercizi (Tappa 19): usati dal test identita.test.js e dallo
 * script scripts/controlla-identita.js (che si può eseguire anche dove vitest non parte).
 *
 * Genera molti esercizi con un seme fisso e controlla, per i gradi indicati:
 * - ogni esercizio ha templateKey, family dell'elenco (families.js), params e impronta;
 * - la templateKey ha la forma grado<N>.<nucleo>.<generatore>.<variante> e appartiene a una sola
 *   variante (stesso generatore, stessa difficoltà, stessa famiglia);
 * - stessa impronta → stessa risposta e stesse opzioni: se no nei params manca qualcosa;
 * - stessa variante e stessa domanda (con le stesse opzioni) → stessa impronta: se no nei params
 *   c'è qualcosa che lo studente non vede (o un'estrazione casuale inutile).
 */
import { generateExercises } from './generators/index.js';
import { getGradeTopics } from '../../../src/data/curriculum/index.js';
import { setRandomSeed } from './random.js';
import { FAMILY_NAMES } from './families.js';

const DIFFICULTIES = ['low', 'mid', 'high'];
const KEY_PATTERN = /^grado(\d+)\.[a-z_]+\.[a-z0-9_]+\.[a-z0-9_]+$/;

const optionLabels = (exercise) =>
  Array.isArray(exercise.options) ? exercise.options.map((option) => String(option.label)).sort() : [];

/**
 * @param {{ grades: number[], perCombo?: number, seed?: number }} input
 * @returns {{ problems: string[], keysByGrade: Record<number, string[]>, checked: number }}
 */
export function checkExerciseIdentity({ grades, perCombo = 200, seed = 20261227 }) {
  const problems = [];
  const report = (text) => {
    // Lo stesso problema compare in molti esercizi: basta dirlo una volta
    if (!problems.includes(text)) problems.push(text);
  };
  const keyOwner = new Map();
  const byFingerprint = new Map();
  const byVisibleContent = new Map();
  const keysByGrade = {};
  let checked = 0;

  setRandomSeed(seed);
  for (const grade of grades) {
    const keys = new Set();
    for (const topic of getGradeTopics(grade)) {
      for (const difficulty of DIFFICULTIES) {
        for (const exercise of generateExercises(grade, topic.id, difficulty, perCombo)) {
          checked++;
          const meta = exercise.metadata;
          const where = `${topic.id} (${difficulty}, ${meta.generator})`;

          if (!meta.templateKey) {
            report(`${where}: esercizio senza templateKey`);
            continue;
          }
          const key = meta.templateKey;
          keys.add(key);
          const match = KEY_PATTERN.exec(key);
          if (!match) report(`${key}: forma non valida (serve grado<N>.<nucleo>.<generatore>.<variante>)`);
          else if (Number(match[1]) !== grade) report(`${key}: il grado della chiave non è ${grade}`);
          if (!FAMILY_NAMES.includes(meta.family)) report(`${key}: famiglia "${meta.family}" non nell'elenco`);
          if (meta.params === null || typeof meta.params !== 'object' || Array.isArray(meta.params)) {
            report(`${key}: params mancanti (devono essere un oggetto, anche vuoto)`);
            continue;
          }

          const owner = `${meta.generator}|${difficulty}|${meta.family}`;
          if (!keyOwner.has(key)) keyOwner.set(key, owner);
          else if (keyOwner.get(key) !== owner) {
            report(`${key}: usata da varianti diverse (${keyOwner.get(key)} e ${owner})`);
          }

          const answer = String(exercise.answer?.value);
          const options = JSON.stringify(optionLabels(exercise));
          const known = byFingerprint.get(meta.instanceFingerprint);
          if (!known) byFingerprint.set(meta.instanceFingerprint, { answer, options, params: meta.params });
          else if (known.answer !== answer || known.options !== options) {
            report(`${key}: stessi params ${JSON.stringify(meta.params)} ma risposte o opzioni diverse ` +
              `("${known.answer}" e "${answer}"): nei params manca qualcosa`);
          }

          const visible = `${key}|${exercise.question}|${options}`;
          const seen = byVisibleContent.get(visible);
          if (!seen) byVisibleContent.set(visible, { fingerprint: meta.instanceFingerprint, params: meta.params });
          else if (seen.fingerprint !== meta.instanceFingerprint) {
            report(`${key}: stessa domanda ma params diversi (${JSON.stringify(seen.params)} e ` +
              `${JSON.stringify(meta.params)}): nei params c'è qualcosa che non si vede`);
          }
        }
      }
    }
    keysByGrade[grade] = [...keys].sort();
  }
  return { problems, keysByGrade, checked };
}
