import { neon } from '@neondatabase/serverless';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

export async function GET() {
  const url = process.env.DATABASE_URL;
  if (!url) {
    return Response.json({ ok: false, reason: 'database_not_configured' }, { status: 503 });
  }

  try {
    const sql = neon(url);
    const rows = (await sql`select 1 as ok`) as Array<{ ok: number }>;
    const ok = rows[0]?.ok === 1;
    return Response.json({ ok }, { status: ok ? 200 : 503 });
  } catch {
    return Response.json({ ok: false, reason: 'database_unreachable' }, { status: 503 });
  }
}
