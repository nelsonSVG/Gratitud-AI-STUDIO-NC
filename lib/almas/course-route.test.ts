import {test} from 'node:test';
import assert from 'node:assert/strict';
import {arcanoReadingEmail, welcomeEmail} from './email-templates';
import {ARCANOS_2027} from './arcanos-data';

test('arcano email course invitation targets the integrated course route', () => {
  const {html} = arcanoReadingEmail(ARCANOS_2027[0], 'https://example.org');
  assert.ok(html.includes('href="https://example.org/magia-i"'));
  assert.ok(!html.includes('href="https://example.org"'));
});

test('payment welcome keeps its private group but returns to the course route', () => {
  const {html} = welcomeEmail({name: 'Test', plan: 'full', groupUrl: 'https://example.org/private', siteUrl: 'https://example.org'});
  assert.ok(html.includes('href="https://example.org/private"'));
  assert.ok(html.includes('href="https://example.org/magia-i"'));
  assert.ok(!html.includes('href="https://example.org"'));
});
