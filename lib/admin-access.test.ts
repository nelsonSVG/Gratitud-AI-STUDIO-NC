import test from 'node:test';
import assert from 'node:assert/strict';
import { adminAccess } from './admin-access';

test('Disabled admin never allows a login, API, page or existing session', () => {
  for (const login of [true, false]) {
    for (const session of [true, false]) assert.equal(adminAccess(false, login, session), 'disabled');
  }
});

test('Enabled admin still requires a session except at login', () => {
  assert.equal(adminAccess(true, true, false), 'allowed');
  assert.equal(adminAccess(true, false, false), 'unauthenticated');
  assert.equal(adminAccess(true, false, true), 'allowed');
});
