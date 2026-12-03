import {test} from 'node:test';
import assert from 'node:assert/strict';
import {createElement} from 'react';
import {renderToStaticMarkup} from 'react-dom/server';
import {FunnelView} from '../../components/almas/magia/FunnelView';
import {buildFunnelMetrics} from './funnel-metrics';

test('explica ceros y limitaciones, y separa pagos manuales y Wompi', () => {
  const html = renderToStaticMarkup(createElement(FunnelView, {
    events: buildFunnelMetrics([]),
    payments: {wompi_count: '2', wompi_cents: '500000', manual_count: '1', manual_cents: '200000'},
  }));
  assert.match(html, /No hay eventos registrados/);
  assert.match(html, /no son personas/);
  assert.match(html, /Wompi/);
  assert.match(html, /Manuales/);
  assert.match(html, /sin referencia/);
});
