import {strict as assert} from 'node:assert';
import {test} from 'node:test';

// Replace the session and database boundaries before loading the real route.
const sessionPath = require.resolve('./session');
const dbPath = require.resolve('./db');
require(sessionPath);
require(dbPath);

let actor = 'admin';
let targetRole = 'owner';
let targetId = 'target';
let writes = 0;
let updatedRows = 1;
let updateSql = '';
require.cache[sessionPath]!.exports = {
  getSession: async () => ({id: 'actor', role: actor}),
};
require.cache[dbPath]!.exports = {
  database: () => ({
    query: async (sql: string) => {
      if (sql.startsWith('select')) return {rows: [{id: targetId, role: targetRole, active: true}]};
      writes++;
      updateSql = sql;
      return {rowCount: updatedRows};
    },
  }),
};
const {PATCH} = require('../../app/sites/almas/api/admin/users/[id]/route');

async function patch(body: object) {
  return PATCH(new Request('http://localhost/api/admin/users/target', {
    method: 'PATCH',
    body: JSON.stringify(body),
  }), {params: Promise.resolve({id: 'target'})});
}

test('admin cannot change any owner account field', async () => {
  actor = 'admin';
  targetRole = 'owner';
  for (const body of [{name: 'Otro'}, {active: false}, {password: 'new-password'}, {role: 'viewer'}]) {
    writes = 0;
    assert.equal((await patch(body)).status, 403);
    assert.equal(writes, 0);
  }
});

test('owner retains permission to manage another owner', async () => {
  actor = 'owner';
  targetRole = 'owner';
  updatedRows = 1;
  for (const body of [{name: 'Otro'}, {active: false}, {password: 'new-password'}, {role: 'viewer'}]) {
    writes = 0;
    assert.equal((await patch(body)).status, 200);
    assert.equal(writes, 1);
  }
});

test('admin update guards against a concurrent promotion to owner', async () => {
  actor = 'admin';
  targetRole = 'editor';
  updatedRows = 0;
  assert.equal((await patch({name: 'Otro'})).status, 403);
  assert.match(updateSql, /and role <> 'owner'/);
});

test('admin cannot promote a user to owner', async () => {
  actor = 'admin';
  targetRole = 'editor';
  writes = 0;
  assert.equal((await patch({role: 'owner'})).status, 403);
  assert.equal(writes, 0);
});

test('owner cannot change own role or deactivate own account', async () => {
  actor = 'owner';
  targetRole = 'owner';
  targetId = 'actor';
  for (const body of [{role: 'admin'}, {active: false}]) {
    writes = 0;
    assert.equal((await patch(body)).status, 400);
    assert.equal(writes, 0);
  }
  targetId = 'target';
});
