import { NextRequest, NextResponse } from 'next/server';
import { OrderBagItem, buildBagOrderWhatsAppUrl } from '@/lib/commerce';
import {
  buildWompiCheckoutDraft,
  computeWompiIntegritySignature,
  isWompiConfigured,
} from '@/lib/wompi';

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
    const amountInCents =
      typeof body?.amountInCents === 'number' && Number.isFinite(body.amountInCents)
        ? Math.round(body.amountInCents)
        : null;

    const draft = buildWompiCheckoutDraft(items, {
      amountInCents,
      redirectUrl: typeof body?.redirectUrl === 'string' ? body.redirectUrl : '/cafes',
      environment: process.env.WOMPI_ENV === 'production' ? 'production' : 'sandbox',
    });

    const whatsappFallbackUrl = buildBagOrderWhatsAppUrl(
      items,
      typeof body?.customerNote === 'string' ? body.customerNote : undefined
    );

    if (!isWompiConfigured() || !draft.amountInCents) {
      return NextResponse.json(
        {
          mode: 'whatsapp_confirmation',
          wompiReady: isWompiConfigured(),
          draft,
          whatsappFallbackUrl,
          message:
            'Precios y existencias en confirmación comercial; continúa tu solicitud directamente por WhatsApp con Felipe.',
        },
        { status: 200 }
      );
    }

    const integritySecret = process.env.WOMPI_INTEGRITY_SECRET ?? '';
    const integritySignature = computeWompiIntegritySignature({
      reference: draft.reference,
      amountInCents: draft.amountInCents,
      currency: draft.currency,
      integritySecret,
    });

    return NextResponse.json({
      mode: 'wompi_checkout_ready',
      wompiReady: true,
      publicKey: process.env.NEXT_PUBLIC_WOMPI_PUBLIC_KEY,
      draft: {
        ...draft,
        integritySignature,
      },
      whatsappFallbackUrl,
    });
  } catch {
    return NextResponse.json(
      { error: 'No fue posible preparar la intención de pedido.' },
      { status: 400 }
    );
  }
}
