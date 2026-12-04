import test from 'node:test';
import assert from 'node:assert/strict';
import { createAdminToken, isValidAdminToken, parseAdminUsers } from './admin-auth';

const users = { salvaje: 'scrypt:aa:bb', felipe: 'scrypt:cc:dd' };

test('A valid token only authorizes its own known user', async () => {
  const felipe = await createAdminToken('secret', 'felipe');
  const salvaje = await createAdminToken('secret', 'salvaje');
  assert.equal(await isValidAdminToken(felipe, 'secret', users), true);
  assert.equal(await isValidAdminToken(salvaje, 'secret', users), true);
  assert.equal(await isValidAdminToken(felipe, 'secret', { salvaje: users.salvaje }), false);
  assert.equal(await isValidAdminToken(felipe, 'other-secret', users), false);
  assert.equal(await isValidAdminToken(`${felipe}x`, 'secret', users), false);
  assert.equal(await isValidAdminToken(undefined, 'secret', users), false);
});

test('Unknown users and malformed tokens are rejected', async () => {
  assert.equal(await isValidAdminToken('intruso.abc', 'secret', users), false);
  assert.equal(await isValidAdminToken('sinseparador', 'secret', users), false);
  assert.equal(await isValidAdminToken('', 'secret', users), false);
});

test('parseAdminUsers accepts a JSON map and rejects anything else', () => {
  assert.deepEqual(parseAdminUsers('{"salvaje":"scrypt:1:2","felipe":"scrypt:3:4"}'), {
    salvaje: 'scrypt:1:2',
    felipe: 'scrypt:3:4',
  });
  assert.deepEqual(parseAdminUsers('no es json'), {});
  assert.deepEqual(parseAdminUsers('[1,2]'), {});
  assert.deepEqual(parseAdminUsers(undefined), {});
});
