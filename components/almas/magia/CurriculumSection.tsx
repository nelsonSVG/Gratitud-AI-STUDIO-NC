'use client';

import {useState} from 'react';
import {ArrowRight} from 'lucide-react';
import {COURSE_MODULES} from '@/lib/almas/magia-data';
import {ModuleIcon, StarDivider} from '@/components/almas/magia/SacredMarks';
import ModuleDialog from '@/components/almas/magia/ModuleDialog';

export default function CurriculumSection() {
  const [activeId, setActiveId] = useState<number | null>(null);

  return (
    <section id="programa" className="bg-[#f4f0ea] py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <StarDivider className="mb-4 text-[#C74700]" />
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-sans text-4xl font-semibold tracking-tight text-[#232322] sm:text-5xl">
            Ocho encuentros para comenzar tu práctica
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-[#454441]">
            Explora los fundamentos de la magia, el simbolismo y las herramientas que Felipe compartirá en cada encuentro.
          </p>
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2">
          {COURSE_MODULES.map((mod) => (
            <button
              key={mod.id}
              type="button"
              onClick={() => setActiveId(mod.id)}
              className="group rounded-2xl border border-[#E2DCD0] bg-white p-5 text-left transition-colors hover:border-[#C74700] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C74700]"
            >
              <div className="flex items-center gap-3">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#F7F2EA] text-[#C74700]">
                  <ModuleIcon id={mod.id} className="h-5 w-5" />
                </span>
                <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#B44100]">{mod.roman}</span>
              </div>
              <h3 className="mt-3 text-xl font-semibold text-[#232322]">{mod.title}</h3>
              <p className="mt-1 text-base leading-relaxed text-[#5E5A54]">{mod.purpose}</p>
              <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-[#A63B00]">
                Ver módulo
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
              </span>
            </button>
          ))}
        </div>

        <p className="mt-7 text-center text-sm text-[#5e5953]">Toca un módulo para ver sus temas y actividad.</p>
      </div>

      {activeId !== null && (
        <ModuleDialog
          modules={COURSE_MODULES}
          activeId={activeId}
          onChange={setActiveId}
          onClose={() => setActiveId(null)}
        />
      )}
    </section>
  );
}
