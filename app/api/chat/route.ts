import { createHash } from 'node:crypto';
import { NextRequest, NextResponse } from 'next/server';
import { assistantBody, assistantRateLimit, assistantSameOrigin } from '@/lib/assistant-api';
import { generateReply } from '@/lib/assistant-core';
import { assistantConfiguration, assistantKey } from '@/lib/assistant-repository';
import { productLookup, draftOrder } from '@/lib/assistant-tools';
import { listPublishedProducts } from '@/lib/products';
import { buildConciergeSystemPrompt, WHATSAPP_ESCALATION_MARKER } from '@/lib/chatbot-knowledge';
import { escalationReply, escalationUrl, scriptedReply } from '@/lib/assistant-script';
import { buildWhatsAppUrl } from '@/lib/links';

export const maxDuration = 60;
const fallbackWhatsappUrl = buildWhatsAppUrl('Hola, quisiera atención directa desde el asistente.');

export async function POST(req: NextRequest) {
  const response = (data: unknown, status = 200) =>
    NextResponse.json(data, { status, headers: { 'Cache-Control': 'no-store' } });

  if (!assistantSameOrigin(req)) return response({ error: 'Origen no permitido.' }, 403);

  // Hash the transient network discriminator; no addresses or conversation text are persisted.
  const discriminator = createHash('sha256')
    .update(req.headers.get('x-forwarded-for')?.split(',')[0] ?? 'anonymous')
    .digest('hex');
  if (!assistantRateLimit(`chat:${discriminator}`, 15)) {
    return response({ error: 'Espera un minuto antes de continuar.' }, 429);
  }

  const brand = req.headers.get('x-gratitud-site') === 'almas' ? 'almas' : 'gratitud';

  try {
    const body = await assistantBody(req);

    let products: Awaited<ReturnType<typeof listPublishedProducts>> = [];
    try {
      products = await listPublishedProducts();
    } catch {
      products = [];
    }

    // Explicit deterministic tools, not model-selected actions. Order proposals never send messages.
    if (body.action === 'products') {
      return response({
        products: productLookup(products, typeof body.query === 'string' ? body.query.slice(0, 120) : ''),
      });
    }
    if (body.action === 'draft_order') return response({ draft: draftOrder(products, body.items) });
    if (body.action !== undefined) return response({ error: 'Acción no válida.' }, 400);

    if (!Array.isArray(body.messages) || body.messages.length < 1 || body.messages.length > 12) {
      return response({ error: 'Envía entre uno y doce mensajes.' }, 400);
    }

    const messages: { role: 'user' | 'model'; text: string }[] = [];
    for (const item of body.messages) {
      if (
        !item ||
        !['user', 'model'].includes(item.role) ||
        typeof item.text !== 'string' ||
        !item.text.trim() ||
        item.text.length > 1200
      ) {
        return response({ error: 'Mensaje no válido.' }, 400);
      }
      messages.push({ role: item.role, text: item.text.trim() });
    }

    const lastUser = [...messages].reverse().find((message) => message.role === 'user');
    if (!lastUser) return response({ error: 'Falta tu pregunta.' }, 400);

    // 1. Respuesta guionada con datos confirmados. No depende del modelo.
    const scripted = scriptedReply(brand, lastUser.text);
    if (scripted) {
      return response({
        reply: scripted.text,
        showWhatsAppCta: Boolean(scripted.whatsapp),
        whatsappUrl: escalationUrl(brand, lastUser.text),
        source: 'script',
      });
    }

    // 2. Modelo, solo si la marca tiene proveedor, llave y modelo configurados.
    try {
      const config = await assistantConfiguration(brand);
      const key = await assistantKey(config.provider);
      const system = buildConciergeSystemPrompt(brand, productLookup(products, ''));
      const raw = await generateReply(config.provider, key, config.model, system, messages);

      return response({
        reply: raw.replaceAll(WHATSAPP_ESCALATION_MARKER, '').trim(),
        showWhatsAppCta: raw.includes(WHATSAPP_ESCALATION_MARKER),
        whatsappUrl: fallbackWhatsappUrl,
        source: 'model',
      });
    } catch {
      // 3. Sin modelo o con el proveedor caído: se escala a WhatsApp, nunca "no disponible".
      const fallback = escalationReply(brand);
      return response({
        reply: fallback.text,
        showWhatsAppCta: true,
        whatsappUrl: escalationUrl(brand, lastUser.text),
        source: 'escalation',
      });
    }
  } catch (error) {
    if (
      error instanceof SyntaxError ||
      (error instanceof Error &&
        ['invalid_input', 'invalid_order', 'order_requires_confirmation'].includes(error.message))
    ) {
      return response(
        {
          error: 'Revisa los datos. El pedido necesita precio y existencias confirmados.',
          showWhatsAppCta: true,
          whatsappUrl: fallbackWhatsappUrl,
        },
        400,
      );
    }

    // Nunca exponer detalles internos ni devolver un mensaje de indisponibilidad.
    const fallback = escalationReply(brand);
    return response(
      { reply: fallback.text, showWhatsAppCta: true, whatsappUrl: fallbackWhatsappUrl, source: 'escalation' },
      200,
    );
  }
}
