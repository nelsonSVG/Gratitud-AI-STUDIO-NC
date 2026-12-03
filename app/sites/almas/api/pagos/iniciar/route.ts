import {randomUUID} from 'node:crypto';
import {NextResponse} from 'next/server';
import {database} from '@/lib/almas/db';
import {getPlan, integritySignature} from '@/lib/almas/wompi';
import {getCourseSettings} from '@/lib/almas/settings';
import {computeCheckout, WOMPI_TARIFF} from '@/lib/almas/checkout-pricing';

export const runtime = 'nodejs';

export async function POST(request: Request) {
  const key = process.env.ALMAS_WOMPI_PUBLIC_KEY;
  const secret = process.env.ALMAS_WOMPI_INTEGRITY_SECRET;
  const origin = process.env.ALMAS_APP_URL;
  if (process.env.ALMAS_WOMPI_CHECKOUT_ENABLED !== 'true' || !key || !secret || !origin || !process.env.ALMAS_DATABASE_URL) {
    return NextResponse.json({error: 'El pago en línea aún no está disponible. Escríbele a Felipe por WhatsApp.'}, {status: 503});
  }
  const mode = process.env.ALMAS_WOMPI_ENVIRONMENT;
  if (!((mode === 'sandbox' && key.startsWith('pub_test_') && secret.startsWith('test_integrity_')) || (mode === 'production' && key.startsWith('pub_prod_') && secret.startsWith('prod_integrity_')))) {
    return NextResponse.json({error: 'El pago en línea aún no está disponible.'}, {status: 503});
  }

  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({error: 'Revisa los datos ingresados.'}, {status: 400});
  }

  const name = typeof body.name === 'string' ? body.name.trim() : '';
  const email = typeof body.email === 'string' ? body.email.trim().toLowerCase() : '';
  const planId = typeof body.plan === 'string' ? body.plan : '';
  const plan = getPlan(planId);
  if (!plan || name.length < 2 || name.length > 120 || email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json({error: 'Ingresa tu nombre, un correo válido y una opción de pago.'}, {status: 400});
  }

  const settings = await getCourseSettings();
  if (!settings || settings.wompi_enabled !== true) {
    return NextResponse.json({error: 'El pago en línea no está habilitado en este momento.'}, {status: 503});
  }
  const priceCop = planId === 'session' ? settings.session_price : planId === 'half' ? settings.half_price : settings.full_price;
  const checkout = computeCheckout(priceCop, settings.service_fee_cop);
  const amountInCents = checkout.totalCOP * 100;
  if (!Number.isInteger(amountInCents) || amountInCents <= 0) {
    return NextResponse.json({error: 'El precio no está configurado.'}, {status: 503});
  }

  const reference = `magia-${randomUUID()}`;
  try {
    const redirectUrl = new URL('/pago/resultado', origin);
    redirectUrl.searchParams.set('ref', reference);
    await database().query(
      'INSERT INTO course_payment_attempts (reference,full_name,email,plan,amount_in_cents,base_price_in_cents,service_fee_in_cents,tariff_version) VALUES ($1,$2,$3,$4,$5,$6,$7,$8)',
      [reference, name, email, planId, amountInCents, checkout.baseCOP * 100, checkout.serviceCOP * 100, WOMPI_TARIFF.version],
    );
    const params = new URLSearchParams({
      'public-key': key,
      currency: 'COP',
      'amount-in-cents': String(amountInCents),
      reference,
      'signature:integrity': integritySignature(reference, amountInCents, 'COP', secret),
      'redirect-url': redirectUrl.toString(),
      'customer-data:email': email,
      'customer-data:full-name': name,
    });
    return NextResponse.json({
      url: `https://checkout.wompi.co/p/?${params}`,
      planId,
      baseCOP: checkout.baseCOP,
      serviceCOP: checkout.serviceCOP,
      totalCOP: checkout.totalCOP,
    }, {headers: {'Cache-Control': 'no-store'}});
  } catch {
    return NextResponse.json({error: 'No pudimos iniciar el pago. Inténtalo de nuevo o contacta a Felipe.'}, {status: 503});
  }
}
