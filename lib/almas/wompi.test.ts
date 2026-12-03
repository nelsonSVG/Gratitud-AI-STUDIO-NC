import test from 'node:test';
import assert from 'node:assert/strict';
import {integritySignature, verifyEvent, getPlan} from './wompi';

test('firma de integridad coincide con el ejemplo oficial', () => {
  assert.equal(integritySignature('sk8-438k4-xmxm392-sn2m', 2490000, 'COP', 'prod_integrity_Z5mMke9x0k8gpErbDqwrJXMqsI6SFli6'), '37c8407747e595535433ef8f6a811d853cd943046624a0ec04662b17bbf33bf5');
});
test('valida firma de evento y rechaza alteraciones', () => {
  const event = {event:'transaction.updated', data:{transaction:{id:'1234-1610641025-49201',status:'APPROVED',amount_in_cents:4490000}}, timestamp:1530291411, signature:{properties:['transaction.id','transaction.status','transaction.amount_in_cents'],checksum:'5A18EC5E8FDB7DF463E9F94774CBA8F583BA21BD04A09CEFF2EA68A4BC0AEFBE'}};
  assert.equal(verifyEvent(event, 'prod_events_OcHnIzeBl5socpwByQ4hA52Em3USQ93Z'), true);
  assert.equal(verifyEvent({...event,data:{transaction:{...event.data.transaction, status:'DECLINED'}}}, 'prod_events_OcHnIzeBl5socpwByQ4hA52Em3USQ93Z'), false);
  assert.equal(verifyEvent({...event,signature:{...event.signature,properties:[]}}, 'prod_events_OcHnIzeBl5socpwByQ4hA52Em3USQ93Z'), false);
});
test('solo acepta planes conocidos', () => {
  assert.equal(getPlan('session')?.amountInCents, 4400000);
  assert.equal(getPlan('unknown'), null);
});
