import test from 'node:test';
import assert from 'node:assert/strict';
import { ADMIN_NAV_GROUPS, isAdminNavActive } from './admin-navigation';

test('product tools stay out of the sidebar and brands use their full names', () => {
  const labels: string[] = ADMIN_NAV_GROUPS.flatMap(group => group.items.map(item => item.label));
  assert.ok(ADMIN_NAV_GROUPS.some(group => group.label === 'Gratitud Coffee'));
  assert.ok(ADMIN_NAV_GROUPS.some(group => group.label === 'Almas en Gratitud'));
  assert.ok(labels.includes('Productos'));
  for (const removed of ['Etiquetas SVG', 'Mockups', 'Mapa', 'Medios', 'Curso Magia I']) {
    assert.ok(!labels.includes(removed), removed);
  }
});

test('product detail keeps Products active without matching unrelated paths', () => {
  assert.equal(isAdminNavActive('/admin/productos/123', '/admin/productos'), true);
  assert.equal(isAdminNavActive('/admin/productos-extra', '/admin/productos'), false);
  assert.equal(isAdminNavActive('/admin', '/admin'), true);
  assert.equal(isAdminNavActive('/admin/productos', '/admin'), false);
});
