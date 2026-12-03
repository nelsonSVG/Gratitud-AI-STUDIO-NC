export const ANALYTICS_CONSENT_KEY = 'almas-analytics-consent-v1';

const events = {
  page_view: ['/', '/magia-i', '/arcano-2027'],
  arcano_started: ['/arcano-2027'],
  arcano_revealed: ['/arcano-2027'],
  arcano_reading_opened: ['/arcano-2027'],
  arcano_lead_form_opened: ['/arcano-2027'],
  arcano_lead_created: ['/arcano-2027'],
  arcano_course_clicked: ['/arcano-2027'],
  checkout_opened: ['/', '/magia-i'],
  checkout_breb_open: ['/', '/magia-i'],
  checkout_started: ['/', '/magia-i'],
} as const;

export type AnalyticsEvent = keyof typeof events;
type PublicPath = '/' | '/magia-i' | '/arcano-2027';
export function canTrack(consent: string | null, path: string): path is PublicPath {
  return consent === 'accepted' && (path === '/' || path === '/magia-i' || path === '/arcano-2027');
}
export function parseAnalyticsEvent(value: unknown): {event: AnalyticsEvent; path: PublicPath} | null {
  if (!value || typeof value !== 'object' || Array.isArray(value)) return null;
  const record = value as Record<string, unknown>;
  if (Object.keys(record).length !== 2 || typeof record.event !== 'string' || typeof record.path !== 'string') return null;
  if (!Object.hasOwn(events, record.event)) return null;
  const event = record.event as AnalyticsEvent;
  if (!(events[event] as readonly string[]).includes(record.path)) return null;
  return {event, path: record.path as PublicPath};
}

export function trackOwnEvent(event: AnalyticsEvent) {
  if (typeof window === 'undefined') return;
  try {
    const path = window.location.pathname;
    if (!canTrack(localStorage.getItem(ANALYTICS_CONSENT_KEY), path) || !parseAnalyticsEvent({event, path})) return;
    void fetch('/api/track', {method: 'POST', headers: {'Content-Type': 'application/json'}, body: JSON.stringify({event, path}), credentials: 'omit', referrerPolicy: 'no-referrer', keepalive: true}).catch(() => {});
  } catch {
    // Storage and analytics are optional.
  }
}
