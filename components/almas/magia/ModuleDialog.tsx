'use client';

import {useEffect, useRef} from 'react';
import {ArrowLeft, ArrowRight, X} from 'lucide-react';
import type {CourseModule} from '@/lib/almas/magia-data';
import {ModuleIcon} from '@/components/almas/magia/SacredMarks';

export default function ModuleDialog({
  modules,
  activeId,
  onChange,
  onClose,
}: {
  modules: CourseModule[];
  activeId: number;
  onChange: (id: number) => void;
  onClose: () => void;
}) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const index = modules.findIndex((item) => item.id === activeId);
  const activeModule = modules[index];

  useEffect(() => {
    closeRef.current?.focus();
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
      if (event.key === 'ArrowLeft' && index > 0) onChange(modules[index - 1].id);
      if (event.key === 'ArrowRight' && index < modules.length - 1) onChange(modules[index + 1].id);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener('keydown', onKey);
    };
  }, [index, modules, onChange, onClose]);

  if (!activeModule) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4"
      onClick={onClose}
      role="presentation"
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="module-title"
        onClick={(event) => event.stopPropagation()}
        className="flex max-h-[90dvh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl bg-white shadow-2xl"
      >
        <header className="flex items-start justify-between gap-4 border-b border-[#E6E0D6] p-5">
          <div className="flex items-start gap-3">
            <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#F7F2EA] text-[#C74700]">
              <ModuleIcon id={activeModule.id} className="h-5 w-5" />
            </span>
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#B44100]">
                {activeModule.roman} · Módulo {index + 1} de {modules.length}
              </p>
              <h2 id="module-title" className="mt-1 text-2xl font-semibold leading-tight text-[#232322] sm:text-3xl">
                {activeModule.title}
              </h2>
            </div>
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
        </header>

        <div className="overflow-y-auto p-5">
          <p className="text-[#45403B]">{activeModule.purpose}</p>

          <div className="mt-5 space-y-4">
            {activeModule.topics.map((group) => (
              <div key={group.title}>
                <h3 className="text-lg font-semibold text-[#232322]">{group.title}</h3>
                <ul className="mt-1 list-disc space-y-1 pl-5 text-base leading-relaxed text-[#45403B]">
                  {group.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="mt-5 rounded-xl bg-[#F7F2EA] p-4 text-base text-[#45403B]">
            <p>
              <strong className="text-[#232322]">Actividad:</strong> {activeModule.activity}
            </p>
            <p className="mt-2">
              <strong className="text-[#232322]">Al terminar:</strong> {activeModule.goal}
            </p>
            {activeModule.safetyNote && (
              <p className="mt-2">
                <strong className="text-[#232322]">Criterio de seguridad:</strong>{' '}
                {activeModule.safetyNote.replace('Criterio de seguridad:', '').trim()}
              </p>
            )}
          </div>
        </div>

        <footer className="border-t border-[#E6E0D6] p-4">
          <div className="flex flex-wrap items-center justify-center gap-1.5">
            {modules.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => onChange(item.id)}
                aria-label={`Ir al ${item.roman}`}
                className={`inline-flex h-8 min-w-8 items-center justify-center rounded-lg px-1 text-[13px] font-semibold transition-colors ${
                  item.id === activeModule.id
                    ? 'bg-[#C74700] text-white'
                    : 'bg-[#F7F2EA] text-[#5A554E] hover:text-[#C74700]'
                }`}
              >
                {item.roman.replace('Módulo ', '')}
              </button>
            ))}
          </div>
          <div className="mt-3 flex items-center justify-between">
            <button
              type="button"
              disabled={index === 0}
              onClick={() => onChange(modules[index - 1].id)}
              className="inline-flex min-h-10 items-center gap-2 rounded-lg border border-[#E6E0D6] px-3 text-[15px] font-semibold text-[#3B3A37] disabled:opacity-40"
            >
              <ArrowLeft className="h-4 w-4" /> Anterior
            </button>
            <button
              type="button"
              disabled={index === modules.length - 1}
              onClick={() => onChange(modules[index + 1].id)}
              className="inline-flex min-h-10 items-center gap-2 rounded-lg border border-[#E6E0D6] px-3 text-[15px] font-semibold text-[#3B3A37] disabled:opacity-40"
            >
              Siguiente <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </footer>
      </div>
    </div>
  );
}
