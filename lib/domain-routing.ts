type SiteRoute =
  | { kind: 'next'; site: 'gratitud' | 'almas' }
  | { kind: 'rewrite'; path: string; site: 'almas' }
  | { kind: 'redirect'; url: string }
  | { kind: 'not-found' };

const ALMAS_HOSTS = new Set(['almasengratitud.com', 'www.almasengratitud.com']);
const COFFEE_HOSTS = new Set(['gratitud.shop', 'www.gratitud.shop']);
const BRAND_PAGES = new Set([
  '/',
  '/sobre-mi',
  '/felipe',
  '/servicios',
  '/experiencias',
  '/formacion',
  '/podcast',
  '/aliadas',
]);

/** Pure tenant dispatch. Never derives a trusted origin from forwarding headers. */
export function resolveSiteRoute(host: string, pathname: string, development = false): SiteRoute {
  const hostname = host.toLowerCase().split(':')[0];
  const isAlmas = ALMAS_HOSTS.has(hostname) || (development && hostname === 'almas.localhost');
  if (pathname === '/sites' || pathname.startsWith('/sites/')) return { kind: 'not-found' };
  const legacyAlmas = pathname === '/almas' || pathname.startsWith('/almas/');
  if (legacyAlmas && (ALMAS_HOSTS.has(hostname) || COFFEE_HOSTS.has(hostname))) {
    const rest = pathname.slice(6) || '/';
    const target = rest === '/felipe' ? '/sobre-mi' : rest;
    return { kind: 'redirect', url: `https://www.almasengratitud.com${target}` };
  }
  if (!isAlmas) return { kind: 'next', site: 'gratitud' };
  // La antigua dirección /felipe quedó reemplazada por /sobre-mi (308 en producción).
  // En desarrollo local almas.localhost lo resuelve la página /felipe con redirect relativo.
  if (pathname === '/felipe' && ALMAS_HOSTS.has(hostname)) {
    return { kind: 'redirect', url: 'https://www.almasengratitud.com/sobre-mi' };
  }
  if (pathname === '/api/chat') return { kind: 'next', site: 'almas' };
  if (BRAND_PAGES.has(pathname)) {
    return { kind: 'rewrite', path: pathname === '/' ? '/almas' : `/almas${pathname}`, site: 'almas' };
  }
  const operational = ['/magia-i', '/arcano-2027', '/pago', '/bienvenida', '/bienvenida-prueba', '/admin', '/api'];
  if (operational.some((prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`))) {
    return { kind: 'rewrite', path: `/sites/almas${pathname}`, site: 'almas' };
  }
  return { kind: 'next', site: 'almas' };
}
