import test from 'node:test';
import assert from 'node:assert/strict';
import {
  BRAND_INFO,
  COURSE_MODULES,
  FAQ_ITEMS,
  LEARNING_GOALS,
  METHODOLOGY_STEPS,
  PRICING_INFO,
  SCHEDULE_INFO,
  STUDENT_RESOURCES,
  calculateFullProgramPrice,
  formatCOP,
} from './magia-data';

test('pricing math computes exact total for 8 sessions at 44,000 COP', () => {
  assert.equal(PRICING_INFO.sessionPrice, 44000);
  assert.equal(PRICING_INFO.totalSessions, 8);
  assert.equal(calculateFullProgramPrice(), 352000);
  assert.equal(formatCOP(44000), '$44.000 COP');
  assert.equal(formatCOP(calculateFullProgramPrice()), '$352.000 COP');
});

test('course includes all 8 modules with complete structure and Module VII safety note', () => {
  assert.equal(COURSE_MODULES.length, 8);
  for (const mod of COURSE_MODULES) {
    assert.ok(mod.title.length > 0);
    assert.ok(mod.purpose.length > 0);
    assert.ok(mod.topics.length >= 4);
    assert.ok(mod.activity.length > 0);
    assert.ok(mod.goal.length > 0);
  }
  const module7 = COURSE_MODULES.find((m) => m.id === 7);
  assert.ok(module7?.safetyNote && module7.safetyNote.includes('académico y simbólico'));
});

test('schedule, payment status, Bre-B key, and WhatsApp link match requirements', () => {
  assert.equal(SCHEDULE_INFO.expectedDate, '23 de noviembre de 2026');
  assert.equal(SCHEDULE_INFO.expectedTime, '7:30 p. m.');
  assert.equal(SCHEDULE_INFO.timeConfirmed, false);
  assert.equal(BRAND_INFO.wompiConnected, false);
  assert.equal(BRAND_INFO.breBKey, '@almasengratitud');
  assert.equal(BRAND_INFO.whatsappUrl, 'https://wa.me/573184796097');
});

test('methodology, learning goals, resources, and FAQs are populated', () => {
  assert.equal(METHODOLOGY_STEPS.length, 4);
  assert.equal(LEARNING_GOALS.length, 10);
  assert.equal(STUDENT_RESOURCES.length, 7);
  assert.ok(FAQ_ITEMS.length >= 5);
});
