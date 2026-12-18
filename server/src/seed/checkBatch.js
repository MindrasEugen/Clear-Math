/**
 * Controlli automatici di un lotto di esercizi scritto da un'AI esterna (Tappa 22, ADR 0015, 0020, 0021).
 * Non salva nulla: restituisce un elenco di problemi. La verifica matematica di ogni esercizio
 * resta a Claude; questi controlli trovano gli errori di forma prima.
 *
 * Due livelli:
 * - "errore": l'esercizio non può entrare così com'è (il lotto non ha l'okay finché resta);
 * - "avviso": da guardare a mano, può essere un falso allarme.
 */
import { z } from 'zod'
import { isTopicOfGrade, TOPICS_BY_GRADE } from '../data/topics.js'
import { isAnswerCorrect } from '../exercises/answerValidator.js'

export const BATCH_SIZE = 20

const exerciseSchema = z.object({
  n: z.number().int().min(1),
  topicId: z.string().min(1),
  difficulty: z.enum(['low', 'mid', 'high']),
  type: z.enum(['aperta', 'multipla']),
  question: z.string().trim().min(10).max(1500),
  options: z.array(z.string().trim().min(1).max(200)).length(4).optional(),
  answer: z.string().trim().min(1).max(120),
  steps: z.array(z.string().trim().min(1).max(500)).min(2).max(6),
}).strict()

const batchSchema = z.object({
  grade: z.number().int().min(1).max(13),
  source: z.string().trim().min(2).max(100),
  exercises: z.array(z.unknown()).min(1).max(40),
}).strict()

const FILE_NAME = /^\d{4}-\d{2}-\d{2}-grado(\d{2})-[a-z0-9]+(?:-[a-z0-9]+)*\.json$/

// Tag ammessi nel testo (sottoinsieme della pulizia dell'HTML, ADR 0018)
const ALLOWED_TAGS = new Set(['sup', 'sub', 'b', 'br'])

// Parole che di solito perdono l'accento
const MISSING_ACCENT = /\b(perche|piu|puo|cioe|gia|citta|unita|quantita|capacita|probabilita|velocita|eta|meta|verita|liberta|attivita|percio|pero)\b/i

// Caratteri tipici di una codifica rovinata
const BROKEN_ENCODING = /\uFFFD|Ã.|Â|\\u00[0-9a-f]{2}/i

// Frasi rivolte all'assistente invece che allo studente
const INSTRUCTIONS = /\b(claude|chatgpt|assistente|ignora|istruzioni|system prompt|prompt)\b/i

/**
 * Testo per confrontare domande e opzioni: senza tag, accenti, maiuscole, punteggiatura
 * e spazi doppi. I simboli matematici restano: "6 × 2" e "6 − 2" sono diversi.
 * @param {string} text
 */
