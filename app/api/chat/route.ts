import { NextRequest, NextResponse } from 'next/server';
import { GoogleGenAI, ThinkingLevel } from '@google/genai';
import {
  buildConciergeSystemPrompt,
  WHATSAPP_ESCALATION_MARKER,
} from '@/lib/chatbot-knowledge';
import { buildWhatsAppUrl } from '@/lib/links';

interface IncomingMessage {
  role: 'user' | 'model';
  text: string;
}

export async function POST(req: NextRequest) {
  const fallbackWhatsappUrl = buildWhatsAppUrl(
    'Hola Felipe, quisiera atención directa desde el asistente de Gratitud Coffee y Almas en Gratitud.'
  );

  try {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      return NextResponse.json(
        {
          error:
            'El asistente en línea no tiene configurada la clave de servicio en este momento. Puedes escribir directamente a Felipe por WhatsApp.',
          showWhatsAppCta: true,
          whatsappUrl: fallbackWhatsappUrl,
        },
        { status: 503 }
      );
    }

    const body = await req.json();
    const rawMessages: unknown = body?.messages;

    if (!Array.isArray(rawMessages) || rawMessages.length === 0) {
      return NextResponse.json(
        { error: 'Envía al menos un mensaje para consultar al asistente.' },
        { status: 400 }
      );
    }

    const sanitizedMessages: IncomingMessage[] = rawMessages
      .filter(
        (m): m is IncomingMessage =>
          Boolean(m) &&
          typeof m === 'object' &&
          (m.role === 'user' || m.role === 'model') &&
          typeof m.text === 'string' &&
          m.text.trim().length > 0
      )
      .slice(-12);

    if (sanitizedMessages.length === 0) {
      return NextResponse.json(
        { error: 'El mensaje no contiene texto válido.' },
        { status: 400 }
      );
    }

    const ai = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });

    const contents = sanitizedMessages.map((msg) => ({
      role: msg.role,
      parts: [{ text: msg.text.trim().slice(0, 1200) }],
    }));

    const response = await ai.models.generateContent({
      model: 'gemini-4-hydrogen',
      contents,
      config: {
        systemInstruction: buildConciergeSystemPrompt(
          req.headers.get('x-gratitud-site') === 'almas' ? 'almas' : 'gratitud'
        ),
        thinkingConfig: {
          thinkingLevel: ThinkingLevel.LOW,
        },
      },
    });

    const rawText = (response.text ?? '').trim();
    if (!rawText) {
      return NextResponse.json(
        {
          error:
            'No recibimos una respuesta en este momento. Puedes comunicarte directamente con Felipe por WhatsApp.',
          showWhatsAppCta: true,
          whatsappUrl: fallbackWhatsappUrl,
        },
        { status: 502 }
      );
    }

    const needsWhatsApp = rawText.includes(WHATSAPP_ESCALATION_MARKER);
    const reply = rawText.replaceAll(WHATSAPP_ESCALATION_MARKER, '').trim();
    const lastUserMessage =
      [...sanitizedMessages].reverse().find((m) => m.role === 'user')?.text ?? '';

    return NextResponse.json({
      reply,
      showWhatsAppCta: needsWhatsApp,
      whatsappUrl: buildWhatsAppUrl(
        `Hola Felipe, consulté en el asistente sobre: "${lastUserMessage.slice(0, 120)}" y quisiera más detalle.`
      ),
    });
  } catch (error) {
    console.error('Error en /api/chat:', error);
    return NextResponse.json(
      {
        error:
          'Ocurrió un inconveniente temporal al consultar al asistente. Escríbenos directamente por WhatsApp para atenderte al instante.',
        showWhatsAppCta: true,
        whatsappUrl: fallbackWhatsappUrl,
      },
      { status: 500 }
    );
  }
}
