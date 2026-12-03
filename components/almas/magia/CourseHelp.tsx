'use client';

import {useEffect, useState} from 'react';
import {ArrowLeft, X} from 'lucide-react';
import {FAQ_ITEMS} from '@/lib/almas/magia-data';
import {whatsappLink, WHATSAPP_MESSAGES} from '@/lib/almas/whatsapp';

function WhatsAppIcon({className}: {className?: string}) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
    </svg>
  );
}

export default function CourseHelp({wompiEnabled = false}: {wompiEnabled?: boolean}) {
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState<string | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > window.innerHeight * 0.6);
    onScroll();
    window.addEventListener('scroll', onScroll, {passive: true});
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const source = FAQ_ITEMS.find((q) => q.id === selected);
  const item =
    source && wompiEnabled && source.id === 'pagos-wompi-breb'
      ? {
          ...source,
          question: '¿Cómo puedo pagar el curso?',
          answer: 'Puedes pagar en línea con Wompi o consultar con Felipe para realizar una transferencia por Bre-B.',
        }
      : source;

  return (
    <>
      {open && (
        <section
          className="fixed bottom-24 right-3 z-40 flex max-h-[min(600px,calc(100dvh-140px))] w-[min(360px,calc(100vw-24px))] flex-col overflow-hidden rounded-2xl bg-white shadow-2xl md:right-5"
          aria-label="Ayuda sobre Magia I"
        >
          <header className="flex items-start justify-between gap-4 bg-[#F5EEE8] p-5">
            <div>
              <strong>¿Tienes preguntas?</strong>
              <p className="mt-1 text-[15px] text-[#554E48]">Elige un tema o habla con Felipe.</p>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Cerrar ayuda"
              className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg"
            >
              <X className="h-5 w-5" />
            </button>
          </header>
          <div className="overflow-auto p-5 text-[15px] text-[#342F2B]">
            {item ? (
              <>
                <button
                  type="button"
                  className="flex items-center gap-2 font-semibold text-[#9B3903]"
                  onClick={() => setSelected(null)}
                >
                  <ArrowLeft className="h-4 w-4" /> Ver preguntas
                </button>
                <h3 className="mt-3 text-base font-semibold">{item.question}</h3>
                <p className="mt-2 leading-relaxed">{item.answer}</p>
              </>
            ) : (
              <>
                <p>¿Qué te gustaría saber?</p>
                <div className="mt-3 grid gap-2">
                  {FAQ_ITEMS.map((q) => (
                    <button
                      key={q.id}
                      type="button"
                      onClick={() => setSelected(q.id)}
                      className="min-h-11 rounded-lg border border-[#D7CBC0] px-3 py-2 text-left hover:bg-[#F8F0EA]"
                    >
                      {wompiEnabled && q.id === 'pagos-wompi-breb' ? '¿Cómo puedo pagar el curso?' : q.question}
                    </button>
                  ))}
                </div>
              </>
            )}
            <a
              href={whatsappLink(item ? `Hola Felipe, tengo una pregunta sobre Magia I: ${item.question}` : WHATSAPP_MESSAGES.faq)}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center gap-2 font-semibold text-[#9B3903]"
            >
              <WhatsAppIcon className="h-4 w-4" /> Hablar con Felipe por WhatsApp
            </a>
          </div>
        </section>
      )}

      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label="Abrir ayuda sobre el curso"
        className="fixed bottom-5 right-5 z-40 hidden min-h-12 items-center gap-2 rounded-full bg-[#B94100] px-5 text-sm font-semibold text-white shadow-lg md:inline-flex"
      >
        <WhatsAppIcon className="h-5 w-5" /> ¿Tienes dudas?
      </button>

      <div
        className={`fixed inset-x-0 bottom-0 z-40 grid grid-cols-[1fr_auto] gap-2 border-t border-[#E6E0D6] bg-[#FAF8F4]/95 p-3 backdrop-blur transition-transform md:hidden ${
          visible ? 'translate-y-0' : 'translate-y-full'
        }`}
        style={{paddingBottom: 'max(0.75rem, env(safe-area-inset-bottom))'}}
      >
        <a
          href="#inscripcion"
          className="inline-flex min-h-12 items-center justify-center rounded-xl bg-[#C74700] px-5 text-base font-semibold text-white"
        >
          Inscribirme
        </a>
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label="Abrir ayuda"
          className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-[#D7D0C5] bg-white px-4 text-sm font-semibold text-[#2D2D2C]"
        >
          <WhatsAppIcon className="h-4 w-4" /> ¿Dudas?
        </button>
      </div>
    </>
  );
}
