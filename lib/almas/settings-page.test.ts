import {strict as assert} from 'node:assert';
import {test} from 'node:test';
import {canEditSettings, canPreviewPayment} from './user-auth';

(globalThis as typeof globalThis & {React: typeof import('react')}).React = require('react');
const sessionPath = require.resolve('./session');
const settingsPath = require.resolve('./settings');
const navigationPath = require.resolve('next/navigation');
require(sessionPath);
require(settingsPath);
require(navigationPath);
let actor: {id: string; role: string} | null = null;
let reads = 0;
require.cache[sessionPath]!.exports = {getSession: async () => actor};
require.cache[settingsPath]!.exports = {getCourseSettings: async () => {
  reads++;
  return {whatsapp_group_url: 'https://chat.whatsapp.com/private'};
}};
require.cache[navigationPath]!.exports = {redirect: (path: string) => { throw new Error(`redirect:${path}`); }};
const page = require('../../app/sites/almas/admin/(panel)/configuracion/page').default;

test('configuration denies inactive or unauthorized users before loading settings', async () => {
  for (const role of [null, 'editor', 'docente', 'viewer', 'unknown']) {
    actor = role ? {id: '1', role} : null;
    reads = 0;
    await assert.rejects(() => page(), new RegExp(`redirect:${role ? '/admin$' : '/admin/login$'}`));
    assert.equal(reads, 0);
  }
});

test('configuration loads settings for owner and admin', async () => {
  for (const role of ['owner', 'admin']) {
    actor = {id: '1', role};
    reads = 0;
    await page();
    assert.equal(reads, 1);
  }
});

test('settings navigation permissions exclude editor while preview access is unchanged', () => {
  for (const role of ['owner', 'admin']) assert.equal(canEditSettings(role), true);
  for (const role of ['editor', 'docente', 'viewer', 'unknown', undefined]) assert.equal(canEditSettings(role), false);
  for (const role of ['owner', 'admin', 'editor', 'docente']) assert.equal(canPreviewPayment(role), true);
  assert.equal(canPreviewPayment('viewer'), false);
});
