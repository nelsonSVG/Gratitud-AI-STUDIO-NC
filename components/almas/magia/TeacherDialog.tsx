'use client';

import {useEffect, useRef} from 'react';
import {ArrowUpRight, X} from 'lucide-react';
import {COURSE_OVERVIEW, INSTRUCTOR_BIO} from '@/lib/almas/magia-data';
import {whatsappLink} from '@/lib/almas/whatsapp';

export default function TeacherDialog({onClose}: {onClose: () => void}) {
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    closeRef.current?.focus();
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener('keydown', onKey);
    };
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4"
      onClick={onClose}
      role="presentation"
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="teacher-title"
        onClick={(event) => event.stopPropagation()}
        className="max-h-[90dvh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white p-6 shadow-2xl sm:p-8"
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#C74700]">Docente de Magia I</p>
            <h2 id="teacher-title" className="mt-1 text-3xl font-semibold leading-tight text-[#232322] sm:text-4xl">
              Felipe Trujillo
            </h2>
          </div>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label="Cerrar"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#E6E0D6] text-[#5A554E]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="mt-4 space-y-4 text-base leading-7 text-[#3B3A37]">
          {INSTRUCTOR_BIO.paragraphs.map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}
          <div>
            <h3 className="text-lg font-semibold text-[#232322]">¿A quién está dirigido Magia I?</h3>
            <p className="mt-1">{COURSE_OVERVIEW.audience}</p>
          </div>
          <div>
            <h3 className="text-lg font-semibold text-[#232322]">La misión del practicante</h3>
            <p className="mt-1">{COURSE_OVERVIEW.practitionerMission}</p>
          </div>
        </div>

        <a
          href={whatsappLink('Hola Felipe, me gustaría conocer más sobre tu trayectoria y el curso Magia I.')}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-6 inline-flex min-h-11 items-center gap-2 rounded-xl bg-[#C74700] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#A83B00]"
        >
          Preguntarle a Felipe por WhatsApp
          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </a>
      </div>
    </div>
  );
}
