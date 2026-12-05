import test from 'node:test';
import assert from 'node:assert/strict';
import { GRATITUD_NAV, COFFEE_MORE_LINKS } from './public-navigation';

test('coffee leads the navigation without a competing shop entry', () => {
  assert.equal(GRATITUD_NAV[0].label, 'Cafés');
  assert.deepEqual(GRATITUD_NAV.map(item => item.label), ['Cafés', 'Catas', 'Visítanos', 'Agenda']);
  assert.ok(COFFEE_MORE_LINKS.some(item => item.label === 'Meditation Kit'));
  assert.ok(COFFEE_MORE_LINKS.some(item => item.href === '/tienda'));
});
