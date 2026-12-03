import {NextResponse} from 'next/server';
import {database} from '@/lib/almas/db';
import {getSession} from '@/lib/almas/session';
import {canEditSettings} from '@/lib/almas/user-auth';

export const runtime = 'nodejs';

const SELECT = "select session_price, half_price, full_price, to_char(start_date,'YYYY-MM-DD') as start_date, time_label, whatsapp, bre_b_key, whatsapp_group_url, wompi_enabled, service_fee_cop from course_settings where id = 1";

export async function GET() {
  const user = await getSession();
  if (!user) return NextResponse.json({error: 'No autorizado.'}, {status: 401});
  if (!canEditSettings(user.role)) return NextResponse.json({error: 'Sin permiso.'}, {status: 403});
  const {rows} = await database().query(SELECT);
  return NextResponse.json(rows[0] ?? null, {headers: {'Cache-Control': 'private, no-store'}});
}

export async function PUT(request: Request) {
  const user = await getSession();
  if (!user) return NextResponse.json({error: 'No autorizado.'}, {status: 401});
  if (!canEditSettings(user.role)) return NextResponse.json({error: 'Sin permiso.'}, {status: 403});
  if (request.headers.get('origin') !== new URL(request.url).origin) {
    return NextResponse.json({error: 'Origen no autorizado.'}, {status: 403});
  }
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({error: 'Datos inválidos.'}, {status: 400});
  }

  const session = Number(body.session_price);
  const half = Number(body.half_price);
  const full = Number(body.full_price);
  const pricesValid = [session, half, full].every((value) => Number.isInteger(value) && value >= 0 && value <= 100_000_000);
  const startDate = typeof body.start_date === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(body.start_date) ? body.start_date : '';
  const timeLabel = typeof body.time_label === 'string' ? body.time_label.trim().slice(0, 80) : '';
  const whatsapp = typeof body.whatsapp === 'string' ? body.whatsapp.trim().slice(0, 80) : '';
  const breB = typeof body.bre_b_key === 'string' ? body.bre_b_key.trim().slice(0, 120) : '';
  const groupUrl = typeof body.whatsapp_group_url === 'string' ? body.whatsapp_group_url.trim().slice(0, 300) : '';
  const serviceFee = Number(body.service_fee_cop);
  const serviceFeeValid = Number.isInteger(serviceFee) && serviceFee >= 0 && serviceFee <= 1_000_000;

  if (!pricesValid || !startDate || !timeLabel || !whatsapp || !breB || !serviceFeeValid) {
    return NextResponse.json({error: 'Revisa precios, fecha, hora, WhatsApp, llave Bre-B y cargo de servicio.'}, {status: 400});
  }

  await database().query(
    'update course_settings set session_price=$1, half_price=$2, full_price=$3, start_date=$4, time_label=$5, whatsapp=$6, bre_b_key=$7, whatsapp_group_url=$8, service_fee_cop=$9, wompi_enabled=$10, updated_at=now() where id=1',
    [session, half, full, startDate, timeLabel, whatsapp, breB, groupUrl, serviceFee, body.wompi_enabled === true],
  );
  return NextResponse.json({ok: true});
}
