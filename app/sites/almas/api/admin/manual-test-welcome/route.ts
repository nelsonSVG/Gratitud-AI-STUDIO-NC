import {createHash, randomBytes} from 'node:crypto';
import {NextResponse} from 'next/server';
import {database} from '@/lib/almas/db';
import {getSession} from '@/lib/almas/session';
import {sendEmail} from '@/lib/almas/email';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';
const headers = {'Cache-Control': 'no-store, private', 'Referrer-Policy': 'no-referrer', 'X-Content-Type-Options': 'nosniff'};
const reply = (body: object, status: number) => NextResponse.json(body, {status, headers});
const DAILY_LIMIT = 10;

function trustedOrigins(): Set<string> | null {
  let base: URL;
  try {
    base = new URL(process.env.ALMAS_APP_URL || '');
    if (!['https:', 'http:'].includes(base.protocol) || (base.protocol !== 'https:' && base.hostname !== 'localhost') || base.username || base.password || base.pathname !== '/' || base.search || base.hash) throw new Error();
  } catch {
    return null;
  }
  const origins = new Set([base.origin, 'https://almasengratitud.svgvisual.com']);
  for (const item of (process.env.ALMAS_MANUAL_RECOVERY_TRUSTED_ORIGINS || '').split(',').map(value => value.trim()).filter(Boolean)) {
    try {
      const origin = new URL(item);
      if (origin.protocol !== 'https:' || origin.username || origin.password || origin.pathname !== '/' || origin.search || origin.hash || item !== origin.origin) throw new Error();
      origins.add(origin.origin);
    } catch {
      return null;
    }
  }
  return origins;
}

export async function POST(request: Request) {
  const user = await getSession();
  if (!user) return reply({error: 'No autorizado.'}, 401);
  if (!['owner', 'admin', 'docente'].includes(user.role)) return reply({error: 'Sin permiso.'}, 403);

  const origins = trustedOrigins();
  if (!origins) return reply({error: 'APP_URL no está configurada correctamente.'}, 503);
  if (!origins.has(request.headers.get('origin') || '') || request.headers.get('sec-fetch-site') === 'cross-site') {
    return reply({error: 'Origen no permitido.'}, 403);
  }

  let input: Record<string, unknown>;
  try {
    const body = await request.json();
    if (!body || typeof body !== 'object' || Array.isArray(body)) throw new Error();
    input = body;
  } catch {
    return reply({error: 'Datos inválidos.'}, 400);
  }

  const recipientName = typeof input.recipientName === 'string' ? input.recipientName.replace(/[\p{C}]+/gu, ' ').trim().slice(0, 80) : '';
  const recipientEmail = typeof input.recipientEmail === 'string' ? input.recipientEmail.trim().toLowerCase() : '';
  const plan = typeof input.plan === 'string' ? input.plan : '';
  const includeGroup = input.includeGroup === true;
  const confirmed = input.confirmed === true;
  const idempotencyKey = input.idempotencyKey;
  const valid = recipientEmail.length > 0 && recipientEmail.length <= 254 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(recipientEmail)
    && recipientName.length <= 80
    && typeof input.plan === 'string' && ['session', 'half', 'full'].includes(plan)
    && (input.includeGroup === true || input.includeGroup === false)
    && confirmed
    && typeof idempotencyKey === 'string' && /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(idempotencyKey);
  if (!valid) return reply({error: 'Revisa los datos de la prueba y su confirmación.'}, 400);

  const quota = await database().query<{count: number}>(
    "select count(*)::int as count from manual_test_welcome where created_by = $1 and created_at > now() - interval '24 hours'",
    [user.id],
  );
  if ((quota.rows[0]?.count ?? 0) >= DAILY_LIMIT) {
    return reply({error: 'Alcanzaste el límite diario de pruebas de bienvenida.'}, 429);
  }

  const token = randomBytes(32).toString('base64url');
  const hash = createHash('sha256').update(token).digest('hex');
  let inserted: {recipient_email: string} | undefined;
  try {
    const {rows} = await database().query<{recipient_email: string}>(
      `insert into manual_test_welcome
       (created_by, recipient_email, recipient_name, plan, include_group, idempotency_key, token_hash, expires_at)
       values ($1, $2, $3, $4, $5, $6, $7, now() + interval '7 days')
       on conflict (idempotency_key) do nothing returning recipient_email`,
      [user.id, recipientEmail, recipientName || 'Prueba', plan, includeGroup, idempotencyKey, hash],
    );
    inserted = rows[0];
  } catch {
    return reply({error: 'No se pudo crear la prueba.'}, 503);
  }
  if (!inserted) {
    return reply({ok: true, replay: true, welcomeUrl: null, emailStatus: 'not_sent', message: 'Esta prueba ya se procesó. Crea una nueva para generar otro enlace.'}, 200);
  }

  let base: URL;
  try {
    base = new URL(process.env.ALMAS_APP_URL || '');
  } catch {
    return reply({error: 'APP_URL no está configurada correctamente.'}, 503);
  }
  const welcome = new URL('/bienvenida-prueba', base);
  welcome.searchParams.set('token', token);
  const welcomeUrl = welcome.toString();

  let emailStatus = 'not_configured';
  if (process.env.ALMAS_RESEND_API_KEY && process.env.ALMAS_RESEND_FROM) {
    const {subject, html} = {
      subject: '[PRUEBA] Bienvenida a Magia I — sin inscripción real',
      html: `<p>Este es un <strong>envío de prueba</strong> del panel de Magia I. No corresponde a una inscripción real.</p><p><a href="${welcomeUrl}">Abrir la bienvenida de prueba</a></p><p>El enlace vence en 7 días y la página indica que es una vista de prueba.</p>`,
    };
    const sent = await sendEmail({to: recipientEmail, subject, html});
    emailStatus = sent ? 'accepted' : 'failed';
    try {
      await database().query('update manual_test_welcome set email_status = $1 where token_hash = $2', [emailStatus, hash]);
    } catch {
      emailStatus = 'status_not_saved';
    }
  }

  return NextResponse.json({ok: true, welcomeUrl, emailStatus, expiresDays: 7}, {status: 201, headers: {...headers}});
}
