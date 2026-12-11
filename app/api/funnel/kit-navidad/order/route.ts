import { listPublishedProducts } from '@/lib/products';
import { KIT_NAVIDAD } from '@/lib/data/kit-navidad';
import {
  buildQuoteMessage,
  formatCopFromCents,
  quoteKit,
} from '@/lib/funnel/kit-offer';
import { pricesFromProducts, readSelection } from '@/lib/funnel/selection';
import {
  createKitOrder,
  generateOrderCode,
  type KitOrderRecord,
} from '@/lib/funnel/orders';
import { buildWhatsAppUrl } from '@/lib/links';
import { sendKitOrderEmail } from '@/lib/email/gratitud';

export const dynamic = 'force-dynamic';
export const runtime = 'nodejs';

const INCLUDED_SLUG = 'ancestros-blend';
const FALLBACK_INCLUDED_CENTS = 4_500_000;
const PICKUP_ADDRESS = 'Cra. 82 #23D-23, Modelia, Bogotá';

type Body = Record<string, unknown>;

function readText(value: unknown, max: number): string {
  return typeof value === 'string' ? value.trim().slice(0, max) : '';
}

function isEmail(value: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value);
}

export async function POST(request: Request) {
  const origin = request.headers.get('origin');
  if (origin && origin !== new URL(request.url).origin) {
    return Response.json({ error: 'Origen no permitido.' }, { status: 403 });
  }

  let body: Body;
  try {
    const raw = await request.text();
    if (raw.length > 20_000) throw new Error('too large');
    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object') throw new Error('bad body');
    body = parsed as Body;
  } catch {
    return Response.json({ error: 'Solicitud no válida.' }, { status: 400 });
  }

  const selection = readSelection(body);
  if (!selection) {
    return Response.json({ error: 'Selección no válida.' }, { status: 400 });
  }

  const customerName = readText(body.name, 120);
  const customerPhone = readText(body.phone, 40);
  const customerEmail = readText(body.email, 160);
  const note = readText(body.note, 500);
  const fulfillment = body.fulfillment === 'pickup' ? 'pickup' : 'shipping';
  const paymentMethod = 'whatsapp' as const;
  const grindLabel = body.grind === 'espresso' ? 'Molido' : 'En grano';
  const upsellGrindLabel = body.upsellGrind === 'espresso'
    ? 'Molido'
    : body.upsellGrind === 'grano'
      ? 'En grano'
      : undefined;
  const abVariant = body.abVariant === 'b' ? 'b' : body.abVariant === 'a' ? 'a' : undefined;

  const city = fulfillment === 'pickup' ? 'Bogotá' : readText(body.city, 120);
  const address = fulfillment === 'pickup' ? PICKUP_ADDRESS : readText(body.address, 240);

  if (customerName.length < 2) {
    return Response.json({ error: 'Escribe tu nombre.' }, { status: 400 });
  }
  if (customerPhone.replace(/\D/g, '').length < 7) {
    return Response.json({ error: 'Escribe un teléfono válido.' }, { status: 400 });
  }
  if (customerEmail && !isEmail(customerEmail)) {
    return Response.json({ error: 'Revisa el correo.' }, { status: 400 });
  }
  if (fulfillment === 'shipping' && (city.length < 2 || address.length < 6)) {
    return Response.json({ error: 'Completa ciudad y dirección.' }, { status: 400 });
  }

  const products = await listPublishedProducts();
  const prices = pricesFromProducts(products);
  const quote = quoteKit(selection, {
    kitPriceCents: KIT_NAVIDAD.priceCents,
    includedCoffeeCents: prices.get(INCLUDED_SLUG)?.priceCents ?? FALLBACK_INCLUDED_CENTS,
    includedCoffeeSlug: INCLUDED_SLUG,
    prices,
  });

  const orderCode = generateOrderCode();
  const message = buildQuoteMessage(quote, {
    fulfillment,
    city,
    address,
    grindLabel,
    extraNote: note,
    extraGrindLabel: selection.upsellSlug ? upsellGrindLabel : undefined,
    orderCode,
  });
  const whatsappUrl = buildWhatsAppUrl(message);

  let order: KitOrderRecord;
  try {
    order = await createKitOrder({
      code: orderCode,
      quote,
      fulfillment,
      city,
      address,
      grindLabel,
      upsellGrindLabel: selection.upsellSlug ? upsellGrindLabel : undefined,
      note,
      customerName,
      customerPhone,
      customerEmail,
      paymentMethod,
      abVariant,
      upsellAccepted: Boolean(selection.upsellSlug),
    });
  } catch {
    return Response.json({ error: 'No pudimos guardar el pedido. Intenta de nuevo.' }, { status: 500 });
  }

  await sendKitOrderEmail({
    orderCode: order.code,
    quote,
    customerName,
    customerPhone,
    customerEmail,
    fulfillment,
    city,
    address,
    grindLabel,
    upsellGrindLabel: selection.upsellSlug ? upsellGrindLabel : undefined,
    note,
    paymentMethod,
  });

  return Response.json({ order, whatsappUrl }, { headers: { 'Cache-Control': 'no-store' } });
}
