/**
 * Crea i prompt pronti da incollare, uno per grado (seme-esercizi/prompt/grado-NN.md),
 * a partire dal modello (prompt/modello.md) e dal curriculum dell'app.
 *
 * Uso, dalla cartella principale del progetto:
 *   node seme-esercizi/strumenti/genera-prompt.js
 *
 * Va rilanciato ogni volta che cambia il modello o il curriculum: i file grado-NN.md
 * non si modificano a mano.
 */
import { readFileSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { getGradeInfo, getGradeTopics } from '../../src/data/curriculum/index.js'

const promptDir = join(dirname(fileURLToPath(import.meta.url)), '..', 'prompt')
const template = readFileSync(join(promptDir, 'modello.md'), 'utf8')

// Nomi delle classi scritti per esteso, con gli accenti (nel curriculum mancano)
const CLASS_NAMES = {
  1: 'Classe Prima della scuola primaria',
  2: 'Classe Seconda della scuola primaria',
  3: 'Classe Terza della scuola primaria',
  4: 'Classe Quarta della scuola primaria',
  5: 'Classe Quinta della scuola primaria',
  6: 'Classe Prima della scuola secondaria di primo grado',
  7: 'Classe Seconda della scuola secondaria di primo grado',
  8: 'Classe Terza della scuola secondaria di primo grado',
  9: 'Classe Prima della scuola secondaria di secondo grado',
  10: 'Classe Seconda della scuola secondaria di secondo grado',
  11: 'Classe Terza della scuola secondaria di secondo grado',
  12: 'Classe Quarta della scuola secondaria di secondo grado',
  13: 'Classe Quinta della scuola secondaria di secondo grado',
}

// Il curriculum è scritto senza accenti (da sistemare nella Tappa 04): qui si correggono
// le parole note, così l'AI non copia gli errori. "incognita" e "compravendita" sono giuste.
const ACCENTS = {
  probabilita: 'probabilità', unita: 'unità', divisibilita: 'divisibilità', capacita: 'capacità',
  proporzionalita: 'proporzionalità', perpendicolarita: 'perpendicolarità', quantita: 'quantità',
  piu: 'più', eccentricita: 'eccentricità', densita: 'densità', convessita: 'convessità',
  continuita: 'continuità', concavita: 'concavità',
}

/** Corregge gli accenti mancanti, mantenendo la maiuscola iniziale. */
function fixAccents(text) {
  return text.replace(/\b[A-Za-z]+\b/g, (word) => {
    const fixed = ACCENTS[word.toLowerCase()]
    if (!fixed) return word
    return word[0] === word[0].toUpperCase() ? fixed[0].toUpperCase() + fixed.slice(1) : fixed
  })
}

for (let grade = 1; grade <= 13; grade++) {
  const info = getGradeInfo(grade)
  const topics = getGradeTopics(grade)
  if (!info || topics.length === 0) throw new Error(`Grado ${grade}: curriculum non trovato`)

  const topicList = topics
    .map((topic) => `- \`${topic.id}\`: ${fixAccents(topic.name)}. ${fixAccents(topic.description)}`)
    .join('\n')

  const prompt = template
    .replaceAll('{{CLASSE}}', CLASS_NAMES[grade])
    .replaceAll('{{GRADO_2}}', String(grade).padStart(2, '0'))
    .replaceAll('{{GRADO}}', String(grade))
    .replaceAll('{{ARGOMENTI}}', topicList)
    .replaceAll('{{ESEMPIO_TOPIC}}', topics[0].id)

  const leftover = prompt.match(/\{\{[A-Z_]+\}\}/)
  if (leftover) throw new Error(`Grado ${grade}: segnaposto non sostituito ${leftover[0]}`)

  const file = join(promptDir, `grado-${String(grade).padStart(2, '0')}.md`)
  writeFileSync(file, prompt, 'utf8')
  console.log(`${file}: ${topics.length} argomenti`)
}
