/**
 * Controlla un lotto del seme (Tappa 22) e stampa un riepilogo in Markdown. Non salva nulla.
 *
 * Uso, dalla cartella server/:
 *   node scripts/controlla-lotto.js ../seme-esercizi/in-arrivo/2026-12-20-grado05-chatgpt.json
 *
 * Esce con codice 1 se c'è almeno un errore. La verifica matematica resta a Claude:
 * il riepilogo va nel report in seme-esercizi/report/ insieme a quella.
 */
import { readFileSync, readdirSync } from 'node:fs'
import { basename, dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { checkBatch, normalizeText } from '../src/seed/checkBatch.js'
import { generateExercises } from '../src/exercises/generators/index.js'
import { setRandomSeed } from '../src/exercises/random.js'
import { TOPICS_BY_GRADE } from '../src/data/topics.js'

const approvedDir = join(dirname(fileURLToPath(import.meta.url)), '..', '..', 'seme-esercizi', 'approvati')

/** Domande dei lotti già approvati: domanda normalizzata → nome del file */
function loadApprovedQuestions(excludeFile) {
  const questions = new Map()
  for (const file of readdirSync(approvedDir).filter((name) => name.endsWith('.json') && name !== excludeFile)) {
    const batch = JSON.parse(readFileSync(join(approvedDir, file), 'utf8'))
    for (const exercise of batch.exercises ?? []) questions.set(normalizeText(exercise.question), file)
  }
  return questions
}

/** Domande dei generatori del grado: 100 per argomento e difficoltà, con seme fisso */
function loadGeneratorQuestions(grade) {
  const questions = new Set()
  setRandomSeed(2026)
  for (const topicId of TOPICS_BY_GRADE[grade] ?? []) {
    for (const difficulty of ['low', 'mid', 'high']) {
      for (const exercise of generateExercises(grade, topicId, difficulty, 100)) {
        questions.add(normalizeText(exercise.question))
      }
    }
  }
  return questions
}

const path = process.argv[2]
if (!path) {
  console.error('Uso: node scripts/controlla-lotto.js <percorso del lotto .json>')
  process.exit(2)
}

const fileName = basename(path)
const content = readFileSync(path, 'utf8')
const grade = Number(fileName.match(/grado(\d{2})/)?.[1]) || null
const { problems, summary } = checkBatch({
  fileName,
  content,
  approvedQuestions: loadApprovedQuestions(fileName),
  generatorQuestions: grade ? loadGeneratorQuestions(grade) : new Set(),
})

const errors = problems.filter((problem) => problem.level === 'errore')
const warnings = problems.filter((problem) => problem.level === 'avviso')

console.log(`## Controlli automatici: ${fileName}\n`)
if (summary) {
  console.log(`- Grado ${summary.grade}, origine: ${summary.source}`)
  console.log(`- Esercizi: ${summary.exercises} (validi per il formato: ${summary.valid})`)
  console.log(`- Difficoltà: ${JSON.stringify(summary.byDifficulty)}; tipo: ${JSON.stringify(summary.byType)}`)
  console.log(`- Argomenti coperti: ${Object.keys(summary.byTopic).length}; mancanti: ${summary.missingTopics.join(', ') || 'nessuno'}`)
}
console.log(`- Errori: ${errors.length}; avvisi: ${warnings.length}\n`)

const line = ({ n, message }) => `| ${n ?? 'lotto'} | ${message.replace(/\|/g, '\\|')} |`
if (errors.length) console.log(`### Errori\n\n| # | Problema |\n|---|---|\n${errors.map(line).join('\n')}\n`)
if (warnings.length) console.log(`### Avvisi (da guardare a mano)\n\n| # | Problema |\n|---|---|\n${warnings.map(line).join('\n')}\n`)

process.exit(errors.length ? 1 : 0)
