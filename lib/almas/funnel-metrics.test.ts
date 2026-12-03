import {test} from 'node:test';
import assert from 'node:assert/strict';
import {buildFunnelMetrics, FUNNEL_EVENTS, loadFunnelMetrics} from './funnel-metrics';

test('cuenta registros por evento sin deduplicar y conserva etapas sin datos', () => {
  const metrics = buildFunnelMetrics([
    {kind: 'arcano_started', count: '3'},
    {kind: 'checkout_started', count: '2'},
    {kind: 'page_view', count: '99'},
  ]);
  assert.equal(metrics.length, 9);
  assert.equal(metrics[0].count, 3);
  assert.equal(metrics[1].count, 0);
  assert.equal(metrics.find((event) => event.kind === 'checkout_started')?.count, 2);
  assert.equal(FUNNEL_EVENTS.length, 9);
});

test('una consulta sin filas produce nueve ceros', () => {
  assert.ok(buildFunnelMetrics([]).every((event) => event.count === 0));
});

test('incluye aperturas de Bre-B como conteos de eventos en la consulta y el resultado', async () => {
  const result = await loadFunnelMetrics(async (sql) => {
    if (sql.includes('analytics_events')) {
      assert.match(sql, /'checkout_breb_open'/);
      return {rows: [{kind: 'checkout_breb_open', count: '3'}]};
    }
    return {rows: [{wompi_count: '0', wompi_cents: '0', manual_count: '0', manual_cents: '0'}]};
  });
  assert.equal(result.events.find((event) => event.kind === 'checkout_breb_open')?.count, 3);
});

test('carga eventos y pagos separados, excluyendo referencias demo conocidas', async () => {
  const calls: string[] = [];
  const query = async (sql: string) => {
    calls.push(sql);
    if (sql.includes('analytics_events')) return {rows: [{kind: 'arcano_started', count: '4'}]};
    return {rows: [{wompi_count: '2', wompi_cents: '10000', manual_count: '1', manual_cents: '5000'}]};
  };
  const result = await loadFunnelMetrics(query);
  assert.equal(result.events[0].count, 4);
  assert.equal(result.payments.wompi_count, '2');
  assert.equal(result.payments.manual_count, '1');
  assert.equal(calls.length, 2);
  assert.ok(calls.every((sql) => sql.includes('magia-demo-aprobado')));
  assert.match(calls[1], /manual_payments/);
  assert.match(calls[1], /course_payment_attempts/);
});

test('propaga errores de base de datos para no mostrarlos como ceros', async () => {
  await assert.rejects(loadFunnelMetrics(async () => { throw new Error('sin conexión'); }), /sin conexión/);
});
