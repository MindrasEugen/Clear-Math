const fs = require('fs');
const file2 = 'src/utils/exerciseGenerators/grade2/dati_e_previsioni.js';
let content = fs.readFileSync(file2, 'utf-8');

// MOD2
const mod2_old = "    if (difficulty === DIFFICULTY.LOW) {\n      const cat = randomChoice(categorie);\n      const freq = randomInt(3, 15);\n      question = `In un'indagine di classe, ${freq} bambini hanno indicato \"${cat}\" come animale preferito. Qual e la frequenza di questa risposta?`;\n      answer = freq.toString();\n      hints = ['La frequenza e il numero di volte che una risposta e stata data'];\n\n    } else if (difficulty === DIFFICULTY.MID) {\n      const scelte = coloriPreferiti.slice(0, 3);\n      const frequenze = scelte.map(() => randomInt(2, 12));\n      const tabellaTesto = scelte.map((c, idx) => `${c}: ${frequenze[idx]}`).join(', ');\n      const totale = frequenze.reduce((a, b) => a + b, 0);\n      question = `Tabella di frequenza dei colori preferiti: ${tabellaTesto}. Quanti bambini in totale sono stati intervistati?`;\n      answer = totale.toString();\n      hints = ['Somma tutte le frequenze della tabella'];\n\n    } else {\n      const scelte = coloriPreferiti;\n      const frequenze = scelte.map(() => randomInt(2, 15));\n      const tabellaTesto = scelte.map((c, idx) => `${c}: ${frequenze[idx]}`).join(', ');\n      const maxFreq = Math.max(...frequenze);\n      const coloreMax = scelte[frequenze.indexOf(maxFreq)];\n      question = `Tabella di frequenza: ${tabellaTesto}. Quale colore e stato scelto piu frequentemente?`;\n      answer = coloreMax;\n      hints = ['Cerca il valore piu alto nella tabella e il colore corrispondente'];\n    }";

console.log("File read, starting modifications...");
console.log("Content length:", content.length);
console.log("Searching for mod2_old...");

if (content.includes(mod2_old.substring(0, 100))) {
  console.log("Found partial match");
} else {
  console.log("Pattern not found exactly");
}
