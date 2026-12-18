import { app } from './app.js'
import { config } from './config.js'
import { resetRandomSeed } from './exercises/random.js'

// I generatori usano un generatore casuale con seme: senza questo, a ogni avvio
// del server uscirebbero gli stessi esercizi nello stesso ordine.
resetRandomSeed()

app.listen(config.port, () => {
  console.log(`Server Clear-Math su ${config.baseUrl}`)
})
