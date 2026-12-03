import {NextResponse} from 'next/server';
import {database} from '@/lib/almas/db';
import {ARCANOS_2027} from '@/lib/almas/arcanos-data';
import {arcanoReadingEmail} from '@/lib/almas/email-templates';
import {sendEmail} from '@/lib/almas/email';

export const runtime = 'nodejs';

const WINDOW_MS = 10 * 60 * 1000;
const MAX_ATTEMPTS = 12;
const attempts = new Map<string, {count: number; reset: number}>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const entry = attempts.get(ip);
  if (!entry || entry.reset < now) {
    attempts.set(ip, {count: 1, reset: now + WINDOW_MS});
    return false;
  }
  entry.count += 1;
  return entry.count > MAX_ATTEMPTS;
}

export async function POST(request: Request) {
  const ip = request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 'desconocida';
  if (isRateLimited(ip)) {
    return NextResponse.json({error: 'Demasiados envíos. Inténtalo más tarde.'}, {status: 429});
  }

  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({error: 'Datos inválidos.'}, {status: 400});
  }

  const email = typeof body.email === 'string' ? body.email.trim().toLowerCase() : '';
  const fullName = typeof body.full_name === 'string' ? body.full_name.trim().slice(0, 120) || null : null;
  const phone = typeof body.phone === 'string' ? body.phone.trim().slice(0, 30) || null : null;
  const arcanoNumber = Number(body.arcano_number);
  const source = typeof body.source === 'string' ? body.source.trim().slice(0, 80) : 'arcano-2027';
  const consent = body.consent_marketing === true;

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 254) {
    return NextResponse.json({error: 'Escribe un correo válido.'}, {status: 400});
  }

  const guideNumber = arcanoNumber === 22 ? 0 : arcanoNumber;
  const arcano =
    Number.isInteger(arcanoNumber) && arcanoNumber >= 0 && arcanoNumber <= 22
      ? ARCANOS_2027.find((item) => item.guideNumber === guideNumber)
      : undefined;
  if (!arcano) {
    return NextResponse.json({error: 'No pudimos identificar tu arcano.'}, {status: 400});
  }

  try {
    await database().query(
      `insert into leads_arcano (full_name, email, phone, arcano_number, arcano_name, source, consent_marketing)
       values ($1,$2,$3,$4,$5,$6,$7)
       on conflict (lower(email), arcano_number) do update set
         full_name = coalesce(excluded.full_name, leads_arcano.full_name),
         phone = coalesce(excluded.phone, leads_arcano.phone),
         consent_marketing = leads_arcano.consent_marketing or excluded.consent_marketing`,
      [fullName, email, phone, arcanoNumber, arcano.name, source, consent],
    );

    const siteUrl = process.env.ALMAS_APP_URL || 'https://almasengratitud.com';
    const {subject, html} = arcanoReadingEmail(arcano, siteUrl);
    const emailSent = await sendEmail({to: email, subject, html});
    return NextResponse.json({ok: true, emailSent});
  } catch {
    return NextResponse.json({error: 'No pudimos guardar tus datos. Inténtalo de nuevo.'}, {status: 503});
  }
}
