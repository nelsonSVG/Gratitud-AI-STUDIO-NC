import { NextResponse } from 'next/server';
import { getSession } from '@/lib/almas/session';
import { assistantBody, assistantRateLimit, assistantSameOrigin } from '@/lib/assistant-api';
import { assistantConfiguration, assistantKey } from '@/lib/assistant-repository';
import {
  adminCopilotReply, appendAdminMessage, createAdminConversation, getAdminConversation,
  isAdminConversationId, listAdminConversations, parseCopilotMessage,
} from '@/lib/admin-copilot';

export const dynamic = 'force-dynamic';
export const runtime = 'nodejs';

const json = (data: unknown, status = 200) => NextResponse.json(data, {
  status, headers: { 'Cache-Control': 'no-store' },
});

async function user() {
  const session = await getSession();
  if (!session) return null;
  if (!['owner', 'admin'].includes(session.role)) return null;
  return session;
}

export async function GET(request: Request) {
  const session = await user();
  if (!session) return json({ error: 'No autorizado.' }, 401);
  const id = new URL(request.url).searchParams.get('id');
  if (id) {
    if (!isAdminConversationId(id)) return json({ error: 'Conversación no válida.' }, 400);
    const conversation = await getAdminConversation(id, session.id);
    if (!conversation) return json({ error: 'Conversación no encontrada.' }, 404);
    return json(conversation);
  }
  return json({ conversations: await listAdminConversations(session.id) });
}

export async function POST(request: Request) {
  const session = await user();
  if (!session) return json({ error: 'No autorizado.' }, 401);
  if (!assistantSameOrigin(request)) return json({ error: 'Origen no permitido.' }, 403);
  if (!assistantRateLimit(`copilot:${session.username}`, 20)) return json({ error: 'Espera un minuto antes de continuar.' }, 429);

  try {
    const input = await assistantBody(request);
    const message = parseCopilotMessage(input.message);
    const requestedId = input.conversationId;
    // Fail before creating an empty conversation when the assistant is not configured.
    try {
      const configuration = await assistantConfiguration('gratitud');
      await assistantKey(configuration.provider);
    } catch {
      return json({
        error: 'Gracia interna necesita una llave y un modelo configurados en Asistentes.',
        setupRequired: true,
      }, 503);
    }
    if (requestedId !== undefined && !isAdminConversationId(requestedId)) throw new Error('invalid_input');

    const conversation = requestedId
      ? await getAdminConversation(requestedId, session.id)
      : null;
    let conversationId = requestedId as string | undefined;
    if (requestedId && !conversation) return json({ error: 'Conversación no encontrada.' }, 404);

    if (!conversationId) {
      const created = await createAdminConversation(session.id, message.slice(0, 60));
      conversationId = created.id;
    }

    await appendAdminMessage(conversationId, 'user', message);
    const current = await getAdminConversation(conversationId, session.id);
    if (!current) return json({ error: 'Conversación no encontrada.' }, 404);

    const reply = await adminCopilotReply(message, current.messages.slice(0, -1), {
      username: session.username, role: session.role,
    });
    await appendAdminMessage(conversationId, 'assistant', reply);
    return json({ conversationId, reply });
  } catch (error) {
    const code = error instanceof Error ? error.message : '';
    if (code === 'invalid_input' || error instanceof SyntaxError) {
      return json({ error: 'Revisa el mensaje e inténtalo de nuevo.' }, 400);
    }
    if (['key_not_configured', 'assistant_not_configured', 'encryption_setup_required', 'provider_unavailable'].includes(code)) {
      return json({
        error: 'Gracia interna necesita una llave y un modelo configurados en Asistentes.',
        setupRequired: true,
      }, 503);
    }
    return json({ error: 'No se pudo responder en este momento. Intenta de nuevo.' }, 503);
  }
}
