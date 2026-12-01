import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, BookOpen, MessageCircle } from 'lucide-react';
import { ASSETS, ROUTES, buildWhatsAppUrl } from '@/lib/links';
import { FELIPE_PROFILE } from '@/lib/data/brands';
import { LunarCycleMotif } from './SacredGeometry';

export function FelipeBioView() {
  return (
    <main className="flex-1 bg-[#FAF7F2] text-[#29251F]">
      <section className="border-b border-[#29251F]/12 bg-white">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 py-12 sm:py-16 grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-5">
            <LunarCycleMotif className="w-32 h-8 text-[#856632]" />
            <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#856632]">
              Trayectoria · Almas en Gratitud
            </p>
            <h1 className="font-almas-display text-3xl sm:text-5xl font-semibold text-[#29251F] text-balance">
              {FELIPE_PROFILE.name}
            </h1>
            <p className="text-base font-semibold text-[#444444]">
              {FELIPE_PROFILE.credential}
            </p>
            <p className="text-base text-[#444444] leading-relaxed max-w-2xl">
              Su trabajo une el rigor del pensamiento filosófico y teológico con la escucha
              simbólica y el acompañamiento espiritual. Como anfitrión de Almas en Gratitud,
              propone conversaciones pausadas donde las preguntas vitales se abordan con respeto,
              profundidad y sentido práctico.
            </p>

            <div className="flex flex-wrap gap-4 pt-2">
              <a
                href={buildWhatsAppUrl(
                  'Hola Felipe, quisiera consultar sobre una sesión de acompañamiento en Almas en Gratitud.'
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-[#FAF7F2] bg-[#29251F] hover:bg-[#3A352D] rounded-lg transition-colors"
              >
                <MessageCircle className="w-4 h-4 text-[#C6A56D]" strokeWidth={1.5} aria-hidden="true" />
                Consultar una sesión
              </a>
              <Link
                href={ROUTES.almas.servicios}
                className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-[#29251F] bg-[#FAF7F2] border border-[#29251F]/18 hover:bg-[#EFEAE0] rounded-lg transition-colors"
              >
                Ver servicios
                <ArrowRight className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative aspect-[4/5] w-full max-w-sm mx-auto rounded-2xl overflow-hidden bg-[#ECE6DB] border border-[#29251F]/12">
              <Image
                src={ASSETS.photos.felipePortrait}
                alt="Retrato de Felipe Trujillo, fundador de Almas en Gratitud"
                fill
                priority
                sizes="(max-width: 1024px) 92vw, 384px"
                className="object-cover object-top"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 grid md:grid-cols-2 gap-8 items-start">
          <div className="bg-white rounded-2xl border border-[#29251F]/12 p-8 space-y-4">
            <BookOpen className="w-5 h-5 text-[#856632]" strokeWidth={1.5} aria-hidden="true" />
            <h2 className="font-almas-display text-2xl font-semibold text-[#29251F]">
              Formación académica y diálogo simbólico
            </h2>
            <p className="text-sm text-[#444444] leading-relaxed">
              {FELIPE_PROFILE.credential}. Desde esa formación interdisciplinaria aborda el tarot,
              las constelaciones y las prácticas energéticas no como dogmas cerrados, sino como
              lenguajes simbólicos para el discernimiento personal.
            </p>
          </div>

          <div className="bg-[#29251F] text-[#FAF7F2] rounded-2xl p-8 space-y-4">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#C6A56D]">
              Marco ético y alcance
            </p>
            <h2 className="font-almas-display text-2xl font-semibold">
              Acompañamiento contemplativo, no clínico
            </h2>
            <p className="text-sm text-[#DDD5C7] leading-relaxed">{FELIPE_PROFILE.disclaimer}</p>
          </div>
        </div>
      </section>
    </main>
  );
}
