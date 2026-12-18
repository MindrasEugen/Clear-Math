/**
 * Pulizia dell'HTML delle domande prima che arrivi al browser (audit 2026-12-17, punto 8).
 *
 * Il frontend mostra le domande con dangerouslySetInnerHTML: se un giorno una domanda
 * contenesse HTML scritto da altri (per esempio gli esercizi esterni della Tappa 22),
 * potrebbe eseguire codice nella pagina dello studente.
 *
 * Il metodo è "tutto è testo, tranne pochi tag che RICOSTRUIAMO noi":
 * - il testo viene sempre "disinnescato" (< e > diventano &lt; e &gt;);
 * - i tag ammessi non vengono copiati: ne scriviamo una versione nuova, senza attributi
 *   (tranne le immagini, vedi sotto). Così un attributo pericoloso (onclick, href="javascript:...")
 *   non può mai passare;
 * - un tag non ammesso viene mostrato come testo, non eseguito.
 *
 * La stessa logica è nel frontend (src/utils/sanitizeHtml.js), che la applica di nuovo alla
 * visualizzazione: se ne cambi una, cambia anche l'altra.
 */

// Tag di formattazione ammessi, sempre senza attributi
const SIMPLE_TAGS = new Set(['b', 'strong', 'i', 'em', 'br', 'pre', 'sup', 'sub'])

// Immagini: solo SVG o PNG incorporati nel testo (data URI in base64), mai indirizzi esterni.
// Un SVG dentro <img> non può eseguire script.
const IMAGE_SRC = /^data:image\/(?:svg\+xml|png);base64,[A-Za-z0-9+/]+={0,2}$/
const IMAGE_STYLE = 'max-width: 200px; max-height: 100px;'

// Un tag: <nome ...attributi... > oppure </nome> oppure <nome />
const TAG = /<(\/?)([a-zA-Z][a-zA-Z0-9]*)((?:\s+[a-zA-Z_:][-a-zA-Z0-9_:.]*(?:\s*=\s*(?:"[^"]*"|'[^']*'|[^\s"'=<>`]+))?)*)\s*(\/?)>/g
const ATTRIBUTE = /([a-zA-Z_:][-a-zA-Z0-9_:.]*)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'=<>`]+)))?/g

/** Testo normale: < e > non possono più aprire un tag. */
function escapeText(text) {
  return text.replace(/</g, '&lt;').replace(/>/g, '&gt;')
}

/** Valore di un attributo, tra virgolette doppie. */
function escapeAttribute(value) {
  return value
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
}

function readAttributes(text) {
  const attributes = {}
  for (const match of text.matchAll(ATTRIBUTE)) {
    attributes[match[1].toLowerCase()] = match[2] ?? match[3] ?? match[4] ?? ''
  }
  return attributes
}

/** Scrive da zero un tag ammesso; '' se il tag è ammesso ma non valido (es. immagine esterna). */
function rebuildTag(isClosing, name, attributeText) {
  if (SIMPLE_TAGS.has(name)) {
    if (name === 'br') return isClosing ? '' : '<br />'
    return isClosing ? `</${name}>` : `<${name}>`
  }
  if (name === 'img' && !isClosing) {
    const { src = '', alt = '' } = readAttributes(attributeText)
    if (!IMAGE_SRC.test(src)) return ''
    return `<img src="${src}" alt="${escapeAttribute(alt)}" style="${IMAGE_STYLE}" />`
  }
  return null
}

/**
 * @param {string} html HTML di una domanda
 * @returns {string} HTML con solo i tag ammessi, ricostruiti
 */
export function sanitizeHtml(html) {
  const text = String(html ?? '')
  let result = ''
  let last = 0
  for (const match of text.matchAll(TAG)) {
    result += escapeText(text.slice(last, match.index))
    const [whole, slash, rawName, attributeText] = match
    const rebuilt = rebuildTag(slash === '/', rawName.toLowerCase(), attributeText)
    // Tag non ammesso: resta visibile come testo, senza effetto
    result += rebuilt === null ? escapeText(whole) : rebuilt
    last = match.index + whole.length
  }
  return result + escapeText(text.slice(last))
}
