import { NextRequest, NextResponse } from 'next/server';
import { resolveSiteRoute } from '@/lib/domain-routing';
import { ADMIN_COOKIE as PLATFORM_COOKIE, verifyAdminToken } from '@/lib/almas/admin-auth';

/**
 * Un solo panel en el dominio de Gratitud. Almas en Gratitud redirige su
 * /admin al panel central para que exista una sola pantalla de acceso.
 */
export async function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;
  const host = (req.headers.get('host') ?? '').toLowerCase();
  const isGratitud = host === 'gratitud.shop' || host === 'www.gratitud.shop';
  const adminEnabled = process.env.ADMIN_ENABLED === 'true';
  const development = process.env.NODE_ENV === 'development';
  if (
    development &&
    (host.split(':')[0] === 'localhost' || host.split(':')[0] === '127.0.0.1') &&
    (pathname === '/magia-i' || pathname === '/arcano-2027')
  ) {
    const preview = req.nextUrl.clone();
    preview.hostname = 'almas.localhost';
    return NextResponse.redirect(preview);
  }
  const localAlmas = development && host.split(':')[0] === 'almas.localhost';
  const dispatch = resolveSiteRoute(host, pathname, development);
  if (dispatch.kind === 'not-found') return new NextResponse(null, { status: 404 });
  const requestHeaders = new Headers(req.headers);
  requestHeaders.set('x-gratitud-site', 'gratitud');
  requestHeaders.set('x-gratitud-surface', 'brand');
  requestHeaders.set('x-gratitud-path', pathname);

  if (dispatch.kind === 'redirect') {
    if (isGratitud && process.env.ALMAS_SITE_ENABLED !== 'true') {
      return NextResponse.redirect('https://www.almasengratitud.com', 308);
    }
    return NextResponse.redirect(dispatch.url, 308);
  }

  if (dispatch.site === 'almas') {
    if (!localAlmas && process.env.ALMAS_SITE_ENABLED !== 'true') {
      return new NextResponse(null, { status: 404 });
    }
    // Administración centralizada en www.gratitud.shop.
    if (pathname === '/admin' || pathname.startsWith('/admin/')) {
      const target = new URL(`https://www.gratitud.shop${pathname}`);
      target.search = req.nextUrl.search;
      return NextResponse.redirect(target, 308);
    }
    if (pathname === '/api/admin' || pathname.startsWith('/api/admin/')) {
      return NextResponse.json({ error: 'La administración está en www.gratitud.shop' }, { status: 404 });
    }
    requestHeaders.set('x-gratitud-site', 'almas');
    const operational = dispatch.kind === 'rewrite' && dispatch.path.startsWith('/sites/almas');
    requestHeaders.set('x-gratitud-surface', operational ? 'course' : 'brand');
    if (dispatch.kind === 'rewrite') {
      const url = req.nextUrl.clone();
      url.pathname = dispatch.path;
      return NextResponse.rewrite(url, { request: { headers: requestHeaders } });
    }
    return NextResponse.next({ request: { headers: requestHeaders } });
  }

  if (pathname === '/demo' || pathname.startsWith('/demo/')) {
    const url = req.nextUrl.clone();
    if (pathname.startsWith('/demo/almas') || pathname.startsWith('/demo/admin')) {
      url.pathname = pathname.replace(/^\/demo/, '') || '/';
    } else {
      url.pathname = pathname.replace(/^\/demo\/gratitud/, '') || '/';
    }
    return NextResponse.redirect(url, 308);
  }

  const isAdminPage = pathname === '/admin' || pathname.startsWith('/admin/');
  const isAdminApi = pathname === '/api/admin' || pathname.startsWith('/api/admin/');
  const isAdmin = isAdminPage || isAdminApi;
  const isLogin = pathname === '/admin/login' || pathname === '/api/admin/login';

  if (isAdmin) {
    if (!adminEnabled) return new NextResponse(null, { status: 404 });

    const session = await verifyAdminToken(
      req.cookies.get(PLATFORM_COOKIE)?.value,
      process.env.ALMAS_ADMIN_SESSION_SECRET ?? ''
    );

    if (pathname === '/admin') {
      const url = req.nextUrl.clone();
      url.pathname = session ? '/admin/catalogo' : '/admin/login';
      url.search = '';
      if (!session) url.searchParams.set('next', '/admin/catalogo');
      return NextResponse.redirect(url);
    }

    if (!isLogin && !session) {
      if (isAdminApi) {
        return NextResponse.json({ error: 'No autorizado.' }, { status: 401 });
      }
      const url = req.nextUrl.clone();
      url.pathname = '/admin/login';
      url.search = '';
      url.searchParams.set('next', pathname);
      return NextResponse.redirect(url);
    }

    if (isLogin && session && pathname === '/admin/login') {
      const url = req.nextUrl.clone();
      url.pathname = '/admin/catalogo';
      url.search = '';
      return NextResponse.redirect(url);
    }
  }

  if ((pathname === '/almas' || pathname.startsWith('/almas/')) && isGratitud) {
    return NextResponse.redirect('https://almasengratitud.com', 308);
  }

  return NextResponse.next({ request: { headers: requestHeaders } });
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico|assets/).*)'],
};
