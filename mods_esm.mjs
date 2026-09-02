import fs from 'fs';
const file2 = 'src/utils/exerciseGenerators/grade2/dati_e_previsioni.js';
let content = fs.readFileSync(file2, 'utf-8');

const mod2_old = `    if (difficulty === DIFFICULTY.LOW) {
      const cat = randomChoice(categorie);
      const freq = randomInt(3, 15);
      question = \`In un'indagine di classe, \${freq} bambini hanno indicato "\${cat}" come animale preferito. Qual e la frequenza di questa risposta?\`;
      answer = freq.toString();
      hints = ['La frequenza e il numero di volte che una risposta e stata data'];

    } else if (difficulty === DIFFICULTY.MID) {
      const scelte = coloriPreferiti.slice(0, 3);
      const frequenze = scelte.map(() => randomInt(2, 12));
      const tabellaTesto = scelte.map((c, idx) => \`\${c}: \${frequenze[idx]}\`).join(', ');
      const totale = frequenze.reduce((a, b) => a + b, 0);
      question = \`Tabella di frequenza dei colori preferiti: \${tabellaTesto}. Quanti bambini in totale sono stati intervistati?\`;
      answer = totale.toString();
      hints = ['Somma tutte le frequenze della tabella'];

    } else {
      const scelte = coloriPreferiti;
      const frequenze = scelte.map(() => randomInt(2, 15));
      const tabellaTesto = scelte.map((c, idx) => \`\${c}: \${frequenze[idx]}\`).join(', ');
      const maxFreq = Math.max(...frequenze);
      const coloreMax = scelte[frequenze.indexOf(maxFreq)];
      question = \`Tabella di frequenza: \${tabellaTesto}. Quale colore e stato scelto piu frequentemente?\`;
      answer = coloreMax;
      hints = ['Cerca il valore piu alto nella tabella e il colore corrispondente'];
    }`;

if (!content.includes(mod2_old)) {
  console.log("❌ MOD2 pattern not found");
  process.exit(1);
}

console.log("✓ MOD2 pattern found");
