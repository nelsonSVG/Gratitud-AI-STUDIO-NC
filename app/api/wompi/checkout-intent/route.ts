import { NextRequest, NextResponse } from 'next/server';
import { OrderBagItem, buildBagOrderWhatsAppUrl } from '@/lib/commerce';
import { buildWompiCheckoutDraft } from '@/lib/wompi';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const rawItems: unknown = body?.items;

    if (!Array.isArray(rawItems) || rawItems.length === 0) {
      return NextResponse.json(
        { error: 'Incluye al menos un producto para preparar la intención de pedido.' },
        { status: 400 }
      );
    }

    const items = rawItems as OrderBagItem[];
    const draft = buildWompiCheckoutDraft(items, {
      // Client amounts are not authoritative. Persist catalog prices and orders before enabling payments.
      amountInCents: null,
      redirectUrl: typeof body?.redirectUrl === 'string' ? body.redirectUrl : '/cafes',
      environment: process.env.WOMPI_ENV === 'production' ? 'production' : 'sandbox',
    });

    const whatsappFallbackUrl = buildBagOrderWhatsAppUrl(
      items,
      typeof body?.customerNote === 'string' ? body.customerNote : undefined
    );

    return NextResponse.json(
      {
        mode: 'whatsapp_confirmation',
        wompiReady: false,
        draft,
        whatsappFallbackUrl,
        message:
          'Precios y existencias en confirmación comercial; continúa tu solicitud directamente por WhatsApp con Felipe.',
      },
      { status: 200 }
    );
  } catch {
    return NextResponse.json(
      { error: 'No fue posible preparar la intención de pedido.' },
      { status: 400 }
    );
  }
}
