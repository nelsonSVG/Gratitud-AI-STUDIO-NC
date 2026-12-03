import Link from 'next/link';
import {ArrowDown, ArrowRight, CalendarDays, Clock, Video, Wallet} from 'lucide-react';
import {BRAND_INFO, SCHEDULE_INFO, formatCOP} from '@/lib/almas/magia-data';
import type {Pricing} from '@/lib/almas/settings';
import {CompassStar} from '@/components/almas/magia/SacredMarks';
import PosterLightbox from '@/components/almas/magia/PosterLightbox';

export default function HeroSection({pricing}: {pricing: Pricing}) {
  const startDate = new Date('2026-11-23T19:30:00-05:00');
  const remainingDays = Math.ceil((startDate.getTime() - Date.now()) / 86400000);

  const facts = [
    {label: 'Inicio', value: SCHEDULE_INFO.expectedDate, icon: CalendarDays},
    {label: 'Modalidad', value: `${SCHEDULE_INFO.modality} · ${SCHEDULE_INFO.platform}`, icon: Video},
    {label: 'Duración', value: `${SCHEDULE_INFO.totalModules} semanas · 1 clase semanal`, icon: Clock},
    {label: 'Precio', value: `${formatCOP(pricing.sessionPrice)} / clase`, icon: Wallet},
  ];

  return (
    <section id="inicio" className="border-b border-[#E6E0D6] pt-10 pb-14 sm:pt-16 sm:pb-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="text-center lg:col-span-7 lg:text-left">
            <div className="flex items-center justify-center gap-3 text-[#C74700] lg:justify-start">
              <CompassStar className="h-5 w-5" />
              <span className="text-xs font-semibold uppercase tracking-[0.2em]">
                {BRAND_INFO.brandName} · Formación en vivo
              </span>
            </div>

            <h1 className="mt-5 font-sans text-[#232322] [text-wrap:balance]">
              <span className="block text-2xl font-bold tracking-tight text-[#232322] sm:text-3xl">Curso de Magia I:</span>
              <span className="mt-1 block text-[2.6rem] font-normal leading-[1.02] tracking-tight sm:text-6xl lg:text-[4.2rem]">
                Fundamentos de la práctica mágica
              </span>
            </h1>

            <p className="mx-auto mt-4 max-w-2xl text-xl leading-relaxed text-[#3F3A34] sm:text-[1.35rem] lg:mx-0">
              Ocho encuentros en vivo para leer los símbolos, protegerte y limpiar lo que ya no te pertenece.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:justify-center lg:justify-start">
              <a
                href="#inscripcion"
                className="inline-flex min-h-[54px] w-full items-center justify-center gap-2 rounded-xl bg-[#C74700] px-7 text-base font-semibold text-white transition-colors hover:bg-[#A83B00] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C74700] sm:w-auto"
              >
                Inscribirme
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href="#programa"
                className="inline-flex min-h-[54px] w-full items-center justify-center gap-2 rounded-xl border border-[#D7D0C5] bg-white px-6 text-base font-semibold text-[#2D2D2C] transition-colors hover:border-[#C74700] hover:text-[#C74700] sm:w-auto"
              >
                Ver el programa
                <ArrowDown className="h-4 w-4" aria-hidden="true" />
              </a>
              <Link
                href="/arcano-2027"
                className="inline-flex min-h-[54px] w-full items-center justify-center gap-2 rounded-xl border border-[#E3B65C]/40 bg-[#0F0B18] px-5 text-base font-semibold text-[#F2D79B] transition-colors hover:bg-[#171022] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E3B65C] sm:w-auto"
              >
                <CompassStar className="h-4 w-4 text-[#E3B65C]" />
                Descubre tu arcano 2027
                <span className="rounded-full bg-[#E3B65C]/15 px-2 py-0.5 text-[12px] font-semibold uppercase tracking-wide text-[#E3B65C]">
                  Gratis
                </span>
              </Link>
            </div>

            {remainingDays > 0 && (
              <p className="mt-4 text-[15px] font-semibold text-[#8A5A3A] tabular-nums">Iniciamos en {remainingDays} días</p>
            )}
          </div>

          <div className="lg:col-span-5">
            <div className="mx-auto w-full max-w-[320px] sm:max-w-[380px]">
              <PosterLightbox />
            </div>
          </div>
        </div>

        <dl className="mt-12 grid grid-cols-2 gap-4 rounded-2xl bg-[#F1EAE0] p-5 sm:grid-cols-4 sm:p-6">
          {facts.map(({label, value, icon: Icon}) => (
            <div key={label} className="flex items-start gap-3">
              <span className="mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white text-[#C74700]">
                <Icon className="h-4 w-4" aria-hidden="true" />
              </span>
              <div>
                <dt className="text-xs font-semibold uppercase tracking-[0.14em] text-[#6B6862]">{label}</dt>
                <dd className="mt-0.5 text-[15px] font-semibold leading-snug text-[#232322]">{value}</dd>
              </div>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
