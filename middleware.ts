import { NextRequest, NextResponse } from 'next/server';
import { ADMIN_COOKIE, isValidAdminToken, parseAdminUsers } from '@/lib/admin-auth';
import { adminAccess } from '@/lib/admin-access';
import { resolveSiteRoute } from '@/lib/domain-routing';
import { ADMIN_COOKIE as ALMAS_COOKIE, verifyAdminToken } from '@/lib/almas/admin-auth';

export async function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;
  const host = (req.headers.get('host') ?? '').toLowerCase();
  const isGratitud = host === 'gratitud.shop' || host === 'www.gratitud.shop';
  const adminEnabled = process.env.ADMIN_ENABLED === 'true';
  const development = process.env.NODE_ENV === 'development';
  if (development && (host.split(':')[0] === 'localhost' || host.split(':')[0] === '127.0.0.1') &&
      (pathname === '/magia-i' || pathname === '/arcano-2027')) {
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

  // Until cutover, legacy Coffee links still open the existing Almas home.
  if (dispatch.kind === 'redirect') {
    if (isGratitud && process.env.ALMAS_SITE_ENABLED !== 'true') {
      return NextResponse.redirect('https://www.almasengratitud.com', 308);
    }
    return NextResponse.redirect(dispatch.url, 308);
  }
  if (dispatch.site === 'almas') {
    if (!localAlmas && process.env.ALMAS_SITE_ENABLED !== 'true') return new NextResponse(null, { status: 404 });
    requestHeaders.set('x-gratitud-site', 'almas');
    const operational = dispatch.kind === 'rewrite' && dispatch.path.startsWith('/sites/almas');
    requestHeaders.set('x-gratitud-surface', operational ? 'course' : 'brand');
    const admin = pathname === '/admin' || pathname.startsWith('/admin/') || pathname === '/api/admin' || pathname.startsWith('/api/admin/');
    const login = pathname === '/admin/login' || pathname === '/api/admin/login';
    if (admin && !login) {
      const session = await verifyAdminToken(req.cookies.get(ALMAS_COOKIE)?.value, process.env.ALMAS_ADMIN_SESSION_SECRET ?? '');
      if (!session) {
        if (pathname.startsWith('/api/')) return NextResponse.json({ error: 'No autorizado.' }, { status: 401 });
        const loginUrl = req.nextUrl.clone();
        loginUrl.pathname = '/admin/login';
        loginUrl.search = '';
        return NextResponse.redirect(loginUrl);
      }
    }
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
  const isAdminApi = pathname.startsWith('/api/admin');
  const isAdmin = isAdminPage || isAdminApi;

  if (isAdmin) {
    if (adminAccess(adminEnabled, false, false) === 'disabled') {
      return new NextResponse(null, { status: 404 });
    }
    if (pathname === '/admin') {
      const url = req.nextUrl.clone();
      url.pathname = adminEnabled ? '/admin/login' : '/admin/catalogo';
      if (adminEnabled) {
        url.searchParams.set('next', '/admin/catalogo');
      }
      return NextResponse.redirect(url);
    }

    if (adminEnabled) {
      const isLogin = pathname === '/admin/login' || pathname === '/api/admin/login';

      if (!isLogin) {
        const token = req.cookies.get(ADMIN_COOKIE)?.value;
        const users = parseAdminUsers(process.env.ADMIN_USERS);
        if (process.env.ADMIN_USER && !users[process.env.ADMIN_USER]) {
          users[process.env.ADMIN_USER] = process.env.ADMIN_PASSWORD_HASH ?? 'legacy';
        }
        const isValid = await isValidAdminToken(
          token,
          process.env.ADMIN_SESSION_SECRET,
          users
        );

        if (!isValid) {
          if (isAdminApi) {
            return NextResponse.json({ error: 'No autorizado.' }, { status: 401 });
          }
          const url = req.nextUrl.clone();
          url.pathname = '/admin/login';
          url.search = '';
          url.searchParams.set('next', pathname);
          return NextResponse.redirect(url);
        }
      }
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
