/**
 * Test per src/utils/answerValidator.js
 * Test basati sull'interfaccia esatta del codice - NON modificare il sorgente
 */

import { describe, it, expect } from 'vitest';
import { isAnswerCorrect } from '../answerValidator.js';

describe('answerValidator.js', () => {
  describe('isAnswerCorrect(userAnswer, exercise)', () => {
    describe('Casi base', () => {
      it('deve restituire false per risposta vuota', () => {
        const exercise = { answer: { value: '5' } };
        expect(isAnswerCorrect('', exercise)).toBe(false);
      });

      it('deve restituire false per risposta con solo spazi', () => {
        const exercise = { answer: { value: '5' } };
        expect(isAnswerCorrect('   ', exercise)).toBe(false);
      });

      it('deve restituire false per exercise null', () => {
        expect(isAnswerCorrect('5', null)).toBe(false);
      });

      it('deve restituire false per exercise senza answer', () => {
        expect(isAnswerCorrect('5', {})).toBe(false);
      });

      it('deve restituire false per exercise.answer null', () => {
        expect(isAnswerCorrect('5', { answer: null })).toBe(false);
      });

      it('deve restituire false per exercise.answer.value null', () => {
        expect(isAnswerCorrect('5', { answer: { value: null } })).toBe(false);
      });

      it('deve restituire false per exercise.answer.value undefined', () => {
        expect(isAnswerCorrect('5', { answer: { value: undefined } })).toBe(false);
      });
    });

    describe('Normalizzazione - case insensitive', () => {
      it('deve essere case-insensitive (maiuscole/minuscole)', () => {
        const exercise = { answer: { value: 'Risposta Corretta' } };
        expect(isAnswerCorrect('risposta corretta', exercise)).toBe(true);
        expect(isAnswerCorrect('RISPOSTA CORRETTA', exercise)).toBe(true);
        expect(isAnswerCorrect('RiSpOsTa CoRrEtTa', exercise)).toBe(true);
      });
    });

    describe('Normalizzazione - spazi', () => {
      it('deve normalizzare spazi multipli in singolo spazio', () => {
        const exercise = { answer: { value: 'uno due tre' } };
        expect(isAnswerCorrect('uno  due   tre', exercise)).toBe(true);
      });

      it('deve normalizzare spazi iniziali e finali (trim)', () => {
        const exercise = { answer: { value: 'risposta' } };
        expect(isAnswerCorrect('  risposta  ', exercise)).toBe(true);
      });

      it('deve normalizzare combinazione di spazi multipli, trim e case', () => {
        const exercise = { answer: { value: 'Testo Normale' } };
        expect(isAnswerCorrect('  TESTO   NORMALE  ', exercise)).toBe(true);
      });
    });

    describe('Normalizzazione - virgole', () => {
      it('deve normalizzare "virgola + spazio" in "virgola, spazio"', () => {
        // Il codice fa: replace(/,\s*/g, ', ')
        // Quindi "a,b" -> "a, b" e "a,   b" -> "a, b"
        const exercise = { answer: { value: '1, 2, 3' } };
        expect(isAnswerCorrect('1,2,3', exercise)).toBe(true);
        expect(isAnswerCorrect('1,  2,   3', exercise)).toBe(true);
      });

      it('deve gestire Virgola senza spazio nell atteso', () => {
        const exercise = { answer: { value: '1,2,3' } };
        // La normalizzazione trasforma "1,2,3" in "1, 2, 3"
        // Quindi userAnswer deve normalizzare allo stesso modo
        expect(isAnswerCorrect('1, 2, 3', exercise)).toBe(true);
        expect(isAnswerCorrect('1,2,3', exercise)).toBe(true);
      });
    });

    describe('Confronti esatti', () => {
      it('deve restituire true per risposta esattamente uguale (dopo normalizzazione)', () => {
        const exercise = { answer: { value: '42' } };
        expect(isAnswerCorrect('42', exercise)).toBe(true);
      });

      it('deve restituire false per risposta diversa', () => {
        const exercise = { answer: { value: '42' } };
        expect(isAnswerCorrect('43', exercise)).toBe(false);
      });

      it('deve gestire numeri come stringhe', () => {
        const exercise = { answer: { value: '123' } };
        expect(isAnswerCorrect('123', exercise)).toBe(true);
        expect(isAnswerCorrect('0123', exercise)).toBe(false); // Diverso dopo normalizzazione
      });
    });

    describe('Tipi di valore', () => {
      it('deve gestire exercise.answer.value come numero (convertito a stringa)', () => {
        const exercise = { answer: { value: 42 } };
        // Il codice fa: String(value ?? '') su exercise.answer.value
        expect(isAnswerCorrect('42', exercise)).toBe(true);
      });

      it('deve gestire userAnswer numerico (convertito a stringa)', () => {
        // Bug storico: il codice faceva userAnswer.trim() senza convertire a stringa
        // prima, quindi un numero lanciava TypeError. Corretto con String(userAnswer).trim(),
        // coerente con la normalizzazione gia usata per exercise.answer.value.
        const exercise = { answer: { value: '42' } };
        expect(isAnswerCorrect(42, exercise)).toBe(true);
      });

      it('deve gestire null in userAnswer', () => {
        const exercise = { answer: { value: 'test' } };
        expect(isAnswerCorrect(null, exercise)).toBe(false);
      });

      it('deve gestire undefined in userAnswer', () => {
        const exercise = { answer: { value: 'test' } };
        expect(isAnswerCorrect(undefined, exercise)).toBe(false);
      });
    });

    describe('Casi reali da generatori', () => {
      it('deve validare risposte numeriche semplici', () => {
        const exercise = { answer: { value: '15' } };
        expect(isAnswerCorrect('15', exercise)).toBe(true);
        expect(isAnswerCorrect(' 15 ', exercise)).toBe(true);
        expect(isAnswerCorrect('15.0', exercise)).toBe(false); // Diverso
      });

      it('deve validare risposte stringhe con spazi', () => {
        const exercise = { answer: { value: 'La risposta e 42' } };
        expect(isAnswerCorrect('la risposta e 42', exercise)).toBe(true);
        expect(isAnswerCorrect('LA RISPOSTA E 42', exercise)).toBe(true);
      });

      it('deve validare simboli matematici', () => {
        const exercise = { answer: { value: '>' } };
        expect(isAnswerCorrect('>', exercise)).toBe(true);
        expect(isAnswerCorrect(' > ', exercise)).toBe(true);
      });

      it('deve validare elenchi separati da virgola', () => {
        const exercise = { answer: { value: '1, 2, 3' } };
        expect(isAnswerCorrect('1,2,3', exercise)).toBe(true);
        expect(isAnswerCorrect('1, 2, 3', exercise)).toBe(true);
        expect(isAnswerCorrect('3,2,1', exercise)).toBe(false); // Ordine diverso
      });
    });

    describe('Normalizzazione - accenti e apostrofi', () => {
      it('accetta la risposta con o senza accenti, in tutte e due le direzioni', () => {
        expect(isAnswerCorrect('4 decine e 3 unità', { answer: { value: '4 decine e 3 unita' } })).toBe(true);
        expect(isAnswerCorrect('4 decine e 3 unita', { answer: { value: '4 decine e 3 unità' } })).toBe(true);
        expect(isAnswerCorrect('PERCHÉ', { answer: { value: 'perche' } })).toBe(true);
      });

      it('uniforma l\'apostrofo tipografico', () => {
        expect(isAnswerCorrect('c’è', { answer: { value: "c'è" } })).toBe(true);
      });

      it('non confonde i simboli matematici che si scompongono in NFD', () => {
        expect(isAnswerCorrect('=', { answer: { value: '≠' } })).toBe(false);
        expect(isAnswerCorrect('≠', { answer: { value: '≠' } })).toBe(true);
        expect(isAnswerCorrect('∈', { answer: { value: '∉' } })).toBe(false);
        expect(isAnswerCorrect('<', { answer: { value: '≮' } })).toBe(false);
      });

      it('lascia invariati gli altri simboli', () => {
        expect(isAnswerCorrect('√16 = 4', { answer: { value: '√16 = 4' } })).toBe(true);
        expect(isAnswerCorrect('π', { answer: { value: 'π' } })).toBe(true);
      });
    });
  });
});
