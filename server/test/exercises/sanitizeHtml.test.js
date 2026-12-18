import { describe, it, expect } from 'vitest'
import { sanitizeHtml } from '../../src/exercises/sanitizeHtml.js'

const SVG = 'data:image/svg+xml;base64,PHN2Zz48L3N2Zz4='

describe('sanitizeHtml', () => {
  it('lascia i tag di formattazione ammessi, ricostruiti senza attributi', () => {
    expect(sanitizeHtml('Quanto fa <b>3</b> + 4?<br />')).toBe('Quanto fa <b>3</b> + 4?<br />')
    expect(sanitizeHtml('<b class="x" onclick="alert(1)">a</b>')).toBe('<b>a</b>')
    expect(sanitizeHtml('x<sup>2</sup> e H<sub>2</sub>O<br>')).toBe('x<sup>2</sup> e H<sub>2</sub>O<br />')
    expect(sanitizeHtml('<pre>a\n b</pre>')).toBe('<pre>a\n b</pre>')
  })

  it('i tag non ammessi diventano testo visibile, senza effetto', () => {
    expect(sanitizeHtml('<script>alert(1)</script>')).toBe('&lt;script&gt;alert(1)&lt;/script&gt;')
    expect(sanitizeHtml('<a href="javascript:alert(1)">clic</a>'))
      .toBe('&lt;a href="javascript:alert(1)"&gt;clic&lt;/a&gt;')
    expect(sanitizeHtml('<iframe src="https://esempio.it"></iframe>')).not.toMatch(/<iframe/)
    expect(sanitizeHtml('<svg onload="alert(1)">')).toBe('&lt;svg onload="alert(1)"&gt;')
  })

  it('i simboli < e > nel testo restano testo', () => {
    expect(sanitizeHtml('È vero che 3 < 5 e 7 > 2?')).toBe('È vero che 3 &lt; 5 e 7 &gt; 2?')
    expect(sanitizeHtml('x <img src=x onerror=alert(1)')).toBe('x &lt;img src=x onerror=alert(1)')
  })

  it('immagini: solo SVG o PNG incorporati, con stile fisso e alt pulito', () => {
    expect(sanitizeHtml(`<img src="${SVG}" alt="palle" style="width: 9999px" onerror="alert(1)" />`))
      .toBe(`<img src="${SVG}" alt="palle" style="max-width: 200px; max-height: 100px;" />`)
    expect(sanitizeHtml(`<img src="${SVG}" alt='"><script>'>`))
      .toBe(`<img src="${SVG}" alt="&quot;&gt;&lt;script&gt;" style="max-width: 200px; max-height: 100px;" />`)
    expect(sanitizeHtml('<img src="https://esempio.it/x.png">')).toBe('')
    expect(sanitizeHtml('<img src="data:text/html;base64,PHNjcmlwdD4=">')).toBe('')
  })

  it('i caratteri accentati e le entità restano come sono', () => {
    expect(sanitizeHtml('perché più &amp; ±5 ≠ 3')).toBe('perché più &amp; ±5 ≠ 3')
  })

  it('valori vuoti', () => {
    expect(sanitizeHtml(undefined)).toBe('')
    expect(sanitizeHtml('')).toBe('')
  })
})
