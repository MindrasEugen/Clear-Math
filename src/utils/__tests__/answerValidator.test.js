/**
 * Test per src/utils/answerValidator.js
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
        // 15.0 e 15 sono lo stesso numero (regola degli zeri finali)
        expect(isAnswerCorrect('15.0', exercise)).toBe(true);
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

    describe('Regola 1 - circa', () => {
      it.each([
        ['circa 43%', '43%', true],
        ['circa 43%', 'circa 43%', true],
        ['circa 43%', '43', true],
        ['circa 43%', '44%', false],
        ['valore circa 3', 'valore 3', true],
        ['circa 3', '4', false],
      ])('%s confrontato con %s', (expected, actual, correct) => {
        expect(isAnswerCorrect(actual, { answer: { value: expected } })).toBe(correct);
      });
    });

    describe('Regola 2 - unità uniformate', () => {
      it.each([
        ['16 cm2', '16 cm²', true],
        ['16 cm²', '16 cm2', true],
        ['16 cm2', '16 cm', false],
        ['12 litri', '12 l', true],
        ['1000 l', '1000 litri', true],
        ['5 euro', '5€', true],
        ['5 euro', '€ 5', true],
        ['5 euro', '5 €', true],
        ['5 euro', '5 l', false],
        ['F1(-7, 0), F2(7, 0)', 'F1(-7,0), F2(7,0)', true],
        ['x^2', 'x2', false],
        ['1 km3', '1 km³', true],
      ])('%s confrontato con %s', (expected, actual, correct) => {
        expect(isAnswerCorrect(actual, { answer: { value: expected } })).toBe(correct);
      });
    });

    describe('Regola 3 - virgola decimale ed elenchi', () => {
      it.each([
        ['11.5', '11,5', true],
        ['11.5', '11.6', false],
        ['11.5', '11, 5', false],
        ['1, 2, 3', '1,2,3', true],
        ['2.5, 3.5', '2,5, 3,5', true],
        ['2.5, 3.5', '2,5, 3,6', false],
      ])('%s confrontato con %s', (expected, actual, correct) => {
        expect(isAnswerCorrect(actual, { answer: { value: expected } })).toBe(correct);
      });
    });

    describe('Regola 4 - zeri decimali finali', () => {
      it.each([
        ['9.2 euro', '9,20 euro', true],
        ['9.2 euro', '9,20 €', true],
        ['3.10', '3.1', true],
        ['15.0', '15', true],
        ['100', '10', false],
        ['123', '0123', false],
      ])('%s confrontato con %s', (expected, actual, correct) => {
        expect(isAnswerCorrect(actual, { answer: { value: expected } })).toBe(correct);
      });
    });

    describe('Regola 5 - spazi intorno ai simboli', () => {
      it.each([
        ['x = 2', 'x=2', true],
        ['x = -2', 'x=-2', true],
        ['x=-2', 'x = -2', true],
        ['x = -2', 'x = 2', false],
        ['-6 < x < 4', '-6<x<4', true],
        ['-6<x<4', '-6 < x < 4', true],
        ['64x² - 36', '64x²-36', true],
        ['64x²-36', '64x² - 36', true],
        ['-5', '-5', true],
        ['-5', '5', false],
      ])('%s confrontato con %s', (expected, actual, correct) => {
        expect(isAnswerCorrect(actual, { answer: { value: expected } })).toBe(correct);
      });
    });

    describe('Regola 6 - moltiplicazione', () => {
      it.each([
        ['2 x 3 x 3', '2×3×3', true],
        ['2 x 3 x 3', '2*3*3', true],
        ['2 x 3', '2x3', true],
        ['2 x 3 x 3', '2x3x3', true],
        ['16x^4', '16x^4', true],
        ['3x(7x + 3)', '3x(7x+3)', true],
        ['2 x 3', '23', false],
        ['2 x 3 x 3', '2 x 3', false],
        ['2 x 3', '2×4', false],
      ])('%s confrontato con %s', (expected, actual, correct) => {
        expect(isAnswerCorrect(actual, { answer: { value: expected } })).toBe(correct);
      });
    });

    describe('Regola 7 - unità facoltativa', () => {
      it.each([
        ['9.2 euro', '9,2', true],
        ['9.2 euro', '9,3', false],
        ['9 cm', '9', true],
        ['9 cm', '9cm', true],
        ['9 cm', '9 m', false],
        ['9 cm', '90', false],
        ['16 cm2', '16', true],
        ['251.2 cm³', '251,2', true],
        ['1 km³', '1', true],
        ['46°', '46', true],
        ['-3°C', '-3', true],
        ['-3°C', '3', false],
        ['1 m (con 489 mm rimanenti)', '1', false],
        ['62°4\'', '62', false],
        ['2/5 e 40%', '2/5 e 40%', true],
        ['2/5 e 40%', '2/5', false],
        ['x = 2', '2', false],
      ])('%s confrontato con %s', (expected, actual, correct) => {
        expect(isAnswerCorrect(actual, { answer: { value: expected } })).toBe(correct);
      });
    });

    describe('Ordine delle soluzioni', () => {
      const exercise = { answer: { value: 'x = ±1, x = ±5' } };

      it('accetta le soluzioni in ordine diverso anche senza spazi', () => {
        expect(isAnswerCorrect('x = ±5, x = ±1', exercise)).toBe(true);
        expect(isAnswerCorrect('x=±5,x=±1', exercise)).toBe(true);
      });

      it('rifiuta soluzioni mancanti o ripetute', () => {
        expect(isAnswerCorrect('x = ±1', exercise)).toBe(false);
        expect(isAnswerCorrect('x = ±1, x = ±5, x = ±5', exercise)).toBe(false);
      });

      it('mantiene ordinati gli elenchi che non sono soluzioni', () => {
        expect(isAnswerCorrect('10, 9, 8', { answer: { value: '8, 9, 10' } })).toBe(false);
        expect(isAnswerCorrect('x1*x2=6, x1+x2=5', { answer: { value: 'x1+x2=5, x1*x2=6' } })).toBe(false);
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
