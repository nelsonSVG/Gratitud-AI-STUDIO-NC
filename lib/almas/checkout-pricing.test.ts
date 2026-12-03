import {test} from 'node:test';
import assert from 'node:assert/strict';
import {computeCheckout, WOMPI_TARIFF} from './checkout-pricing';

test('tarifa confirmada por Felipe el 16-11-2026', () => {
  assert.deepEqual(WOMPI_TARIFF, {rateBps: 265, fixedCOP: 700, ivaBps: 1900, version: '2026-11-16-agregador'});
});

test('recupera la comisión de Wompi y suma $1.000 de servicio, redondeando hacia arriba a $100', () => {
  const one = computeCheckout(44000, 1000);
  assert.equal(one.totalCOP, 47400);
  assert.equal(one.baseCOP, 44000);
  assert.equal(one.serviceCOP, 1000);
  assert.equal(one.wompiFeeCOP, 2328);

  const half = computeCheckout(176000, 1000);
  assert.equal(half.totalCOP, 183700);
  assert.equal(half.wompiFeeCOP, 6626);

  const full = computeCheckout(352000, 1000);
  assert.equal(full.totalCOP, 365400);
  assert.equal(full.wompiFeeCOP, 12356);
});

test('con servicio en cero cubre exactamente la comisión de Wompi sin margen', () => {
  const one = computeCheckout(44000, 0);
  assert.equal(one.totalCOP, 46300);
  const half = computeCheckout(176000, 0);
  assert.equal(half.totalCOP, 182600);
  const full = computeCheckout(352000, 0);
  assert.equal(full.totalCOP, 364400);
});

test('el comprador no pierde dinero: neto menos la comisión cubre base y servicio', () => {
  for (const base of [44000, 176000, 352000]) {
    for (const service of [0, 1000, 2000]) {
      const plan = computeCheckout(base, service);
      const net = plan.totalCOP - plan.wompiFeeCOP;
      assert.ok(net >= base + service, `net ${net} debe cubrir ${base + service}`);
      assert.ok(net - (base + service) < 200, 'el sobrante no debe superar el redondeo');
    }
  }
});

test('valida entradas', () => {
  assert.throws(() => computeCheckout(0, 1000));
  assert.throws(() => computeCheckout(-100, 1000));
  assert.throws(() => computeCheckout(44000, -1));
  assert.throws(() => computeCheckout(44000.5, 1000));
});
