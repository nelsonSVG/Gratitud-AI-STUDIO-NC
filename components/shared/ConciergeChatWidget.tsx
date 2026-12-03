'use client';

import React, { useEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';
import { MessageCircle, Send, Sparkles, X } from 'lucide-react';
import { CHAT_SHORTCUTS } from '@/lib/chatbot-knowledge';
import { WHATSAPP_DISPLAY, buildWhatsAppUrl } from '@/lib/links';

interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  showWhatsAppCta?: boolean;
  whatsappUrl?: string;
}

const WELCOME_MESSAGE: ChatMessage = {
  id: 'welcome',
  role: 'model',
  text: 'Hola, soy Alba, tu guía en Gratitud Coffee y Almas en Gratitud. Puedo contarte sobre nuestros 18 cafés, el Meditation Kit, modalidades de cata, la agenda del espacio, los servicios de Felipe y el curso Magia I. Elige un acceso rápido o escribe tu pregunta.',
};

export function ConciergeChatWidget() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([WELCOME_MESSAGE]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const feedRef = useRef<HTMLDivElement>(null);
  const nextIdRef = useRef(1);

  const isHidden = pathname?.startsWith('/admin');
  const isAlmasContext = pathname?.startsWith('/almas');

  useEffect(() => {
    if (feedRef.current) {
      feedRef.current.scrollTop = feedRef.current.scrollHeight;
    }
  }, [messages, isOpen, isLoading]);

  if (isHidden) return null;

  const sendMessage = async (textToSend: string) => {
    const trimmed = textToSend.trim();
    if (!trimmed || isLoading) return;

    const msgSeq = nextIdRef.current++;
    const userMessage: ChatMessage = {
      id: `user-${msgSeq}`,
      role: 'user',
      text: trimmed,
    };

    const nextMessages = [...messages, userMessage];
    setMessages(nextMessages);
    setInput('');
    setIsLoading(true);

    try {
      const apiMessages = nextMessages
        .filter((m) => m.id !== 'welcome')
        .map((m) => ({ role: m.role, text: m.text }));

      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: apiMessages }),
      });

      const data = await res.json();

      if (!res.ok) {
        const errSeq = nextIdRef.current++;
        setMessages((prev) => [
          ...prev,
          {
            id: `err-${errSeq}`,
            role: 'model',
            text:
              data?.error ||
              'No logramos conectar con el asistente en este momento. Escríbele directamente a Felipe por WhatsApp.',
            showWhatsAppCta: true,
            whatsappUrl:
              data?.whatsappUrl ||
              buildWhatsAppUrl(`Hola Felipe, quisiera consultar sobre: ${trimmed}`),
          },
        ]);
        return;
      }

      const replySeq = nextIdRef.current++;
      setMessages((prev) => [
        ...prev,
        {
          id: `model-${replySeq}`,
          role: 'model',
          text: data.reply,
          showWhatsAppCta: Boolean(data.showWhatsAppCta),
          whatsappUrl: data.whatsappUrl,
        },
      ]);
    } catch {
      const netErrSeq = nextIdRef.current++;
      setMessages((prev) => [
        ...prev,
        {
          id: `net-err-${netErrSeq}`,
          role: 'model',
          text: 'Hubo un problema de conexión. Puedes escribir directamente a Felipe por WhatsApp para recibir atención inmediata.',
          showWhatsAppCta: true,
          whatsappUrl: buildWhatsAppUrl(`Hola Felipe, quiero consultar sobre: ${trimmed}`),
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    void sendMessage(input);
  };

  const accentBg = isAlmasContext
    ? 'bg-[#29251F] hover:bg-[#856632]'
    : 'bg-[#FF6100] hover:brightness-90';
  const accentFill = isAlmasContext ? 'bg-[#856632]' : 'bg-[#FF6100]';
  const accentText = isAlmasContext ? 'text-[#856632]' : 'text-[#FF6100]';
  const accentBorder60 = isAlmasContext ? 'border-[#856632]/60' : 'border-[#FF6100]/60';
  const accentBorder30 = isAlmasContext ? 'border-[#856632]/30' : 'border-[#FF6100]/30';
  const accentSoftBg = isAlmasContext ? 'bg-[#FAF7F2]' : 'bg-[#FFF1E8]';
  const accentHoverBorder = isAlmasContext ? 'hover:border-[#856632]' : 'hover:border-[#FF6100]';
  const accentHoverSoft = isAlmasContext ? 'hover:bg-[#FAF7F2]' : 'hover:bg-[#FFF1E8]';
  const accentFocusBorder = isAlmasContext ? 'focus:border-[#856632]' : 'focus:border-[#FF6100]';

  return (
    <div className="fixed bottom-4 right-4 sm:bottom-5 sm:right-5 z-40 no-print">
      {!isOpen && (
        <button
          type="button"
          onClick={() => setIsOpen(true)}
          aria-label="Conversar con Alba, guía y WhatsApp"
          className={`${accentBg} text-white h-10 sm:h-11 px-3.5 sm:px-4 rounded-full shadow-lg border ${accentBorder60} inline-flex items-center gap-2 text-[11px] sm:text-xs font-medium tracking-normal transition-all`}
        >
          <MessageCircle className="w-4 h-4 shrink-0" strokeWidth={1.75} aria-hidden="true" />
          <span className="sm:hidden">Alba</span>
          <span className="hidden sm:inline">Alba · Guía y WhatsApp</span>
        </button>
      )}

      {isOpen && (
        <section
          aria-label="Alba, guía de servicio al cliente Gratitud y Almas"
          className="w-[calc(100vw-2rem)] sm:w-[390px] max-h-[82vh] flex flex-col rounded-2xl bg-white text-[#222220] border border-[#D6D1C7] shadow-2xl overflow-hidden"
        >
          {/* Cabecera de Alba */}
          <div className={`px-4 py-3.5 ${accentSoftBg} border-b border-dashed ${accentBorder30} flex items-center justify-between gap-2`}>
            <div className="min-w-0">
              <p className={`oryzo-label text-[10px] ${accentText} flex items-center gap-1.5`}>
                <Sparkles className={`w-3.5 h-3.5 shrink-0 ${accentText}`} strokeWidth={1.5} aria-hidden="true" />
                Guía consciente & WhatsApp
              </p>
              <h2 className="oryzo-heading-sm text-[13px] text-[#222220] mt-0.5">
                Alba · Gratitud & Almas
              </h2>
            </div>

            <div className="flex items-center gap-1.5 shrink-0">
              <a
                href={buildWhatsAppUrl('Hola Felipe, vengo desde el chat de la web y quisiera atención directa.')}
                target="_blank"
                rel="noopener noreferrer"
                className={`px-2.5 py-1.5 rounded-full ${accentFill} text-white text-[10px] font-medium uppercase hover:brightness-90 transition-all whitespace-nowrap`}
              >
                WhatsApp
              </a>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                aria-label="Cerrar asistente"
                className={`w-8 h-8 rounded-full border border-[#D6D1C7] bg-white text-[#222220] flex items-center justify-center ${accentHoverBorder} ${accentHoverSoft} transition-colors`}
              >
                <X className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Shortcuts rápidos visibles */}
          <div className="px-3 py-2.5 bg-[#FAF7F2] border-b border-dashed border-[#D6D1C7]">
            <p className={`oryzo-label text-[9px] ${accentText} mb-1.5 px-1`}>
              Accesos rápidos
            </p>
            <div
              className={`flex items-center gap-1.5 ${
                messages.length <= 1 ? 'flex-wrap' : 'overflow-x-auto no-scrollbar pb-0.5'
              }`}
            >
              {CHAT_SHORTCUTS.map((sc) => (
                <button
                  key={sc.id}
                  type="button"
                  disabled={isLoading}
                  onClick={() => void sendMessage(sc.prompt)}
                  className={`shrink-0 px-2.5 py-1 rounded-full bg-white border border-[#D6D1C7] text-[11px] font-medium text-[#222220] ${accentHoverBorder} ${accentHoverSoft} disabled:opacity-50 transition-colors whitespace-nowrap`}
                >
                  {sc.label}
                </button>
              ))}
            </div>
          </div>

          {/* Conversación */}
          <div
            ref={feedRef}
            className="flex-1 overflow-y-auto px-4 py-4 space-y-3 bg-white min-h-[220px] max-h-[44vh]"
          >
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex flex-col ${
                  msg.role === 'user' ? 'items-end' : 'items-start'
                }`}
              >
                <div
                  className={`max-w-[88%] rounded-2xl px-3.5 py-2.5 text-xs sm:text-[13px] leading-relaxed whitespace-pre-wrap ${
                    msg.role === 'user'
                      ? `${accentFill} text-white rounded-br-sm`
                      : 'bg-[#F6F5F0] text-[#222220] border border-[#E4E0D8] rounded-bl-sm'
                  }`}
                >
                  {msg.text}

                  {msg.role === 'model' && msg.showWhatsAppCta && (
                    <div className="mt-3 pt-2.5 border-t border-dashed border-[#D6D1C7]">
                      <a
                        href={
                          msg.whatsappUrl ||
                          buildWhatsAppUrl('Hola Felipe, quisiera confirmar información desde la web.')
                        }
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`inline-flex items-center justify-center gap-1.5 w-full px-3 py-2 rounded-full ${accentFill} text-white text-[11px] font-medium uppercase hover:brightness-90 transition-all`}
                      >
                        <MessageCircle className="w-3.5 h-3.5" strokeWidth={1.5} aria-hidden="true" />
                        Hablar con Felipe · {WHATSAPP_DISPLAY}
                      </a>
                    </div>
                  )}
                </div>
              </div>
            ))}

            {isLoading && (
              <div className="flex items-start">
                <div className="rounded-2xl rounded-bl-sm bg-[#F6F5F0] border border-[#E4E0D8] px-3.5 py-2.5 text-xs text-[#5A5A56]">
                  Consultando información de Gratitud...
                </div>
              </div>
            )}
          </div>

          {/* Input + pie WhatsApp */}
          <form
            onSubmit={handleSubmit}
            className="p-3 bg-[#F6F5F0] border-t border-dashed border-[#D6D1C7] space-y-2"
          >
            <div className="flex items-center gap-2">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Pregúntale a Alba sobre cafés, eventos, sesiones..."
                aria-label="Escribe tu consulta para Alba"
                className={`flex-1 bg-white border border-[#D6D1C7] rounded-full px-3.5 py-2 text-xs text-[#222220] placeholder:text-[#5A5A56]/70 focus:outline-none ${accentFocusBorder}`}
              />
              <button
                type="submit"
                disabled={isLoading || !input.trim()}
                aria-label="Enviar consulta"
                className={`${accentBg} text-white w-9 h-9 rounded-full flex items-center justify-center shrink-0 disabled:opacity-45 transition-all`}
              >
                <Send className="w-3.5 h-3.5" strokeWidth={1.75} aria-hidden="true" />
              </button>
            </div>
            <div className="flex items-center justify-between px-1 text-[10px] text-[#5A5A56]">
              <span>Atención humana directa:</span>
              <a
                href={buildWhatsAppUrl('Hola Felipe, quiero hablar directamente por WhatsApp.')}
                target="_blank"
                rel="noopener noreferrer"
                className={`font-medium ${accentText} hover:text-[#20201D] underline underline-offset-2`}
              >
                WhatsApp {WHATSAPP_DISPLAY}
              </a>
            </div>
          </form>
        </section>
      )}
    </div>
  );
}
