/**
 * Controllo dell'identità degli esercizi (Tappa 19), senza vitest.
 *
 * Uso:  node scripts/controlla-identita.js 5        (uno o più gradi)
 * Esce con codice 1 se trova problemi. Le regole sono in src/exercises/identityCheck.js.
 */
import { checkExerciseIdentity } from '../src/exercises/identityCheck.js';

const grades = process.argv.slice(2).map(Number).filter((n) => n >= 1 && n <= 13);
if (grades.length === 0) {
  console.error('Indica almeno un grado: node scripts/controlla-identita.js 5');
  process.exit(1);
}

const { problems, keysByGrade, checked } = checkExerciseIdentity({ grades });
for (const grade of grades) {
  console.log(`Grado ${grade}: ${keysByGrade[grade].length} varianti con templateKey`);
}
console.log(`Esercizi controllati: ${checked}`);
if (problems.length > 0) {
  console.log(`\n${problems.length} problemi:`);
  for (const problem of problems.slice(0, 200)) console.log(`- ${problem}`);
  process.exit(1);
}
console.log('Nessun problema.');
