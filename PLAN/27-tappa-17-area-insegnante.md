# Tappa 17 — Area insegnante: schede con soluzioni e passaggi

Ultima modifica: 2026-12-17

## Obiettivo
L'insegnante genera schede con la soluzione e i passaggi per arrivarci, a schermo e nel PDF. Lo studente non le vede mai. I passaggi li scrivono i generatori ([ADR 0010](../ADR/0010-passaggi-scritti-dai-generatori.md)).

## Attività
- [ ] Formato comune dei passaggi in ogni esercizio: `steps: ['...', '...']`, testi in italiano con gli accenti
- [ ] Rotta `POST /api/teacher/worksheets` solo per il ruolo insegnante (403 per gli altri): scheda con risposta e passaggi
- [ ] Vista della scheda per l'insegnante: soluzione e passaggi sotto ogni esercizio, mostrabili o nascosti
- [ ] Due PDF: "per la classe" (senza soluzioni) e "con soluzioni" (risposte e passaggi)
- [ ] Passaggi nei generatori: prima un grado pilota (Grado 5, il più recente), poi gli altri grado per grado insieme alla ripresa della [Tappa 04](13-tappa-04-varieta-gradi-5-13.md)
- [ ] Gli esercizi senza passaggi mostrano solo la soluzione, con la scritta "passaggi in arrivo"
- [ ] Se l'archivio ([Tappa 18](28-tappa-18-archivio-esercizi.md)) è già pronto: l'insegnante sceglie gli esercizi della scheda dall'archivio, filtrando per famiglia e modello
- [ ] Prima di aprire l'app a utenti reali: approvazione degli insegnanti o codice di invito, prima di rendere disponibili le soluzioni ([audit](../audit/2026-12-17-rilettura-tecnica-esterna-audit.md), punto 9)

## Come verificare
- Da insegnante: scheda e PDF con soluzioni e passaggi; da studente la stessa rotta risponde 403.
- Script: per il grado pilota, ogni esercizio generato ha almeno 2 passaggi, e l'ultimo contiene la risposta.
- `pnpm test` e `pnpm lint` verdi.

## Esito
Da fare.

## Decisioni prese
- Passaggi scritti dai generatori, non dall'AI: sempre giusti e senza costi (scelta dell'utente, 2026-12-17).
- I passaggi dei generatori si delegano a Codex grado per grado, come le varianti.

## Problemi aperti
- Circa 240 generatori: è il lavoro più lungo del piano, distribuito su più tappe.
