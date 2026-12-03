'use client';

import {whatsappLink, WHATSAPP_MESSAGES} from '@/lib/almas/whatsapp';

import {useState} from 'react';
import {ChevronDown, MessageCircle} from 'lucide-react';
import {BRAND_INFO, FAQ_ITEMS} from '@/lib/almas/magia-data';
import {StarDivider} from '@/components/almas/magia/SacredMarks';

export default function FaqSection({wompiEnabled = false}: {wompiEnabled?: boolean}) {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0]?.id ?? null);

  return (
    <section id="preguntas" className="border-b border-[#E6E0D6] py-16 sm:py-20">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <StarDivider className="mb-4 text-[#C74700]" />
          <h2 className="font-serif text-4xl font-semibold tracking-tight text-[#232322] sm:text-5xl [text-wrap:balance]">
            Dudas sobre el curso y la inscripción
          </h2>
        </div>

        <div className="mt-10 divide-y divide-[#E4DDD2] rounded-2xl border border-[#E2DCD0] bg-white">
          {FAQ_ITEMS.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div key={item.id} className="px-5 sm:px-7">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`faq-panel-${item.id}`}
                  onClick={() => setOpenId(isOpen ? null : item.id)}
                  className="flex min-h-[56px] w-full items-center justify-between gap-4 py-5 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C74700]"
                >
                  <span className="text-lg font-semibold text-[#232322]">
                    {wompiEnabled && item.id === 'pagos-wompi-breb' ? '¿Cómo puedo pagar el curso?' : item.question}
                  </span>
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 text-[#C74700] transition-transform duration-150 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>
                {isOpen && (
                  <div
                    id={`faq-panel-${item.id}`}
                    className="pb-5 text-base leading-relaxed text-[#4E4C48]"
                  >
                    {wompiEnabled && item.id === 'pagos-wompi-breb' ? 'Puedes pagar en línea con Wompi o consultar con Felipe para realizar una transferencia por Bre-B.' : item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Direct WhatsApp contact box */}
        <div className="mt-10 flex flex-col items-center justify-between gap-4 rounded-2xl border border-[#E2DCD0] bg-[#F5F1EA]/80 p-6 text-center sm:flex-row sm:text-left">
          <div>
            <h3 className="font-serif text-xl font-semibold text-[#232322]">
              ¿Tienes otra inquietud sobre Magia I?
            </h3>
            <p className="mt-1 text-[15px] text-[#54524E]">
              Escríbenos directamente por WhatsApp para resolver dudas sobre contenidos, horarios o transferencia por Bre-B.
            </p>
          </div>
          <a
            href={whatsappLink(WHATSAPP_MESSAGES.faq)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-[#C74700] px-5 py-2.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#A83B00] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C74700]"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            <span>Contactar por WhatsApp</span>
          </a>
        </div>
      </div>
    </section>
  );
}
