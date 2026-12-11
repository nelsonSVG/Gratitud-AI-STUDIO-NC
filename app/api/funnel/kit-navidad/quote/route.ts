import { listPublishedProducts } from '@/lib/products';
import { KIT_NAVIDAD } from '@/lib/data/kit-navidad';
import { quoteKit } from '@/lib/funnel/kit-offer';
import { pricesFromProducts, readSelection } from '@/lib/funnel/selection';
import { FUNNEL_DEFAULT_CONFIG, getActiveConfig } from '@/lib/funnel/store';

export const dynamic = 'force-dynamic';
export const runtime = 'nodejs';

const INCLUDED_SLUG = 'ancestros-blend';
const FALLBACK_INCLUDED_CENTS = 4_500_000;

export async function POST(request: Request) {
  const origin = request.headers.get('origin');
  if (origin && origin !== new URL(request.url).origin) {
    return Response.json({ error: 'Origen no permitido.' }, { status: 403 });
  }

  let body: unknown;
  try {
    const text = await request.text();
    if (text.length > 8000) throw new Error('too large');
    body = JSON.parse(text);
  } catch {
    return Response.json({ error: 'Solicitud no válida.' }, { status: 400 });
  }

  const selection = readSelection(body);
  if (!selection) {
    return Response.json({ error: 'Selección no válida.' }, { status: 400 });
  }

  const products = await listPublishedProducts();
  const prices = pricesFromProducts(products);
  const config = (await getActiveConfig('kit-navidad')) ?? FUNNEL_DEFAULT_CONFIG;

  // Los límites los define el servidor: el navegador solo propone cantidades.
  const quote = quoteKit(selection, {
    kitPriceCents: KIT_NAVIDAD.priceCents,
    includedCoffeeCents: prices.get(INCLUDED_SLUG)?.priceCents ?? FALLBACK_INCLUDED_CENTS,
    includedCoffeeSlug: INCLUDED_SLUG,
    prices,
    maxQuantity: config.limits.maxQuantity,
    maxExtras: config.limits.maxExtrasPerCoffee,
  });

  return Response.json({ quote }, { headers: { 'Cache-Control': 'no-store' } });
}
