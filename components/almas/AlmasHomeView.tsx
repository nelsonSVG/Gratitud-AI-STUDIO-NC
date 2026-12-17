'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  ArrowRight,
  ArrowUpRight,
  CalendarDays,
  Clock,
  GraduationCap,
  Headphones,
  HeartHandshake,
  MapPin,
  Sparkles,
  User,
  Users,
} from 'lucide-react';
import { ASSETS, CROSS_SITE, ROUTES } from '@/lib/links';
import { ALMAS_PODCAST } from '@/lib/data/almas-podcast';
import { VENUE_HOURS } from '@/lib/data/shared';
import { VENUE } from '@/lib/venue';
import { PodcastEmbed } from './PodcastEmbed';
import { GsapScrollScope } from '@/components/shared/GsapParallaxLayer';
import { VisualArtwork } from '@/components/shared/VisualArtwork';
import {
  EditorialHeadline,
  EditorialSection,
  SectionKicker,
} from '@/components/shared/EditorialSystem';

const SECTION_ACCESS = [
  {
    label: 'Sobre mí',
    href: ROUTES.almas.sobreMi,
    icon: User,
    line: 'Felipe Trujillo, teología y filosofía contemporánea.',
  },
  {
    label: 'Servicios',
    href: ROUTES.almas.servicios,
    icon: Sparkles,
    line: 'Siete líneas de acompañamiento, virtual y presencial.',
  },
  {
    label: 'Experiencias',
    href: ROUTES.almas.experiencias,
    icon: CalendarDays,
    line: 'Rituales, encuentros y la galería de registros.',
  },
  {
    label: 'Formación',
    href: ROUTES.almas.formacion,
    icon: GraduationCap,
    line: 'Curso de Magia I, fundamentos de la práctica mágica.',
  },
  {
    label: 'Podcast',
    href: ROUTES.almas.podcast,
    icon: Headphones,
    line: 'Interiormente, un refugio sonoro de filosofía y pausa.',
  },
  {
    label: 'Almas aliadas',
    href: ROUTES.almas.aliadas,
    icon: Users,
    line: 'Terapeutas, oficios y saberes afines en una misma red.',
  },
];

