import {cookies} from 'next/headers';
import {database} from './db';
import {ADMIN_COOKIE, verifyAdminToken} from './admin-auth';

export type CurrentUser = {
  id: string;
  username: string;
  email: string;
  name: string;
  role: string;
};

export async function getSession(): Promise<CurrentUser | null> {
  try {
    const store = await cookies();
    const token = store.get(ADMIN_COOKIE)?.value;
    const payload = await verifyAdminToken(token, process.env.ALMAS_ADMIN_SESSION_SECRET ?? '');
    if (!payload) return null;
    const {rows} = await database().query<CurrentUser>(
      'select id, username, email, name, role from app_users where id = $1 and active = true',
      [payload.userId],
    );
    return rows[0] ?? null;
  } catch {
    return null;
  }
}
