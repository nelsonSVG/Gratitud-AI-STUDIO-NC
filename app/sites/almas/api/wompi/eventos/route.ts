import {database} from '@/lib/almas/db';
import {verifyEvent} from '@/lib/almas/wompi';
import {sendEmail} from '@/lib/almas/email';
import {welcomeEmail} from '@/lib/almas/email-templates';
import {getCourseSettings} from '@/lib/almas/settings';

export const runtime = 'nodejs';

export async function POST(request: Request) {
  const secret = process.env.ALMAS_WOMPI_EVENTS_SECRET;
  const privateKey = process.env.ALMAS_WOMPI_PRIVATE_KEY;
  const mode = process.env.ALMAS_WOMPI_ENVIRONMENT;
  if (
    !secret ||
    !privateKey ||
    !process.env.ALMAS_DATABASE_URL ||
    !(
      (mode === 'sandbox' && privateKey.startsWith('prv_test_') && secret.startsWith('test_events_')) ||
      (mode === 'production' && privateKey.startsWith('prv_prod_') && secret.startsWith('prod_events_'))
    )
  ) {
    return new Response('No disponible', {status: 503});
  }

  let event;
  try {
    event = await request.json();
  } catch {
    return new Response('Evento inválido', {status: 400});
  }
  if (!verifyEvent(event, secret)) return new Response('Firma inválida', {status: 401});
  if (event.event !== 'transaction.updated') return new Response('OK');
  if (event.environment !== (mode === 'production' ? 'prod' : 'test')) {
    return new Response('Entorno incorrecto', {status: 400});
  }

  const transactionId = event?.data?.transaction?.id;
  if (typeof transactionId !== 'string' || !/^[a-zA-Z0-9_-]{1,100}$/.test(transactionId)) {
    return new Response('Evento inválido', {status: 400});
  }

  try {
    const base = mode === 'production' ? 'https://production.wompi.co/v1' : 'https://sandbox.wompi.co/v1';
    const response = await fetch(`${base}/transactions/${encodeURIComponent(transactionId)}`, {
      headers: {Authorization: `Bearer ${privateKey}`},
      cache: 'no-store',
    });
    if (!response.ok) return new Response('Consulta no disponible', {status: 503});
    const {data: tx} = await response.json();
    if (
      !tx ||
      tx.id !== transactionId ||
      typeof tx.reference !== 'string' ||
      !['APPROVED', 'DECLINED', 'ERROR', 'VOIDED', 'PENDING'].includes(tx.status) ||
      tx.currency !== 'COP' ||
      !Number.isInteger(tx.amount_in_cents)
    ) {
      return new Response('Transacción inválida', {status: 400});
    }

    const updated = await database().query(
      `UPDATE course_payment_attempts SET status=$1, wompi_transaction_id=$2, updated_at=now()
       WHERE reference=$3 AND amount_in_cents=$4 AND currency=$5
         AND (wompi_transaction_id IS NULL OR wompi_transaction_id=$2)
         AND (status='PENDING' OR (status=$1 AND wompi_transaction_id IS DISTINCT FROM $2) OR ($1='VOIDED' AND status='APPROVED'))`,
      [tx.status, tx.id, tx.reference, tx.amount_in_cents, tx.currency],
    );
    if (!updated.rowCount) console.warn('Evento Wompi sin cambio aplicable', tx.reference);

    if (updated.rowCount && tx.status === 'APPROVED') {
      let row: {full_name: string; email: string; plan: string; email_sent_at: Date | null} | undefined;
      try {
        const {rows} = await database().query<{
          full_name: string;
          email: string;
          plan: string;
          email_sent_at: Date | null;
        }>('select full_name, email, plan, email_sent_at from course_payment_attempts where reference = $1', [
          tx.reference,
        ]);
        row = rows[0];
      } catch {
        console.error('No se pudo leer la inscripción para la bienvenida');
      }
      if (row) {
        try {
          if (!row.email_sent_at) {
            const settings = await getCourseSettings();
            const siteUrl = process.env.ALMAS_APP_URL || 'https://almasengratitud.com';
            const groupUrl = settings?.whatsapp_group_url?.trim() || process.env.ALMAS_WHATSAPP_GROUP_URL || undefined;
            const {subject, html} = welcomeEmail({
              name: row.full_name,
              plan: row.plan,
              groupUrl,
              startDate: settings?.start_date,
              timeLabel: settings?.time_label,
              siteUrl,
            });
            const sent = await sendEmail({to: row.email, subject, html});
            if (sent) {
              await database().query('update course_payment_attempts set email_sent_at = now() where reference = $1', [
                tx.reference,
              ]);
            }
          }
        } catch {
          console.error('No se pudo enviar el correo de bienvenida');
        }
      }
    }

    return new Response('OK');
  } catch {
    return new Response('No disponible', {status: 503});
  }
}
