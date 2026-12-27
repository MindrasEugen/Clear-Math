/**
 * Fotografia degli esercizi (Tappa 19): genera, con un seme fisso, gli esercizi di ogni
 * grado, argomento e difficoltà e li scrive in un file JSON. Serve a controllare che un
 * riordino dei generatori non cambi nulla di ciò che lo studente vede o che viene corretto.
 *
 * Uso:  node scripts/fotografia-esercizi.js <file-di-uscita.json>
 * Poi:  confronta due fotografie (prima e dopo) con un diff dei file.
 *
 * Restano fuori i campi che cambiano a ogni esecuzione (id con l'ora, createdAt) e
 * quelli d'identità aggiunti dalla Tappa 19 (metadata), che non sono contenuto.
 */
import { writeFileSync } from 'node:fs';
import { generateExercises } from '../src/exercises/generators/index.js';
import { getGradeTopics } from '../../src/data/curriculum/index.js';
import { setRandomSeed } from '../src/exercises/random.js';

const out = process.argv[2];
if (!out) {
  console.error('Indica il file di uscita: node scripts/fotografia-esercizi.js fotografia.json');
  process.exit(1);
}

const pick = (ex) => ({
  topicId: ex.topicId,
  type: ex.type,
  question: ex.question,
  answer: ex.answer,
  options: ex.options,
  difficulty: ex.difficulty,
  points: ex.points,
  estimatedTime: ex.estimatedTime,
  hints: ex.hints,
  solution: ex.solution
});

const snapshot = [];
setRandomSeed(424242);
for (let grade = 1; grade <= 13; grade++) {
  for (const topic of getGradeTopics(grade)) {
    for (const difficulty of ['low', 'mid', 'high']) {
      const exercises = generateExercises(grade, topic.id, difficulty, 20);
      snapshot.push({ grade, topicId: topic.id, difficulty, exercises: exercises.map(pick) });
    }
  }
}
writeFileSync(out, JSON.stringify(snapshot, null, 1) + '\n', 'utf8');
const total = snapshot.reduce((n, c) => n + c.exercises.length, 0);
console.log(`Fotografia scritta in ${out}: ${snapshot.length} combinazioni, ${total} esercizi`);
