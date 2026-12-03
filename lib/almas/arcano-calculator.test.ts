import test from 'node:test';
import assert from 'node:assert/strict';
import {ARCANOS_2027} from './arcanos-data';
import {calculateArcano2027, validateBirthDayMonth} from './arcano-calculator';

test('guide contains all 22 Major Arcana in Rider-Waite-Smith order', () => {
  assert.equal(ARCANOS_2027.length, 22);
  assert.equal(ARCANOS_2027[0].guideNumber, 0);
  assert.equal(ARCANOS_2027[0].name, 'El Loco');
  assert.equal(ARCANOS_2027[8].roman, 'VIII');
  assert.equal(ARCANOS_2027[8].name, 'La Fuerza');
  assert.equal(ARCANOS_2027[11].roman, 'XI');
  assert.equal(ARCANOS_2027[11].name, 'La Justicia');
  assert.equal(ARCANOS_2027[19].roman, 'XIX');
  assert.equal(ARCANOS_2027[19].name, 'El Sol');
});

test('11 de junio calculates to 19 -> El Sol', () => {
  const res = calculateArcano2027(11, 6);
  assert.equal(res.ok, true);
  if (res.ok) {
    assert.deepEqual(res.allDigits, [1, 1, 6, 2, 0, 2, 7]);
    assert.equal(res.initialSum, 19);
    assert.equal(res.reductionSteps.length, 0);
    assert.equal(res.calculatedNumber, 19);
    assert.equal(res.guideNumber, 19);
    assert.equal(res.arcano.name, 'El Sol');
  }
});

test('6 de mayo calculates to 22 -> maps to 0 · El Loco', () => {
  const res = calculateArcano2027(6, 5);
  assert.equal(res.ok, true);
  if (res.ok) {
    assert.deepEqual(res.allDigits, [6, 5, 2, 0, 2, 7]);
    assert.equal(res.initialSum, 22);
    assert.equal(res.reductionSteps.length, 0);
    assert.equal(res.calculatedNumber, 22);
    assert.equal(res.guideNumber, 0);
    assert.equal(res.arcano.name, 'El Loco');
  }
});

test('initial sum 28 (e.g. 28 de julio) reduces 2 + 8 = 10 -> La Rueda de la Fortuna', () => {
  const res = calculateArcano2027(28, 7);
  assert.equal(res.ok, true);
  if (res.ok) {
    assert.equal(res.initialSum, 28);
    assert.equal(res.reductionSteps.length, 1);
    assert.equal(res.reductionSteps[0].from, 28);
    assert.equal(res.reductionSteps[0].to, 10);
    assert.equal(res.calculatedNumber, 10);
    assert.equal(res.guideNumber, 10);
    assert.equal(res.arcano.name, 'La Rueda de la Fortuna');
  }
});

test('allows February 29 and rejects impossible calendar dates', () => {
  const feb29 = calculateArcano2027(29, 2);
  assert.equal(feb29.ok, true);
  if (feb29.ok) {
    // 2 + 9 + 2 + 2 + 0 + 2 + 7 = 24 -> 2 + 4 = 6
    assert.equal(feb29.initialSum, 24);
    assert.equal(feb29.calculatedNumber, 6);
    assert.equal(feb29.arcano.name, 'Los Enamorados');
  }

  assert.equal(validateBirthDayMonth(30, 2).valid, false);
  assert.equal(validateBirthDayMonth(31, 4).valid, false);
  assert.equal(validateBirthDayMonth(31, 6).valid, false);
  assert.equal(validateBirthDayMonth(31, 9).valid, false);
  assert.equal(validateBirthDayMonth(31, 11).valid, false);
  assert.equal(validateBirthDayMonth(32, 1).valid, false);
  assert.equal(validateBirthDayMonth(0, 5).valid, false);
  assert.equal(validateBirthDayMonth(10, 13).valid, false);
  assert.equal(validateBirthDayMonth(10.5, 5).valid, false);
});
