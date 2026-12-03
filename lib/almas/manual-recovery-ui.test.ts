import {test} from 'node:test';
import {strict as assert} from 'node:assert';
import {readFileSync} from 'node:fs';

test('recovery is available from lost response and approved manual list rows', () => {
  const form = readFileSync('components/almas/magia/ManualEnrollmentForm.tsx', 'utf8');
  const list = readFileSync('app/sites/almas/admin/(panel)/inscritos/page.tsx', 'utf8');
  assert.match(form, /ManualWelcomeRecovery/);
  assert.match(list, /ManualWelcomeRecovery/);
});
