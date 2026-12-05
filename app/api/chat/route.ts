import { createHash } from 'node:crypto';
import { NextRequest, NextResponse } from 'next/server';
import { assistantBody, assistantRateLimit, assistantSameOrigin } from '@/lib/assistant-api';
import { generateReply } from '@/lib/assistant-core';
import { assistantConfiguration, assistantKey } from '@/lib/assistant-repository';
import { productLookup, draftOrder } from '@/lib/assistant-tools';
import { listPublishedProducts } from '@/lib/products';
import { buildConciergeSystemPrompt, WHATSAPP_ESCALATION_MARKER } from '@/lib/chatbot-knowledge';
import { buildWhatsAppUrl } from '@/lib/links';

export const maxDuration = 60;
const fallbackWhatsappUrl = buildWhatsAppUrl('Hola, quisiera atención directa desde el asistente.');
export async function POST(req: NextRequest) {
  const response = (data: unknown, status = 200) => NextResponse.json(data, { status, headers: { 'Cache-Control': 'no-store' } });
  if (!assistantSameOrigin(req)) return response({ error: 'Origen no permitido.' }, 403);
  // Hash the transient network discriminator; no addresses or conversation text are persisted.
  const discriminator = createHash('sha256').update(req.headers.get('x-forwarded-for')?.split(',')[0] ?? 'anonymous').digest('hex');
  if (!assistantRateLimit(`chat:${discriminator}`, 15)) return response({ error: 'Espera un minuto antes de continuar.' }, 429);
  try {
    const body = await assistantBody(req);
    const brand = req.headers.get('x-gratitud-site') === 'almas' ? 'almas' : 'gratitud';
    const config = await assistantConfiguration(brand);
    const products = await listPublishedProducts();
    // Explicit deterministic tools, not model-selected actions. Order proposals never send messages.
    if (body.action === 'products') return response({ products: productLookup(products, typeof body.query === 'string' ? body.query.slice(0, 120) : '') });
    if (body.action === 'draft_order') return response({ draft: draftOrder(products, body.items) });
    if (body.action !== undefined) return response({ error: 'Acción no válida.' }, 400);
    if (!Array.isArray(body.messages) || body.messages.length < 1 || body.messages.length > 12) {
      return response({ error: 'Envía entre uno y doce mensajes.' }, 400);
    }
    const messages: { role: 'user' | 'model'; text: string }[] = [];
    for (const item of body.messages) {
      if (!item || !['user', 'model'].includes(item.role) || typeof item.text !== 'string' ||
        !item.text.trim() || item.text.length > 1200) return response({ error: 'Mensaje no válido.' }, 400);
      messages.push({ role: item.role, text: item.text.trim() });
    }
    if (messages.at(-1)?.role !== 'user') return response({ error: 'Falta tu pregunta.' }, 400);
    const system = buildConciergeSystemPrompt(brand, productLookup(products, ''));
    const raw = await generateReply(config.provider, await assistantKey(config.provider), config.model, system, messages);
    return response({ reply: raw.replaceAll(WHATSAPP_ESCALATION_MARKER, '').trim(),
      showWhatsAppCta: raw.includes(WHATSAPP_ESCALATION_MARKER), whatsappUrl: fallbackWhatsappUrl });
  } catch (error) {
    if (error instanceof SyntaxError || (error instanceof Error && ['invalid_input', 'invalid_order', 'order_requires_confirmation'].includes(error.message))) {
      return response({ error: 'Revisa los datos. El pedido necesita precio y existencias confirmados.', showWhatsAppCta: true, whatsappUrl: fallbackWhatsappUrl }, 400);
    }
    // Never log request bodies, provider errors, messages or credentials.
    return response({ error: 'El asistente no está disponible. Puedes escribirnos por WhatsApp.',
      showWhatsAppCta: true, whatsappUrl: fallbackWhatsappUrl }, 503);
  }
}
