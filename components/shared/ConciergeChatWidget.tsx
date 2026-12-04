'use client';

import React, { useEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';
import { Send, Sparkles, X } from 'lucide-react';
import { WhatsAppIcon } from '@/components/shared/WhatsAppIcon';
import { CHAT_SHORTCUTS } from '@/lib/chatbot-knowledge';
import { WHATSAPP_DISPLAY, buildWhatsAppUrl } from '@/lib/links';
import { assistantIdentity } from '@/lib/assistant-identity';

interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  showWhatsAppCta?: boolean;
  whatsappUrl?: string;
}

export function ConciergeChatWidget({ brand }: { brand?: 'gratitud' | 'almas' }) {
  const pathname = usePathname();
  const isAlmasContext = brand === 'almas' || pathname?.startsWith('/almas');
  const identity = assistantIdentity(isAlmasContext ? 'almas' : 'gratitud');
  const [isOpen, setIsOpen] = useState(false);
  const [bubbleDismissed, setBubbleDismissed] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>(() => [{
    id: 'welcome', role: 'model', text: identity.welcome,
  }]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const feedRef = useRef<HTMLDivElement>(null);
  const nextIdRef = useRef(1);

  const isHidden = pathname?.startsWith('/admin');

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
  const accentBorder30 = isAlmasContext ? 'border-[#856632]/30' : 'border-[#FF6100]/30';
  const accentSoftBg = isAlmasContext ? 'bg-[#FAF7F2]' : 'bg-[#FFF1E8]';
  const accentHoverBorder = isAlmasContext ? 'hover:border-[#856632]' : 'hover:border-[#FF6100]';
  const accentHoverSoft = isAlmasContext ? 'hover:bg-[#FAF7F2]' : 'hover:bg-[#FFF1E8]';
  const accentFocusBorder = isAlmasContext ? 'focus:border-[#856632]' : 'focus:border-[#FF6100]';
  const launcherStyle = isAlmasContext
    ? 'bg-white/95 border border-[#856632]/60 text-[#856632] hover:bg-[#FAF7F2]'
    : 'bg-white/95 border border-[#FF6100]/60 text-[#FF6100] hover:bg-[#FFF1E8]';

  return (
    <div className="fixed bottom-4 right-4 sm:bottom-5 sm:right-5 z-40 no-print flex flex-col items-end">
      {!isOpen && !bubbleDismissed && (
        <div className="mb-2.5 w-[min(300px,calc(100vw-2rem))] rounded-2xl rounded-br-sm border border-[#D6D1C7] bg-white p-3.5 pr-9 shadow-lg relative">
          <button
            type="button"
            onClick={() => setBubbleDismissed(true)}
            aria-label="Cerrar mensaje"
            className="absolute top-2 right-2 w-6 h-6 inline-flex items-center justify-center rounded-full text-[#8A857C] hover:text-[#20201D] hover:bg-[#F3F1EB]"
          >
            <X className="w-3.5 h-3.5" strokeWidth={1.6} aria-hidden="true" />
          </button>
          <p className={`text-[10px] font-semibold uppercase tracking-[0.08em] ${accentText}`}>
            {identity.name}
          </p>
          <button
            type="button"
            onClick={() => {
              setBubbleDismissed(true);
              setIsOpen(true);
            }}
            className="mt-1 text-left text-[13px] leading-snug text-[#20201D] hover:text-[#20201D]"
          >
            {identity.bubble}
          </button>
        </div>
      )}

      {!isOpen && (
        <button
          type="button"
          onClick={() => {
            setBubbleDismissed(true);
            setIsOpen(true);
          }}
          aria-label={`Abrir a ${identity.name}, asistente de ${identity.brandName}`}
          className={`${launcherStyle} h-10 sm:h-11 px-3.5 sm:px-4 rounded-full shadow-lg backdrop-blur inline-flex items-center gap-2 text-xs font-semibold tracking-normal transition-all`}
        >
          <WhatsAppIcon className="w-4 h-4 shrink-0" />
          <span>{identity.name}</span>
        </button>
      )}

      {isOpen && (
        <section
          aria-label={`${identity.name}, asistente de ${identity.brandName}`}
          className="w-[calc(100vw-2rem)] sm:w-[390px] max-h-[82vh] flex flex-col rounded-2xl bg-white text-[#222220] border border-[#D6D1C7] shadow-2xl overflow-hidden"
        >
            {/* Identidad de la marca actual */}
          <div className={`px-4 py-3.5 ${accentSoftBg} border-b border-dashed ${accentBorder30} flex items-center justify-between gap-2`}>
            <div className="min-w-0">
              <p className={`oryzo-label text-[10px] ${accentText} flex items-center gap-1.5`}>
                <Sparkles className={`w-3.5 h-3.5 shrink-0 ${accentText}`} strokeWidth={1.5} aria-hidden="true" />
                {identity.subtitle}
              </p>
              <h2 className="oryzo-heading-sm text-[13px] text-[#222220] mt-0.5">
                {identity.name}
              </h2>
            </div>

            <div className="flex items-center gap-1.5 shrink-0">
              <a
                href={buildWhatsAppUrl(identity.whatsappContext)}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-full ${accentFill} text-white text-[10px] font-medium uppercase hover:brightness-90 transition-all whitespace-nowrap`}
              >
                <WhatsAppIcon className="w-3.5 h-3.5" />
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

          {messages.length <= 1 && (
            <div className={`px-4 py-3.5 ${accentSoftBg} border-b border-[#D6D1C7] space-y-3`}>
              <p className="text-[13px] leading-relaxed text-[#20201D]">{identity.intro}</p>
              <div className="flex flex-wrap items-center gap-2">
                <a
                  href={buildWhatsAppUrl(identity.whatsappContext)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-full ${accentFill} text-white text-[11px] font-semibold hover:brightness-90 transition-all`}
                >
                  <WhatsAppIcon className="w-3.5 h-3.5" />
                  Escribir por WhatsApp
                </a>
                <a
                  href={identity.primaryCta.href}
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-full bg-white border border-[#D6D1C7] text-[11px] font-semibold text-[#20201D] hover:border-[#20201D] transition-colors"
                >
                  {identity.primaryCta.label}
                </a>
              </div>
            </div>
          )}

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
                        <WhatsAppIcon className="w-3.5 h-3.5" />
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
                placeholder={identity.placeholder}
                aria-label={`Escribe tu consulta para ${identity.name}`}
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
