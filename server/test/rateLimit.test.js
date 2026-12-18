import { describe, it, expect } from 'vitest'
import { createRateLimit } from '../src/middleware/rateLimit.js'

/** Richiesta e risposta finte, sufficienti per il middleware */
function call(limit, ip = '1.2.3.4') {
  const res = {
    statusCode: 200,
    headers: {},
    set(name, value) { this.headers[name] = value; return this },
    status(code) { this.statusCode = code; return this },
    json(body) { this.body = body; return this },
  }
  let passed = false
  limit({ ip }, res, () => { passed = true })
  return { passed, res }
}

describe('createRateLimit', () => {
  it('lascia passare fino al massimo, poi 429 con Retry-After', () => {
    let time = 0
    const limit = createRateLimit({ windowMs: 60000, max: 3, now: () => time })
    expect(call(limit).passed).toBe(true)
    expect(call(limit).passed).toBe(true)
    expect(call(limit).passed).toBe(true)
    const blocked = call(limit)
    expect(blocked.passed).toBe(false)
    expect(blocked.res.statusCode).toBe(429)
    expect(blocked.res.headers['Retry-After']).toBe('60')
  })

  it('ogni indirizzo ha il suo conteggio', () => {
    const limit = createRateLimit({ windowMs: 60000, max: 1, now: () => 0 })
    expect(call(limit, 'a').passed).toBe(true)
    expect(call(limit, 'b').passed).toBe(true)
    expect(call(limit, 'a').passed).toBe(false)
  })

  it('finita la finestra, il conteggio riparte', () => {
    let time = 0
    const limit = createRateLimit({ windowMs: 60000, max: 1, now: () => time })
    expect(call(limit).passed).toBe(true)
    expect(call(limit).passed).toBe(false)
    time = 60000
    expect(call(limit).passed).toBe(true)
  })
})