export function normalizeText(text) {
  return String(text ?? '')
    .replace(/<[^>]*>/g, ' ')
    .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[.,;:!?"'«»()[\]]+(?=\s|$)|(?<=\s|^)[.,;:!?"'«»()[\]]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
}

/**
 * Risposta nella forma interna dei generatori: la virgola tra due cifre è un decimale e
 * diventa un punto; "virgola e spazio" resta il separatore degli elenchi ("2, 5, 9").
 * Il validatore confronta con questa forma (le risposte dei generatori usano il punto).
 * @param {string} answer
 */
export function toInternalAnswer(answer) {
  return String(answer).trim().replace(/(\d),(\d)/g, '$1.$2')
}

/** Le risposte che uno studente scriverebbe davvero, da far accettare al validatore. */
function studentVariants(answer) {
  const variants = new Set([answer, answer.replace(/(\d),(\d)/g, '$1.$2')])
  // Senza unità di misura, se la risposta è "numero unità"
  const measure = answer.match(/^(-?\d+(?:[.,]\d+)?)\s*(mm|cm|dm|m|km|cm²|m²|cm³|m³|dm³|g|kg|hg|mg|l|dl|cl|ml|euro|€|%|°|°C)$/)
  if (measure) variants.add(measure[1])
  return [...variants]
}

// Frazioni di soli numeri ("3/6"), non attaccate a radici, decimali o altri numeri
const FRACTION = /(?<![\d.,√^])(\d+)\/(\d+)(?![\d.,])/g

function gcd(a, b) {
  return b === 0 ? a : gcd(b, a % b)
}

/** Frazioni non ridotte ai minimi termini dentro un testo, per esempio ["3/6"] */
export function unreducedFractions(text) {
  return [...String(text).matchAll(FRACTION)]
    .filter(([, num, den]) => Number(den) > 0 && gcd(Number(num), Number(den)) > 1)
    .map(([fraction]) => fraction)
}

/**
 * Valore di un'opzione, per trovare opzioni scritte diverse ma uguali ("1/2" e "2/4",
 * "0,5" e "1/2", "{1, 2, 2}" e "{1, 2}"). Restituisce null se l'opzione non è un numero,
 * una frazione o un insieme di numeri: in quel caso basta il confronto del testo.
 * @param {string} option
 */
export function optionValue(option) {
  const text = String(option).trim().replace(/−/g, '-')
  const set = text.match(/^\{(.*)\}$/)
  if (set) {
    const items = set[1].split(/,\s+|;\s*/).map((item) => item.trim()).filter(Boolean)
    const values = items.map((item) => optionValue(item))
    if (values.some((value) => value === null)) return null
    return `insieme:${[...new Set(values)].sort().join('|')}`
  }
  const number = text.match(/^(-?\d+(?:,\d+)?)(?:\/(\d+))?(?:\s*(\S+))?$/)
  if (!number) return null
  const [, numerator, denominator, unit = ''] = number
  if (unit.includes('/')) return null
  const value = Number(numerator.replace(',', '.')) / (denominator ? Number(denominator) : 1)
  if (!Number.isFinite(value)) return null
  return `${Number(value.toFixed(9))}${unit}`
}

/** Problemi di forma del testo (accenti, codifica, formattazione) */
function textProblems(text, field) {
  const problems = []
  if (BROKEN_ENCODING.test(text)) problems.push(['errore', `${field}: caratteri rovinati (codifica)`])
  const missing = text.match(MISSING_ACCENT)
  if (missing) problems.push(['avviso', `${field}: "${missing[0]}" senza accento?`])
  if (/\b[eE]'(?=\s)/.test(text)) problems.push(['avviso', `${field}: "e'" invece di "è"?`])
  // "__" non c'è: i trattini bassi sono gli spazi da completare ("7, 8, __")
  if (/\*\*|^#|\$|\\frac|\\\(|\\\[/m.test(text)) problems.push(['errore', `${field}: Markdown o LaTeX non ammessi`])
  // Esponenti e frecce come nel resto dell'app: x<sup>2</sup>, x → 1
  if (/[\p{L}\d)\]]\s*\^/u.test(text)) problems.push(['errore', `${field}: "^" per l'esponente, usare <sup>…</sup>`])
  if (/->/.test(text)) problems.push(['errore', `${field}: "->" invece della freccia "→"`])
  for (const [, name] of text.matchAll(/<\/?([a-zA-Z][a-zA-Z0-9]*)[^>]*>/g)) {
    if (!ALLOWED_TAGS.has(name.toLowerCase())) problems.push(['errore', `${field}: tag <${name}> non ammesso`])
  }
  if (INSTRUCTIONS.test(text)) problems.push(['avviso', `${field}: frase rivolta all'assistente? Da leggere`])
  return problems
}

/** Problemi di un singolo esercizio già valido per lo schema */
function exerciseProblems(exercise, grade) {
  const problems = []
  const { question, answer, options, type } = exercise

  if (!isTopicOfGrade(grade, exercise.topicId)) {
    problems.push(['errore', `topicId "${exercise.topicId}" non esiste nel Grado ${grade}`])
  }

  // Tipo e opzioni
  if (type === 'multipla') {
    if (!options) {
      problems.push(['errore', 'scelta multipla senza opzioni'])
    } else {
      const normalized = options.map(normalizeText)
      if (new Set(normalized).size !== options.length) {
        problems.push(['errore', 'opzioni ripetute'])
      } else {
        // Scritte diverse ma con lo stesso valore: due opzioni giuste o un distrattore doppio
        const byValue = new Map()
        options.forEach((option) => {
          const value = optionValue(option)
          if (value === null) return
          if (byValue.has(value)) problems.push(['errore', `opzioni con lo stesso valore: "${byValue.get(value)}" e "${option}"`])
          else byValue.set(value, option)
        })
      }
      const unreducedOptions = options.filter((option) => option !== answer).flatMap(unreducedFractions)
      if (unreducedOptions.length) problems.push(['avviso', `opzioni con frazioni non ridotte: ${unreducedOptions.join(', ')}`])
      if (!options.includes(answer)) {
        const similar = normalized.includes(normalizeText(answer))
        problems.push(['errore', similar
          ? 'la risposta non è identica carattere per carattere a un\'opzione'
          : 'la risposta non è tra le opzioni'])
      }
      if (options.some((option) => /nessuna delle|tutte le precedenti/i.test(option))) {
        problems.push(['avviso', 'opzione "nessuna/tutte le precedenti"'])
      }
    }
  } else if (options) {
    problems.push(['errore', 'domanda aperta con opzioni'])
  }

  // Forma della risposta
  const unreduced = unreducedFractions(answer)
  if (unreduced.length) {
    // Negli esercizi sulle frazioni equivalenti la risposta è non ridotta per forza ("3/5 = ?/15")
    const level = /equivalent/i.test(question) ? 'avviso' : 'errore'
    problems.push([level, `risposta con frazioni non ridotte ai minimi termini: ${unreduced.join(', ')}`])
  }
  if (/\d\.\d/.test(answer)) problems.push(['errore', `risposta "${answer}" con il punto: decimali con la virgola, nessun separatore delle migliaia`])
  if (/\b(oppure|o anche|o)\b/.test(answer)) {
    problems.push(['avviso', `risposta "${answer}" con più forme?`])
  }
  if (answer.split(/\s+/).filter((word) => /\p{L}{2,}/u.test(word)).length > 6) problems.push(['avviso', `risposta lunga, sembra una frase: "${answer}"`])
  if (/\d,\d/.test(answer) && /,\s/.test(answer)) problems.push(['avviso', `risposta "${answer}" con decimali ed elenco insieme: controllare`])

  // Il validatore accetta le risposte che lo studente scriverebbe?
  const internal = { answer: { value: toInternalAnswer(answer) } }
  for (const variant of studentVariants(answer)) {
    if (!isAnswerCorrect(variant, internal)) {
      problems.push(['errore', `il validatore non accetta "${variant}" per la risposta "${answer}"`])
    }
  }

  // Risposta scritta nella domanda
  const normalizedAnswer = normalizeText(answer)
  if (normalizedAnswer && !/^(vero|falso)$/.test(normalizedAnswer)
    && ` ${normalizeText(question)} `.includes(` ${normalizedAnswer} `)) {
    problems.push(['avviso', `la risposta "${answer}" compare nella domanda: la rivela?`])
  }

  // Testo
  if (!/^[\p{Lu}\d"«(<]/u.test(question.trim())) problems.push(['avviso', 'la domanda non inizia con la maiuscola'])
  problems.push(...textProblems(question, 'domanda'))
  options?.forEach((option, index) => problems.push(...textProblems(option, `opzione ${index + 1}`)))
  problems.push(...textProblems(answer, 'risposta'))
  exercise.steps.forEach((step, index) => problems.push(...textProblems(step, `passaggio ${index + 1}`)))

  return problems
}

/**
 * Controlla un lotto.
 * @param {{ fileName: string, content: string, approvedQuestions?: Map<string, string>,
 *   generatorQuestions?: Set<string> }} input
 *   approvedQuestions: domanda normalizzata → file del lotto approvato che la contiene;
 *   generatorQuestions: domande normalizzate prodotte dai generatori dello stesso grado
 * @returns {{ problems: Array<{ n: number|null, level: string, message: string }>,
 *   batch: object|null, summary: object|null }}
 */
export function checkBatch({ fileName, content, approvedQuestions = new Map(), generatorQuestions = new Set() }) {
  const problems = []
  const add = (n, level, message) => problems.push({ n, level, message })

  const nameMatch = fileName.match(FILE_NAME)
  if (!nameMatch) add(null, 'errore', `nome del file "${fileName}" non nel formato AAAA-MM-GG-gradoNN-<ai>.json`)

  let text = content
  if (text.charCodeAt(0) === 0xfeff) {
    add(null, 'avviso', 'il file inizia con un BOM (tolto per il controllo)')
    text = text.slice(1)
  }

  let data
  try {
    data = JSON.parse(text)
  } catch (error) {
    add(null, 'errore', `JSON non valido: ${error.message}`)
    return { problems, batch: null, summary: null }
  }

  const batch = batchSchema.safeParse(data)
  if (!batch.success) {
    add(null, 'errore', `struttura del lotto non valida: ${z.prettifyError(batch.error)}`)
    return { problems, batch: null, summary: null }
  }
  const { grade, exercises: rawExercises } = batch.data
  if (nameMatch && Number(nameMatch[1]) !== grade) add(null, 'errore', `il nome del file dice Grado ${Number(nameMatch[1])}, il lotto dice ${grade}`)
  if (rawExercises.length !== BATCH_SIZE) add(null, 'avviso', `${rawExercises.length} esercizi invece di ${BATCH_SIZE}`)
  problems.push(...textProblems(batch.data.source, 'source').map(([level, message]) => ({ n: null, level, message })))

  const valid = []
  rawExercises.forEach((raw, index) => {
    const parsed = exerciseSchema.safeParse(raw)
    const n = raw && typeof raw === 'object' && Number.isInteger(raw.n) ? raw.n : index + 1
    if (!parsed.success) {
      add(n, 'errore', `formato non valido: ${z.prettifyError(parsed.error).replace(/\n/g, ' ')}`)
      return
    }
    if (parsed.data.n !== index + 1) add(n, 'errore', `numero ${parsed.data.n} fuori ordine (atteso ${index + 1})`)
    for (const [level, message] of exerciseProblems(parsed.data, grade)) add(parsed.data.n, level, message)
    valid.push(parsed.data)
  })

  // Doppioni: nel lotto, con i lotti approvati, con i generatori
  const seen = new Map()
  for (const exercise of valid) {
    const key = normalizeText(exercise.question)
    if (seen.has(key)) add(exercise.n, 'errore', `stessa domanda dell'esercizio ${seen.get(key)}`)
    else seen.set(key, exercise.n)
    if (approvedQuestions.has(key)) add(exercise.n, 'errore', `domanda già presente nel lotto approvato ${approvedQuestions.get(key)}`)
    if (generatorQuestions.has(key)) add(exercise.n, 'avviso', 'domanda identica a una dei generatori')
  }

  // Riepilogo
  const count = (field) => valid.reduce((totals, exercise) => {
    totals[exercise[field]] = (totals[exercise[field]] ?? 0) + 1
    return totals
  }, {})
  const byTopic = count('topicId')
  const summary = {
    grade,
    source: batch.data.source,
    exercises: rawExercises.length,
    valid: valid.length,
    byDifficulty: count('difficulty'),
    byType: count('type'),
    byTopic,
    missingTopics: (TOPICS_BY_GRADE[grade] ?? []).filter((topicId) => !byTopic[topicId]),
  }
  return { problems, batch: { ...batch.data, exercises: valid }, summary }
}
