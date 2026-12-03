import {createHash, randomBytes} from 'node:crypto';
import {NextResponse} from 'next/server';
import {database} from '@/lib/almas/db';
import {getSession} from '@/lib/almas/session';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';
const headers = {'Cache-Control': 'no-store, private', 'Referrer-Policy': 'no-referrer', 'X-Content-Type-Options': 'nosniff'};
const reply = (body: object, status: number) => NextResponse.json(body, {status, headers});

export async function POST(request: Request, context: {params: Promise<{id: string}>}) {
  const user = await getSession();
  if (!user) return reply({error: 'No autorizado.'}, 401);
  if (!['owner', 'admin', 'docente'].includes(user.role)) return reply({error: 'Sin permiso.'}, 403);

  let base: URL;
  try {
    base = new URL(process.env.ALMAS_APP_URL || '');
    if (!['https:', 'http:'].includes(base.protocol) || (base.protocol !== 'https:' && base.hostname !== 'localhost') || base.username || base.password || base.pathname !== '/' || base.search || base.hash) throw new Error();
  } catch {
    return reply({error: 'APP_URL no está configurada correctamente.'}, 503);
  }
  const trustedOrigins = new Set([base.origin, 'https://almasengratitud.svgvisual.com']);
  for (const item of (process.env.ALMAS_MANUAL_RECOVERY_TRUSTED_ORIGINS || '').split(',').map(value => value.trim()).filter(Boolean)) {
    try {
      const origin = new URL(item);
      if (origin.protocol !== 'https:' || origin.username || origin.password || origin.pathname !== '/' || origin.search || origin.hash || item !== origin.origin) throw new Error();
      trustedOrigins.add(origin.origin);
    } catch {
      return reply({error: 'Los orígenes autorizados no están configurados correctamente.'}, 503);
    }
  }
  if (!trustedOrigins.has(request.headers.get('origin') || '') || request.headers.get('sec-fetch-site') === 'cross-site') {
    return reply({error: 'Origen no permitido.'}, 403);
  }
  const {id} = await context.params;
  if (!/^[1-9]\d{0,18}$/.test(id)) return reply({error: 'Inscripción no válida.'}, 400);
  let key: unknown;
  try { key = (await request.json()).idempotencyKey; } catch { return reply({error: 'Datos inválidos.'}, 400); }
  if (typeof key !== 'string' || !/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(key)) {
    return reply({error: 'La clave de la solicitud no es válida.'}, 400);
  }

  const token = randomBytes(32).toString('base64url');
  const hash = createHash('sha256').update(token).digest('hex');
  let client;
  try {
    client = await database().connect();
    await client.query('begin');
    const payment = await client.query<{full_name: string}>(
      "select full_name from manual_payments where id = $1::bigint and status = 'APPROVED' for update", [id],
    );
    if (!payment.rows.length) {
      await client.query('rollback');
      return reply({error: 'Inscripción aprobada no encontrada.'}, 404);
    }
    const inserted = await client.query(
      `insert into manual_welcome_recoveries (idempotency_key, manual_payment_id, actor_user_id)
       values ($1::uuid, $2::bigint, $3::bigint) on conflict (idempotency_key) do nothing returning id`,
      [key, id, user.id],
    );
    if (!inserted.rows.length) {
      const existing = await client.query<{manual_payment_id: string; actor_user_id: string}>(
        'select manual_payment_id, actor_user_id from manual_welcome_recoveries where idempotency_key = $1::uuid', [key],
      );
      await client.query('rollback');
      if (String(existing.rows[0]?.manual_payment_id) !== id || String(existing.rows[0]?.actor_user_id) !== user.id) {
        return reply({error: 'La clave ya se usó para otra solicitud.'}, 409);
      }
      return reply({ok: true, replay: true, welcomeUrl: null, message: 'Esta solicitud ya se procesó. Si perdiste el enlace, inicia una nueva regeneración.'}, 200);
    }
    await client.query('update manual_welcome_tokens set revoked_at = now() where manual_payment_id = $1::bigint and revoked_at is null', [id]);
    await client.query("insert into manual_welcome_tokens (manual_payment_id, token_hash, expires_at) values ($1::bigint, $2, now() + interval '30 days')", [id, hash]);
    await client.query('commit');
    const url = new URL('/bienvenida', base);
    url.searchParams.set('token', token);
    const name = payment.rows[0].full_name.replace(/[\p{C}\s]+/gu, ' ').trim();
    return reply({ok: true, welcomeUrl: url.toString(), whatsappMessage: `Hola ${name || 'hola'}, tu inscripción a Magia I está confirmada. Aquí está tu bienvenida personal: ${url}`}, 201);
  } catch {
    if (client) { try { await client.query('rollback'); } catch { /* Conexión no disponible. */ } }
    return reply({error: 'No se pudo regenerar el enlace. Reintenta con la misma solicitud.'}, 503);
  } finally {
    client?.release();
  }
}
