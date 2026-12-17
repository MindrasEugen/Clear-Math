# Tappa 21 — Storico individuale e selezione degli esercizi

Ultima modifica: 2026-12-17

## Obiettivo
Proporre a ogni studente esercizi che non ha ancora affrontato, variando famiglie e modelli, con ripetizioni solo intenzionali (ripasso). Vedi [ADR 0014](../ADR/0014-archivio-ibrido-degli-esercizi.md).

## Attività
- [ ] Tabella `AAA1_clearmath_ExerciseHistory`, separata dall'archivio: utente, esercizio (`instanceFingerprint`), prima e ultima visione, volte visto, tentativi, risposte giuste, ultimo esito. Cancellata a cascata con l'utente
- [ ] Distinzione tra esercizio **visto** e **svolto**
- [ ] Sostituisce `recordedExerciseIds` dentro i progressi (migrazione dei dati esistenti, se ci sono)
- [ ] Ospiti: stesso storico nel browser (`localStorage`), con gli stessi id stabili
- [ ] Selezione deterministica e ripetibile (seme da utente + scheda): famiglie e modelli a rotazione preferendo i meno visti; per ogni modello un'istanza mai vista, dall'archivio o generata (al massimo K tentativi); quota fissa di esercizi nuovi; se l'argomento è esaurito, ripasso dei più vecchi
- [ ] Se il database non risponde: solo generatori, come oggi

## Come verificare
- Test: due schede consecutive dello stesso utente sullo stesso argomento non hanno esercizi in comune finché l'argomento ne offre abbastanza.
- Test: argomento esaurito → ripropone i più vecchi, non va in ciclo.
- Test: lo storico di un utente non è leggibile da un altro (401/404); si cancella con l'account.
- Nel browser, da ospite: ricaricando la pagina gli esercizi visti restano esclusi.

## Esito
Da fare.

## Decisioni prese
- Storico minimo (decisione dell'utente, 2026-12-17): niente tempo di risoluzione per ora; i dati sono spesso di minori.
- Ripetizioni ammesse solo a scopo di ripasso.

## Problemi aperti
- La selezione adattiva (errori ricorrenti, ripetizione programmata) è rimandata: vedi [90-fuori-mvp.md](90-fuori-mvp.md).
