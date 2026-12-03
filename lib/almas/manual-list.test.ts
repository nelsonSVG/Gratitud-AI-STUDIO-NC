import {test} from 'node:test';
import {strict as assert} from 'node:assert';
import {readFileSync} from 'node:fs';
import {join} from 'node:path';

test('inscritos incluye inscripciones manuales y enlace protegido para crearlas', () => {
  const source = readFileSync(join(process.cwd(), 'app/sites/almas/admin/(panel)/inscritos/page.tsx'), 'utf8');
  assert.match(source, /from manual_payments/);
  assert.match(source, /\/admin\/inscritos\/nueva/);
  assert.match(source, /canRegisterManual/);
});
