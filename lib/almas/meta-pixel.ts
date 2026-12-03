export type MarketingConsent = 'accepted' | 'rejected' | null;

// Píxel de Meta del conjunto de datos «Almas en Gratitud web» (identificador público).
export const META_PIXEL_ID = '2192040231348626';

export function parseMarketingConsent(value: string | null): MarketingConsent {
  return value === 'accepted' || value === 'rejected' ? value : null;
}

type Fbq = (...args: unknown[]) => void;
type FbqWindow = {fbq?: Fbq; _fbq?: Fbq};

function fbqWindow(): FbqWindow {
  return globalThis as FbqWindow;
}

const SAFE_QUERY = /^(utm_[a-z_]+|fbclid|gclid|msclkid|ad_id)$/i;

// Solo se mide el inicio y el arcano, y solo si la query no expone datos (ref, token).
// Las_UTM y fbclid sí se conservan para la atribución de campañas.
export function isPixelRoute(path: string): boolean {
  const clean = path.split('#')[0] ?? path;
  const queryIndex = clean.indexOf('?');
  const pathname = queryIndex === -1 ? clean : clean.slice(0, queryIndex);
  if (pathname !== '/' && pathname !== '/magia-i' && pathname !== '/arcano-2027') return false;
  if (queryIndex === -1) return true;
  const query = clean.slice(queryIndex + 1);
  if (!query) return true;
  return query.split('&').every(pair => {
    const key = pair.split('=')[0] ?? '';
    return SAFE_QUERY.test(key);
  });
}

export function pixelLoaded(): boolean {
  // En el navegador window === globalThis; usar globalThis permite probar sin DOM.
  return typeof fbqWindow().fbq === 'function';
}

export function ensurePixelLoaded(): void {
  // Suspensión temporal de Meta, incluso con consentimiento guardado.
}

export function trackPageView(): void {
  // Suspensión temporal de Meta.
}

export function trackEvent(_name: string, _params?: Record<string, unknown>): void {
  // Suspensión temporal de Meta.
}
