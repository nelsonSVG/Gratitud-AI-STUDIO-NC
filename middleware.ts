import { NextRequest, NextResponse } from 'next/server';
import { ADMIN_COOKIE, isValidAdminToken } from '@/lib/admin-auth';

export async function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;
  const host = (req.headers.get('host') ?? '').toLowerCase();
  const isGratitud = host === 'gratitud.shop' || host === 'www.gratitud.shop';
  const adminEnabled = process.env.ADMIN_ENABLED === 'true';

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
        const isValid = await isValidAdminToken(
          token,
          process.env.ADMIN_SESSION_SECRET,
          process.env.ADMIN_USER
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

  return NextResponse.next();
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico|assets|.*\\..*).*)'],
};
