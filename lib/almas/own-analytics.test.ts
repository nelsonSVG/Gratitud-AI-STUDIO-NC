import {strict as assert} from 'node:assert';
import {test} from 'node:test';
import {parseAnalyticsEvent, canTrack} from './own-analytics';

test('accepts only predefined event and route combinations', () => {
  assert.deepEqual(parseAnalyticsEvent({event: 'arcano_reading_opened', path: '/arcano-2027'}), {event: 'arcano_reading_opened', path: '/arcano-2027'});
  for (const value of [null, [], {event: 'page_view', path: '/admin'}, {event: 'arcano_reading_opened', path: '/'}, {event: 'page_view', path: '/?token=x'}, {event: 'page_view', path: '/', email: 'a@b.co'}, {event: 'purchase', path: '/'}]) {
    assert.equal(parseAnalyticsEvent(value), null);
  }
});

test('tracking requires explicit separate consent and exact public route', () => {
  assert.equal(canTrack('accepted', '/magia-i'), true);
  assert.equal(canTrack(null, '/magia-i'), false);
  assert.equal(canTrack('rejected', '/magia-i'), false);
  assert.deepEqual(parseAnalyticsEvent({event: 'checkout_opened', path: '/magia-i'}), {event: 'checkout_opened', path: '/magia-i'});
  assert.equal(parseAnalyticsEvent({event: 'page_view', path: '/magia-i?token=x'}), null);
  assert.equal(canTrack('accepted', '/'), true);
  for (const consent of [null, 'rejected', 'true']) assert.equal(canTrack(consent, '/'), false);
  for (const path of ['/admin', '/pago/resultado', '/bienvenida', '/arcano-2027?token=x']) assert.equal(canTrack('accepted', path), false);
});

test('browser sends only the event and exact path after consent, never URL details', async () => {
  const {trackOwnEvent} = await import('./own-analytics');
  const originalWindow = globalThis.window;
  const originalStorage = globalThis.localStorage;
  const originalFetch = globalThis.fetch;
  const requests: {url: string; options?: RequestInit}[] = [];
  let consent: string | null = null;
  try {
    Object.assign(globalThis, {
      window: {location: {pathname: '/arcano-2027', search: '?token=secret'}},
      localStorage: {getItem: () => consent},
      fetch: async (url: string, options?: RequestInit) => { requests.push({url, options}); return new Response(); },
    });
    trackOwnEvent('arcano_revealed');
    assert.equal(requests.length, 0);
    consent = 'accepted';
    trackOwnEvent('arcano_revealed');
    assert.equal(requests.length, 1);
    assert.deepEqual(JSON.parse(String(requests[0].options?.body)), {event: 'arcano_revealed', path: '/arcano-2027'});
    assert.equal(requests[0].options?.credentials, 'omit');
    assert.equal(requests[0].options?.referrerPolicy, 'no-referrer');
    consent = 'rejected';
    trackOwnEvent('arcano_revealed');
    assert.equal(requests.length, 1);
  } finally {
    Object.assign(globalThis, {window: originalWindow, localStorage: originalStorage, fetch: originalFetch});
  }
});
