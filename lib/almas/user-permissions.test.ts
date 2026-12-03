import {strict as assert} from 'node:assert';
import {test} from 'node:test';
import {canManageTargetUser} from './user-auth';

test('admin cannot manage an owner account', () => {
  assert.equal(canManageTargetUser('admin', 'owner'), false);
});

test('owner can manage owner and other accounts', () => {
  for (const target of ['owner', 'admin', 'editor', 'docente', 'viewer']) {
    assert.equal(canManageTargetUser('owner', target), true);
  }
});

test('admin can manage non-owner accounts', () => {
  for (const target of ['admin', 'editor', 'docente', 'viewer']) {
    assert.equal(canManageTargetUser('admin', target), true);
  }
});

test('other roles cannot manage accounts', () => {
  for (const actor of ['editor', 'docente', 'viewer', undefined]) {
    assert.equal(canManageTargetUser(actor, 'owner'), false);
    assert.equal(canManageTargetUser(actor, 'admin'), false);
  }
});