export function AlmasHomeView() {
  return (
    <GsapScrollScope>
      <main className="flex-1 bg-[#FAF7F2] text-[#26221C]">
        {/* 1. HERO */}
        <EditorialSection tone="ivory" containerClassName="py-12 sm:py-16 lg:py-20">
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-6 space-y-7">
              <SectionKicker brand="almas">Almas en Gratitud</SectionKicker>
              <EditorialHeadline
                as="h1"
                size="hero"
                before="Un espacio para sanarte y"
                accent="expandir tu conciencia"
                accentStyle="italic"
                accentColorClass="text-[#856632]"
                className="text-[#26221C]"
              />
              <p className="editorial-lead border-l-2 border-[#856632] pl-4 text-lg sm:text-2xl text-[#26221C] max-w-[34ch]">
                El autoconocimiento genera soberanía interior
              </p>
            </div>

            <div className="lg:col-span-6 flex justify-center lg:justify-end">
              <div className="w-full max-w-[520px]">
                <VisualArtwork
                  name="almasHolisticEmblem"
                  priority
                  expandable={false}
                  className="w-full"
                />
              </div>
            </div>
          </div>
        </EditorialSection>

        {/* 2. PODCAST INTERIORMENTE */}
        <EditorialSection tone="night" containerClassName="py-16 lg:py-20">
          <div data-gsap-reveal className="grid lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-5 space-y-5">
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[18px] border border-[#C6A56D]/35 bg-[#1B1814]">
                <Image
                  src={ASSETS.photos.podcastCard}
                  alt="Felipe Trujillo sosteniendo la carta de tarot El Juicio frente a su rostro"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 520px"
                  className="object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="space-y-2">
                <p className="text-[11px] font-semibold uppercase tracking-[0.06em] text-[#C6A56D]">
                  Podcast · {ALMAS_PODCAST.host}
                </p>
                <h2 className="editorial-subheading text-3xl text-[#FAF7F2]">
                  {ALMAS_PODCAST.title}
                </h2>
                <p className="editorial-body text-sm sm:text-base text-[#FAF7F2]/85 max-w-[52ch]">
                  {ALMAS_PODCAST.description}
                </p>
              </div>
            </div>
            <div className="lg:col-span-7">
              <PodcastEmbed compact />
              <Link
                href={ROUTES.almas.podcast}
                className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-[#C6A56D] border-b border-[#C6A56D]/60 pb-1 hover:text-white transition-colors"
              >
                Ir a la página del podcast
                <ArrowRight className="w-4 h-4" strokeWidth={1.6} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </EditorialSection>

        {/* 3. ESPACIO DE GRATITUD */}
        <EditorialSection tone="white" containerClassName="py-16 lg:py-20">
          <div data-gsap-reveal className="grid lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-6 space-y-5">
              <SectionKicker brand="almas">El lugar de encuentro</SectionKicker>
              <EditorialHeadline
                size="section"
                before="El espacio de"
                accent="Gratitud Coffee"
                accentStyle="italic"
                accentColorClass="text-[#856632]"
              />
              <p className="editorial-body text-sm sm:text-base text-[#56554E] max-w-[54ch]">
                Los encuentros presenciales de Almas en Gratitud se realizan en Gratitud Coffee,
                un espacio en Modelia, Bogotá, donde el café de especialidad convive con la
                conversación pausada y el acompañamiento. Ven a conocer el lugar, tomar un café y
                respirar un momento de calma.
              </p>
              <div className="space-y-3 text-sm text-[#56554E]">
                <p className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 shrink-0 mt-0.5 text-[#856632]" strokeWidth={1.6} aria-hidden="true" />
                  <span>
                    <span className="font-semibold text-[#26221C]">Dirección: </span>
                    {VENUE.address}
                  </span>
                </p>
                <div className="flex items-start gap-2.5">
                  <Clock className="w-4 h-4 shrink-0 mt-0.5 text-[#856632]" strokeWidth={1.6} aria-hidden="true" />
                  <div className="space-y-1">
                    <p className="font-semibold text-[#26221C]">Horarios</p>
                    {VENUE_HOURS.map((row) => (
                      <p key={row.days}>
                        {row.days}: <span className="font-medium text-[#26221C]">{row.hours}</span>
                      </p>
                    ))}
                  </div>
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-4 pt-1">
                <a
                  href={VENUE.mapsDirections}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="almas-pill-cta inline-flex items-center gap-2 px-6 py-3 text-sm whitespace-nowrap"
                >
                  <MapPin className="w-4 h-4 text-[#C6A56D]" strokeWidth={1.6} aria-hidden="true" />
                  Cómo llegar
                </a>
                <a
                  href={VENUE.waze}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm font-semibold text-[#856632] border-b border-[#856632]/50 pb-1 hover:text-[#26221C] transition-colors"
                >
                  Abrir en Waze
                </a>
                <a
                  href={CROSS_SITE.gratitud.espacio}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#FF6100] border-b border-[#FF6100]/45 pb-1 hover:text-[#26221C] transition-colors"
                >
                  Conocer Gratitud Coffee
                  <ArrowUpRight className="w-4 h-4" strokeWidth={1.6} aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="lg:col-span-6 grid grid-cols-2 gap-4">
              <div className="relative col-span-2 aspect-[16/10] overflow-hidden rounded-[16px] border border-[#DFD8CC] bg-[#EFECE3]">
                <div data-gsap-parallax="10" className="absolute inset-0 scale-105">
                  <Image
                    src="/assets/almas/galeria/salon-encuentro-3.jpg"
                    alt="Salón de encuentro de Almas en Gratitud con altar, velas, flores y banderines bajo luz morada"
                    fill
                    sizes="(max-width: 1024px) 100vw, 620px"
                    className="object-cover object-center"
                    referrerPolicy="no-referrer"
                  />
                </div>
              </div>
              <div className="relative aspect-[4/3] overflow-hidden rounded-[16px] border border-[#DFD8CC] bg-[#EFECE3]">
                <Image
                  src="/assets/almas/galeria/encuentro-guitarra.jpg"
                  alt="Felipe Trujillo tocando guitarra en un encuentro de Almas en Gratitud"
                  fill
                  sizes="(max-width: 1024px) 50vw, 300px"
                  className="object-cover object-top"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="relative aspect-[4/3] overflow-hidden rounded-[16px] border border-[#DFD8CC] bg-[#EFECE3]">
                <Image
                  src="/assets/almas/galeria/salon-encuentro-1.jpg"
                  alt="Mesa de trabajo del salón de Almas en Gratitud con velas y banderines de oración"
                  fill
                  sizes="(max-width: 1024px) 50vw, 300px"
                  className="object-cover object-center"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>
          </div>
        </EditorialSection>

        {/* 4. ACCESOS A LAS SECCIONES */}
        <EditorialSection tone="ivory" borderBottom={false} containerClassName="py-16 lg:py-20">
          <div data-gsap-reveal className="mb-10 max-w-2xl space-y-4">
            <SectionKicker brand="almas">Explora el sitio</SectionKicker>
            <EditorialHeadline
              size="section"
              before="Cada sección,"
              accent="un camino de entrada"
              accentStyle="italic"
              accentColorClass="text-[#856632]"
            />
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {SECTION_ACCESS.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  data-gsap-reveal
                  className="group rounded-[16px] border border-[#DFD8CC] bg-white p-5 sm:p-6 flex flex-col gap-3 transition-colors hover:border-[#856632]"
                >
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#856632]/30 bg-[#FAF7F2] text-[#856632] transition-colors group-hover:bg-[#856632] group-hover:text-white">
                    <Icon className="w-5 h-5" strokeWidth={1.6} aria-hidden="true" />
                  </span>
                  <span className="editorial-subheading text-lg sm:text-xl text-[#26221C]">
                    {item.label}
                  </span>
                  <span className="text-xs sm:text-sm text-[#56554E] leading-relaxed">
                    {item.line}
                  </span>
                  <span className="mt-auto inline-flex items-center gap-1.5 text-xs font-semibold text-[#856632]">
                    Entrar
                    <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" strokeWidth={1.8} aria-hidden="true" />
                  </span>
                </Link>
              );
            })}
          </div>
          <p className="mt-10 flex items-center gap-2 text-sm text-[#56554E]">
            <HeartHandshake className="w-4 h-4 text-[#856632]" strokeWidth={1.6} aria-hidden="true" />
            Los encuentros presenciales se realizan en Gratitud Coffee, Modelia.
          </p>
        </EditorialSection>
      </main>
    </GsapScrollScope>
  );
}
