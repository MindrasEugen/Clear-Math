import re

# Modifica 1: relazioni_e_funzioni.js - generateTabelleDoppiaEntrataExercises
file1 = r'C:\Users\mandr\Desktop\Clear-math\src\utils\exerciseGenerators\grade2\relazioni_e_funzioni.js'

with open(file1, 'r', encoding='utf-8') as f:
    content1 = f.read()

# Cerco il blocco if/else che inizia con "if (difficulty === DIFFICULTY.LOW)" dentro generateTabelleDoppiaEntrataExercises
# Userò una regex per trovare il blocco esatto nella funzione

# Il blocco da sostituire va da "if (difficulty === DIFFICULTY.LOW) {" a "}" che chiude l'else finale
# Dentro generateTabelleDoppiaEntrataExercises

pattern1 = r'(export function generateTabelleDoppiaEntrataExercises.*?for \(let i = 0; i < count; i\+\+\) \{\s*let question, answer, hints;)\s*if \(difficulty === DIFFICULTY\.LOW\) \{[^}]*\} else if \(difficulty === DIFFICULTY\.MID\) \{[^}]*\} else \{[^}]*\}'

new_block1 = r'''\1
    if (difficulty === DIFFICULTY.LOW) {
      const variant = randomChoice(['valore_cella', 'conta_celle']);

      switch (variant) {
        case 'valore_cella': {
          const riga = randomChoice(righe);
          const colonna = randomChoice(colonne);
          const valore = randomInt(1, 9);
          question = `In una tabella a doppia entrata, la riga "${riga}" incrocia la colonna "${colonna}" nella cella con il valore ${valore}. Qual e il valore per un oggetto ${colonna} di colore ${riga}?`;
          answer = valore.toString();
          hints = ['Il valore si trova nella cella dove riga e colonna si incrociano'];
          break;
        }
        case 'conta_celle': {
          question = `Una tabella a doppia entrata ha ${righe.length} righe (colori) e ${colonne.length} colonne (taglie). Quante celle ci sono in totale?`;
          answer = (righe.length * colonne.length).toString();
          hints = ['Moltiplica il numero di righe per il numero di colonne'];
          break;
        }
      }

    } else if (difficulty === DIFFICULTY.MID) {
      const variant = randomChoice(['totale_riga', 'totale_colonna']);
      const valori = {};
      righe.forEach(r => {
        valori[r] = {};
        colonne.forEach(c => {
          valori[r][c] = randomInt(1, 10);
        });
      });
      const tabellaTesto = righe.map(r => `${r}: ` + colonne.map(c => `${c}=${valori[r][c]}`).join(', ')).join(' | ');

      switch (variant) {
        case 'totale_riga': {
          const rigaScelta = randomChoice(righe);
          const totaleRiga = colonne.reduce((sum, c) => sum + valori[rigaScelta][c], 0);
          question = `Tabella a doppia entrata (righe=colore, colonne=taglia): ${tabellaTesto}. Qual e il totale della riga "${rigaScelta}"?`;
          answer = totaleRiga.toString();
          hints = [`Somma i valori di tutte le celle della riga "${rigaScelta}"`];
          break;
        }
        case 'totale_colonna': {
          const colonnaScelta = randomChoice(colonne);
          const totaleColonna = righe.reduce((sum, r) => sum + valori[r][colonnaScelta], 0);
          question = `Tabella a doppia entrata (righe=colore, colonne=taglia): ${tabellaTesto}. Qual e il totale della colonna "${colonnaScelta}"?`;
          answer = totaleColonna.toString();
          hints = [`Somma i valori di tutte le celle della colonna "${colonnaScelta}"`];
          break;
        }
      }

    } else {
      const variant = randomChoice(['totale_generale', 'valore_massimo']);
      const valori = {};
      righe.forEach(r => {
        valori[r] = {};
        colonne.forEach(c => {
          valori[r][c] = randomInt(1, 10);
        });
      });
      const tabellaTesto = righe.map(r => `${r}: ` + colonne.map(c => `${c}=${valori[r][c]}`).join(', ')).join(' | ');

      switch (variant) {
        case 'totale_generale': {
          const totaleGenerale = righe.reduce((sum, r) => sum + colonne.reduce((s, c) => s + valori[r][c], 0), 0);
          question = `Tabella a doppia entrata (righe=colore, colonne=taglia): ${tabellaTesto}. Qual e il totale generale di tutta la tabella?`;
          answer = totaleGenerale.toString();
          hints = ['Somma tutti i valori di tutte le celle della tabella'];
          break;
        }
        case 'valore_massimo': {
          const maxVal = Math.max(...righe.flatMap(r => colonne.map(c => valori[r][c])));
          question = `Tabella a doppia entrata (righe=colore, colonne=taglia): ${tabellaTesto}. Qual e il valore piu alto nella tabella?`;
          answer = maxVal.toString();
          hints = ['Confronta tutti i valori della tabella per trovare il massimo'];
          break;
        }
      }
    }'''

print("Approccio con regex risulta complesso. Userò ricerca/sostituzione manuale basata su linee.")
