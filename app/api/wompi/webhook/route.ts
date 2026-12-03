import { NextRequest, NextResponse } from 'next/server';
import { WompiWebhookEventPayload, verifyWompiWebhookChecksum } from '@/lib/wompi';

/**
 * Webhook receptor para eventos transaccionales de Wompi (transaction.updated).
 * Verifica la firma criptográfica SHA-256 mediante WOMPI_EVENTS_SECRET
 * antes de conciliar órdenes e inventario en base de datos.
 */
export async function POST(req: NextRequest) {
  const eventsSecret = process.env.WOMPI_EVENTS_SECRET;
  if (!eventsSecret) {
    return NextResponse.json(
      {
        received: false,
        configured: false,
        message: 'WOMPI_EVENTS_SECRET no configurado en este entorno.',
      },
      { status: 503 }
    );
  }

  try {
    const payload = (await req.json()) as WompiWebhookEventPayload;
    const isValid = verifyWompiWebhookChecksum(payload, eventsSecret);
    if (!isValid) {
      return NextResponse.json(
        { received: false, error: 'Firma checksum de Wompi inválida.' },
        { status: 401 }
      );
    }

    const tx = payload.data?.transaction;
    return NextResponse.json({
      received: true,
      event: payload.event,
      reference: tx?.reference ?? null,
      status: tx?.status ?? null,
      persisted: false,
    });
  } catch {
    return NextResponse.json(
      { received: false, error: 'Payload de evento Wompi inválido.' },
      { status: 400 }
    );
  }
}
