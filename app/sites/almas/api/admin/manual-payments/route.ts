import {NextResponse} from 'next/server';
import {database} from '@/lib/almas/db';
import {getSession} from '@/lib/almas/session';
import {randomBytes, createHash} from 'node:crypto';
import {sendEmail} from '@/lib/almas/email';

export const runtime = 'nodejs';

export async function POST(request: Request) {
  const user = await getSession();
  if (!user) return NextResponse.json({error: 'No autorizado.'}, {status: 401});
  if (!['owner', 'admin', 'docente'].includes(user.role)) {
    return NextResponse.json({error: 'Sin permiso.'}, {status: 403});
  }

  let input: Record<string, unknown>;
  try {
    const body = await request.json();
    if (!body || typeof body !== 'object' || Array.isArray(body)) throw new Error();
    input = body;
  } catch {
    return NextResponse.json({error: 'Datos inválidos.'}, {status: 400});
  }

  const fullName = typeof input.fullName === 'string' ? input.fullName.trim() : '';
  const email = typeof input.email === 'string' ? input.email.trim() : input.email == null ? '' : null;
  const phone = typeof input.phone === 'string' ? input.phone.trim() : input.phone == null ? '' : null;
  const method = typeof input.method === 'string' ? input.method.trim() : '';
  const valid = fullName.length > 0 && fullName.length <= 160
    && email !== null && email.length <= 254 && (!email || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
    && phone !== null && phone.length <= 80
    && typeof input.plan === 'string' && ['session', 'half', 'full'].includes(input.plan)
    && typeof input.amountCop === 'number' && Number.isInteger(input.amountCop)
    && input.amountCop > 0 && input.amountCop <= 21_474_836
    && method.length > 0 && method.length <= 80
    && input.verified === true && typeof input.testMode === 'boolean';
  if (!valid) return NextResponse.json({error: 'Revisa los datos y confirma la verificación.'}, {status: 400});

  if (input.testMode) return NextResponse.json({ok: true, testMode: true, welcomeUrl: null, whatsappMessage: null, emailStatus: 'not_configured'});
  if (typeof input.idempotencyKey !== 'string' || !/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(input.idempotencyKey)) {
    return NextResponse.json({error: 'La clave de la solicitud no es válida.'}, {status: 400});
  }
  const fingerprint = createHash('sha256').update(JSON.stringify([fullName, email || null, phone || null, input.plan, input.amountCop, method, user.id])).digest('hex');

  let base: URL;
  try {
    base = new URL(process.env.ALMAS_APP_URL || '');
    if (!['https:', 'http:'].includes(base.protocol) || base.username || base.password || base.pathname !== '/' || base.search || base.hash) throw new Error();
    if (base.protocol !== 'https:' && base.hostname !== 'localhost') throw new Error();
  } catch {
    return NextResponse.json({error: 'APP_URL no está configurada correctamente.'}, {status: 503});
  }
  const token = randomBytes(32).toString('base64url');
  const hash = createHash('sha256').update(token).digest('hex');
  const welcome = new URL('/bienvenida', base);
  welcome.searchParams.set('token', token);
  const welcomeUrl = welcome.toString();

  let id: string;
  try {
    const {rows} = await database().query<{id: string}>(
      `with payment as (insert into manual_payments
       (full_name, email, phone, plan, amount_in_cents, method, status, verified_by, verified_user_id, verified_at, idempotency_key, request_fingerprint)
       values ($1, $2, $3, $4, $5, $6, 'APPROVED', $7::text, $7::text::bigint, now(), $9::uuid, $10)
       on conflict (idempotency_key) do nothing
       returning id), token as (
       insert into manual_welcome_tokens (manual_payment_id, token_hash, expires_at)
       select id, $8, now() + interval '30 days' from payment returning manual_payment_id)
       select manual_payment_id as id from token`,
      [fullName, email || null, phone || null, input.plan, (input.amountCop as number) * 100, method, user.id, hash, input.idempotencyKey, fingerprint],
    );
    if (!rows.length) {
      const existing = await database().query<{id: string; fingerprint: string}>(
        'select id, request_fingerprint as fingerprint from manual_payments where idempotency_key = $1::uuid',
        [input.idempotencyKey],
      );
      if (!existing.rows[0]) throw new Error('Registro no disponible');
      if (existing.rows[0].fingerprint !== fingerprint) {
        return NextResponse.json({error: 'Esta solicitud ya se usó con otros datos. Revisa la inscripción antes de iniciar una nueva.'}, {status: 409, headers: {'Cache-Control': 'no-store'}});
      }
      return NextResponse.json({ok: true, testMode: false, id: existing.rows[0].id, replay: true, welcomeUrl: null, whatsappMessage: null, message: 'La inscripción ya existe. El enlace original no se puede recuperar aquí; solicita su regeneración antes de compartirlo.'}, {headers: {'Cache-Control': 'no-store'}});
    }
    id = rows[0].id;
  } catch {
    return NextResponse.json({error: 'No se pudo registrar la inscripción.'}, {status: 503});
  }

  let emailStatus = 'not_configured';
  if (email && process.env.ALMAS_RESEND_API_KEY && process.env.ALMAS_RESEND_FROM) {
    const sent = await sendEmail({to: email, subject: 'Bienvenido a Magia I', html: `<p>Tu inscripción a Magia I está confirmada.</p><p><a href="${welcomeUrl}">Abrir mi bienvenida</a></p>`});
    emailStatus = sent ? 'accepted' : 'failed';
    try {
      await database().query('update manual_welcome_tokens set email_status = $1 where token_hash = $2', [emailStatus, hash]);
    } catch {
      // El registro ya existe; no repetir la inscripción por un fallo de auditoría.
      emailStatus = 'status_not_saved';
    }
  }
  const greetingName = fullName.replace(/[\p{C}\s]+/gu, ' ').trim();
  return NextResponse.json({ok: true, testMode: false, id, welcomeUrl, whatsappMessage: `Hola ${greetingName || 'hola'}, tu inscripción a Magia I está confirmada. Aquí está tu bienvenida personal: ${welcomeUrl}`, emailStatus}, {status: 201, headers: {'Cache-Control': 'no-store', 'Referrer-Policy': 'no-referrer'}});
}
