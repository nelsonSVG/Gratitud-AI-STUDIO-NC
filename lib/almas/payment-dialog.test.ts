import {test} from 'node:test';
import assert from 'node:assert/strict';
import * as React from 'react';
import {renderToStaticMarkup} from 'react-dom/server';
import PaymentDialog from '../../components/almas/magia/PaymentDialog';

Object.assign(globalThis, {React});

test('el checkout muestra un desglose consistente y explica el redondeo para cada precio base', () => {
  for (const [base, additional, total, processing, rounding] of [
    [44000, 3400, 47400, 2328, 72],
    [176000, 7700, 183700, 6626, 74],
    [352000, 13400, 365400, 12356, 44],
  ]) {
    const html = renderToStaticMarkup(React.createElement(PaymentDialog, {
      mode: 'wompi',
      onClose: () => {},
      wompiEnabled: true,
      pricing: {sessionPrice: base, halfPrice: 176000, fullPrice: 352000, serviceFeeCOP: 1000},
      breBKey: 'test',
    }));
    const amount = (value: number) => '$' + value.toLocaleString('es-CO') + ' COP';
    assert.ok(html.includes(`Servicio y procesamiento</span><span>${amount(additional)}</span>`));
    assert.ok(html.includes(amount(total)));
    assert.match(html, /<details[\s>]/);
    assert.match(html, /Servicio de plataforma/);
    assert.ok(html.includes(amount(1000)));
    assert.match(html, /Procesamiento estimado/);
    assert.ok(html.includes(amount(processing)));
    assert.match(html, /Redondeo/);
    assert.ok(html.includes(amount(rounding)));
    assert.match(html, /alojamiento, registro, infraestructura y comunicaciones del curso/i);
    assert.match(html, /tarifa general de Wompi.*IVA/i);
    assert.match(html, /redondeo del total hacia arriba/i);
  }
});
