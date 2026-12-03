import {strict as assert} from 'node:assert';
import {test} from 'node:test';
import {createHash} from 'node:crypto';

const dbPath = require.resolve('./db');
require(dbPath);
let calls: {sql: string; values: unknown[]}[] = [];
let rows: object[] = [];
require.cache[dbPath]!.exports = {database: () => ({query: async (sql: string, values: unknown[]) => {
  calls.push({sql, values});
  return {rows};
}})};

test('welcome validates token, queries hash and returns a script-free private response', async () => {
  const {GET} = require('../../app/sites/almas/bienvenida/route');
  const token = Buffer.alloc(32, 7).toString('base64url');
  rows = [{full_name: '<Ana>', plan: 'full', whatsapp_group_url: 'https://chat.whatsapp.com/example?a=1&b=2'}];
  calls = [];
  const response = await GET(new Request(`https://example.org/bienvenida?token=${token}`));
  const html = await response.text();
  assert.match(response.headers.get('cache-control')!, /no-store/);
  assert.equal(response.headers.get('referrer-policy'), 'no-referrer');
  assert.match(response.headers.get('x-robots-tag')!, /noindex/);
  assert.doesNotMatch(html, /<script/i);
  assert.doesNotMatch(html, /<Ana>/);
  assert.match(html, /&lt;Ana&gt;/);
  assert.match(html, /href="https:\/\/chat\.whatsapp\.com\/example\?a=1&amp;b=2"/);
  assert.match(html, /Programa completo/);
  assert.match(html, /Clases en vivo/);
  assert.match(html, /Hablar con Felipe/);
  assert.ok(html.indexOf('Entrar al grupo privado') < html.indexOf('Detalle de tu inscripción'));
  assert.doesNotMatch(html, /correo (?:fue )?enviado|te enviamos/i);
  assert.match(html, /<style>/);
  assert.match(html, /:focus-visible/);
  assert.match(html, /@media/);
  const style = html.match(/<style>([\s\S]*?)<\/style>/)?.[1];
  assert.ok(style);
  const hash = createHash('sha256').update(style).digest('base64');
  const csp = response.headers.get('content-security-policy')!;
  assert.ok(csp.includes(`style-src 'sha256-${hash}'`));
  assert.doesNotMatch(csp, /unsafe-inline/);
  assert.equal(calls[0].values[0], createHash('sha256').update(token).digest('hex'));
  assert.match(calls[0].sql, /revoked_at is null/i);
  assert.match(calls[0].sql, /expires_at > now\(\)/i);
  assert.match(calls[0].sql, /APPROVED/);
});

test('missing or unsafe group link offers help without exposing the link', async () => {
  const {GET} = require('../../app/sites/almas/bienvenida/route');
  rows = [{full_name: 'Ana', plan: 'session', whatsapp_group_url: 'https://evil.example/?x=<script>'}];
  const token = Buffer.alloc(32, 7).toString('base64url');
  const html = await (await GET(new Request(`https://example.org/bienvenida?token=${token}`))).text();
  assert.doesNotMatch(html, /evil\.example|<script/i);
  assert.match(html, /Hablar con Felipe/);
  assert.doesNotMatch(html, /Entrar al grupo privado/);
});

test('invalid or expired links do not expose group access', async () => {
  const {GET} = require('../../app/sites/almas/bienvenida/route');
  rows = [];
  calls = [];
  const invalid = await GET(new Request('https://example.org/bienvenida?token=bad'));
  assert.equal(calls.length, 0);
  assert.doesNotMatch(await invalid.text(), /chat\.whatsapp\.com/);
  const expired = await GET(new Request(`https://example.org/bienvenida?token=${Buffer.alloc(32).toString('base64url')}`));
  assert.doesNotMatch(await expired.text(), /chat\.whatsapp\.com/);
});
