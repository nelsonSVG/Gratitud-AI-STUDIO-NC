'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'motion/react';
import { ArrowRight, Calendar, Coffee, Gift, Globe } from 'lucide-react';
import { ASSETS, ROUTES, buildWhatsAppUrl } from '@/lib/links';
import { useDemoStore } from '@/lib/demo-store';
import { labelConfigFromCoffee } from '@/lib/label-svg';
import { MEDITATION_KIT, SHARED_EVENTS, TASTING_MODALITIES } from '@/lib/data/shared';
import { StudioBagMockup } from '@/components/shared/StudioBagMockup';
import { CoffeeRitualSunMotif, RadiantSunMotif } from '@/components/almas/SacredGeometry';

export function GratitudHomeView() {
  const { publicCoffees, labelDrafts } = useDemoStore();
  const featuredCoffees = [
    publicCoffees.find((c) => c.id === 'samsara-ombligon'),
    publicCoffees.find((c) => c.id === 'ancestros-blend'),
    publicCoffees.find((c) => c.id === 'papayo-hidrohoney'),
    publicCoffees.find((c) => c.id === 'competencia-geisha'),
  ].filter((c): c is NonNullable<typeof c> => Boolean(c));

  const agendaPreview = SHARED_EVENTS.slice(0, 2);

  return (
    <main className="flex-1 bg-[#F6F5F0] text-[#2C2C2A]">
      {/* 1. HERO EDITORIAL CON FOTOGRAFÍA DOMINANTE */}
      <section className="relative overflow-hidden border-b border-[#444444]/12 bg-[#F6F5F0]">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20 relative">
          <div className="grid lg:grid-cols-12 gap-8 items-center">
            <motion.div
              initial={false}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.2 }}
              className="lg:col-span-6 relative z-10 space-y-6"
            >
              <div className="flex items-center gap-3">
                <span className="w-9 h-[2px] bg-[#FF6100]" aria-hidden="true" />
                <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#C24600]">
                  Modelia, Bogotá · Café de especialidad
                </p>
              </div>

              <h1 className="font-gratitud-display text-4xl sm:text-5xl lg:text-[3.75rem] font-bold tracking-tight leading-[1.03] text-[#222220] text-balance">
                Café para encontrarnos
              </h1>

              <p className="text-base sm:text-lg text-[#444444] leading-relaxed max-w-lg">
                Cafés colombianos de especialidad, ritual cotidiano, catas guiadas y un espacio
                sereno en Modelia para conversar alrededor de una buena taza.
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-1">
                <Link
                  href={ROUTES.gratitud.cafes}
                  className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#C24600] hover:bg-[#A63B00] rounded-lg transition-colors duration-150 whitespace-nowrap"
                >
                  Explorar nuestros cafés
                  <ArrowRight className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
                </Link>
                <Link
                  href={ROUTES.gratitud.catas}
                  className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-[#34483C] bg-white hover:bg-[#ECEAE2] border border-[#34483C]/30 rounded-lg transition-colors duration-150 whitespace-nowrap"
                >
                  Catas y regalos
                </Link>
              </div>

              <div className="pt-4 border-t border-[#444444]/12 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-[#5A5A56]">
                <span className="inline-flex items-center gap-1.5">
                  <CoffeeRitualSunMotif className="w-4 h-4 text-[#C24600]" />
                  Selección de microlotes colombianos
                </span>
                <span aria-hidden="true">·</span>
                <span>Dirección y horarios por confirmar</span>
              </div>
            </motion.div>

            {/* Fotografía ritual de vertido */}
            <div className="lg:col-span-6">
              <div className="relative aspect-[16/10] w-full rounded-2xl overflow-hidden border border-[#444444]/10 bg-[#ECEAE2]">
                <Image
                  src={ASSETS.generated.gratitudHeroPour}
                  alt="Preparación de café filtrado con tetera cuello de cisne y granos tostados en Gratitud Coffee"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 600px"
                  className="object-cover object-right"
                  referrerPolicy="no-referrer"
                />
                <div
                  aria-hidden="true"
                  className="hidden lg:block absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-[#F6F5F0] via-[#F6F5F0]/55 to-transparent"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. NUESTROS CAFÉS (Asimétrico guiado por referencia visual + bolsas fotográficas) */}
      <section className="py-14 sm:py-16 border-b border-[#444444]/12 bg-white">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-4 space-y-5">
            <span className="block w-8 h-[2px] bg-[#FF6100]" aria-hidden="true" />
            <h2 className="font-gratitud-display text-3xl sm:text-4xl font-bold text-[#222220] leading-tight text-balance">
              Nuestros cafés
            </h2>
            <p className="text-sm sm:text-base text-[#444444] leading-relaxed">
              Variedades seleccionadas y procesos de beneficio que resaltan su carácter en taza.
              Las referencias se muestran como ejemplos documentados del catálogo base.
            </p>
            <div className="pt-1">
              <Link
                href={ROUTES.gratitud.cafes}
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#C24600] hover:text-[#FF6100] transition-colors"
              >
                Explorar las {publicCoffees.length} referencias
                <ArrowRight className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-8 grid grid-cols-2 sm:grid-cols-4 gap-4">
            {featuredCoffees.map((coffee) => (
              <Link
                key={coffee.id}
                href={ROUTES.gratitud.cafes}
                className="group bg-[#F6F5F0] rounded-xl border border-[#444444]/10 p-3 flex flex-col justify-between transition-transform duration-200 hover:-translate-y-0.5"
              >
                <div className="flex justify-center">
                  <StudioBagMockup
                    labelConfig={labelDrafts[coffee.id] ?? labelConfigFromCoffee(coffee, 'es')}
                    finish={coffee.recommendedBag}
                    size="sm"
                    className="w-full"
                  />
                </div>
                <div className="mt-3 pt-2.5 border-t border-[#444444]/10">
                  <h3 className="font-gratitud-display text-sm font-bold text-[#222220] group-hover:text-[#C24600] transition-colors">
                    {coffee.commercialName}
                  </h3>
                  <p className="text-[11px] text-[#5A5A56] mt-0.5 truncate">
                    {coffee.variety} · {coffee.presentation}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 3. CATAS PARA REGALAR + ORIGEN / PROCESOS */}
      <section className="py-14 sm:py-16 border-b border-[#444444]/12">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-10 items-stretch">
          {/* Catas para regalar */}
          <article className="lg:col-span-6 bg-white rounded-2xl border border-[#444444]/12 overflow-hidden flex flex-col justify-between">
            <div className="grid sm:grid-cols-12 items-stretch flex-1">
              <div className="sm:col-span-5 relative min-h-[220px] bg-[#ECEAE2]">
                <Image
                  src={ASSETS.generated.gratitudCatasRegalo}
                  alt="Caja de regalo artesanal con café y taza cerámica para experiencias de cata"
                  fill
                  sizes="(max-width: 640px) 100vw, 280px"
                  className="object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="sm:col-span-7 p-6 sm:p-8 flex flex-col justify-between space-y-5">
                <div className="space-y-3">
                  <span className="block w-8 h-[2px] bg-[#FF6100]" aria-hidden="true" />
                  <h2 className="font-gratitud-display text-2xl font-bold text-[#222220] text-balance">
                    Catas para regalar y compartir
                  </h2>
                  <p className="text-sm text-[#444444] leading-relaxed">
                    Cuatro modalidades pensadas para explorar aromas y procesos: {TASTING_MODALITIES.map((m) => m.title.toLowerCase()).join(', ')}.
                  </p>
                </div>
                <div>
                  <Link
                    href={ROUTES.gratitud.catas}
                    className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#C24600] hover:bg-[#A63B00] rounded-lg transition-colors"
                  >
                    <Gift className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
                    Descubrir experiencias
                  </Link>
                </div>
              </div>
            </div>
          </article>

          {/* Origen / procesos */}
          <article className="lg:col-span-6 bg-white rounded-2xl border border-[#444444]/12 overflow-hidden flex flex-col justify-between">
            <div className="grid sm:grid-cols-12 items-stretch flex-1">
              <div className="sm:col-span-7 p-6 sm:p-8 flex flex-col justify-between space-y-5 order-2 sm:order-1">
                <div className="space-y-3">
                  <span className="block w-8 h-[2px] bg-[#FF6100]" aria-hidden="true" />
                  <h2 className="font-gratitud-display text-2xl font-bold text-[#222220] text-balance">
                    Origen y procesos
                  </h2>
                  <p className="text-sm text-[#444444] leading-relaxed">
                    Microlotes de altura en regiones como Bruselas, Huila, con fermentaciones en
                    mossto anaeróbico, choque térmico e hidrohoney. Solicitudes institucionales e
                    internacionales bajo cotización personalizada.
                  </p>
                </div>
                <div>
                  <a
                    href={buildWhatsAppUrl(
                      'Hola, quisiera solicitar una cotización institucional o internacional de Gratitud Coffee.'
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-sm font-semibold text-[#34483C] hover:underline"
                  >
                    <Globe className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
                    Solicitar cotización
                    <ArrowRight className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
                  </a>
                </div>
              </div>
              <div className="sm:col-span-5 relative min-h-[220px] bg-[#ECEAE2] order-1 sm:order-2">
                <Image
                  src={ASSETS.generated.gratitudOrigenCerezas}
                  alt="Cerezas maduras de café colombiano en montañas andinas al amanecer"
                  fill
                  sizes="(max-width: 640px) 100vw, 280px"
                  className="object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>
          </article>
        </div>
      </section>

      {/* 4. AGENDA DEL ESPACIO (Tarjetas horizontales visuales y usables) */}
      <section className="py-14 sm:py-16 border-b border-[#444444]/12 bg-white">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-4 space-y-4">
            <span className="block w-8 h-[2px] bg-[#FF6100]" aria-hidden="true" />
            <h2 className="font-gratitud-display text-3xl font-bold text-[#222220] leading-tight text-balance">
              Agenda del espacio
            </h2>
            <p className="text-sm text-[#444444] leading-relaxed">
              Un lugar en Modelia para aprender sobre café, conversar y también hacer pausa. Cada
              encuentro distingue claramente qué marca organiza y el lugar previsto.
            </p>
            <div className="flex flex-wrap items-center gap-4 pt-1">
              <Link
                href={ROUTES.gratitud.agenda}
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#34483C] hover:underline"
              >
                <Calendar className="w-4 h-4 text-[#C24600]" strokeWidth={1.5} aria-hidden="true" />
                Ver agenda completa
                <ArrowRight className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
              </Link>
              <Link
                href={ROUTES.gratitud.espacio}
                className="text-sm font-medium text-[#5A5A56] hover:text-[#222220] underline underline-offset-4"
              >
                El espacio
              </Link>
            </div>
          </div>

          <div className="lg:col-span-8 grid sm:grid-cols-2 gap-5">
            {agendaPreview.map((ev) => (
              <Link
                key={ev.id}
                href={ROUTES.gratitud.agenda}
                className="group bg-[#F6F5F0] rounded-2xl border border-[#444444]/10 p-4 flex items-center gap-4 hover:border-[#C24600]/40 transition-colors"
              >
                <div className="relative w-24 h-28 sm:w-28 sm:h-32 rounded-xl overflow-hidden shrink-0 bg-[#ECEAE2]">
                  {ev.imagePath && (
                    <Image
                      src={ev.imagePath}
                      alt={ev.title}
                      fill
                      sizes="112px"
                      className="object-cover group-hover:scale-105 transition-transform duration-300"
                      referrerPolicy="no-referrer"
                    />
                  )}
                </div>
                <div className="min-w-0 space-y-1.5">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-[#C24600]">
                    {ev.dateTimeLabel}
                  </p>
                  <h3 className="font-gratitud-display text-base font-bold text-[#222220] leading-snug group-hover:text-[#C24600] transition-colors">
                    {ev.title}
                  </h3>
                  <p className="text-xs text-[#444444] line-clamp-2">{ev.description}</p>
                  <p className="text-[11px] text-[#34483C] font-semibold pt-0.5">
                    Organiza: {ev.organizerLabel}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 5. MEDITATION KIT (Foto real generada + narrativa) */}
      <section className="py-14 sm:py-16 border-b border-[#444444]/12">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6">
            <div className="relative aspect-[4/3] w-full rounded-2xl overflow-hidden border border-[#444444]/12 bg-[#ECEAE2]">
              <Image
                src={ASSETS.generated.gratitudMeditationKit}
                alt="Meditation Kit de Gratitud Coffee con café, taza cerámica, cuenco, salvia, palo santo, incienso y vela"
                fill
                sizes="(max-width: 1024px) 100vw, 560px"
                className="object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>

          <div className="lg:col-span-6 space-y-5">
            <span className="block w-8 h-[2px] bg-[#FF6100]" aria-hidden="true" />
            <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#C24600]">
              Gratitud Coffee · Edición ritual
            </p>
            <h2 className="font-gratitud-display text-3xl sm:text-4xl font-bold text-[#222220] text-balance">
              {MEDITATION_KIT.name}
            </h2>
            <p className="text-sm sm:text-base text-[#444444] leading-relaxed">
              {MEDITATION_KIT.subtitle} Incluye {MEDITATION_KIT.contents.join(', ').toLowerCase()}.
            </p>
            <p className="text-xs text-[#5A5A56]">{MEDITATION_KIT.commercialStatus}</p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link
                href={ROUTES.gratitud.meditationKitLanding}
                className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#C24600] hover:bg-[#A63B00] rounded-lg transition-colors"
              >
                <Coffee className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
                Conocer el Meditation Kit
              </Link>
              <Link
                href={ROUTES.gratitud.meditationKitProduct}
                className="text-sm font-semibold text-[#34483C] hover:underline"
              >
                Ver ficha de producto
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 6. ATENCIÓN A EMPRESAS + VÍNCULO CON ALMAS EN GRATITUD */}
      <section className="py-14 sm:py-16 bg-white">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-7 bg-[#F6F5F0] rounded-2xl border border-[#444444]/12 p-8 flex flex-col justify-between space-y-5">
            <div className="space-y-3">
              <span className="block w-8 h-[2px] bg-[#FF6100]" aria-hidden="true" />
              <h2 className="font-gratitud-display text-2xl sm:text-3xl font-bold text-[#222220]">
                Atención a empresas y venta institucional
              </h2>
              <p className="text-sm text-[#444444] leading-relaxed max-w-xl">
                Regalos corporativos, experiencias de cata privadas y café de especialidad para
                equipos y oficinas bajo cotización a medida.
              </p>
            </div>
            <div>
              <Link
                href={ROUTES.gratitud.catas}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#34483C] hover:bg-[#27372D] rounded-lg transition-colors"
              >
                Conocer soluciones para empresas
                <ArrowRight className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5 bg-[#29251F] text-[#FAF7F2] rounded-2xl p-8 flex flex-col justify-between space-y-5">
            <div className="space-y-3">
              <div className="flex items-center gap-2.5">
                <RadiantSunMotif className="w-6 h-6 text-[#C6A56D]" />
                <span className="text-xs font-semibold tracking-[0.14em] uppercase text-[#C6A56D]">
                  Proyecto hermano
                </span>
              </div>
              <h2 className="font-almas-display text-2xl font-semibold">Almas en Gratitud</h2>
              <p className="text-sm text-[#DDD5C7] leading-relaxed">
                El proyecto de acompañamiento espiritual de Felipe Trujillo. Algunas experiencias se
                realizan en nuestro espacio de Modelia, con agenda e identidad independientes.
              </p>
            </div>
            <div>
              <Link
                href={ROUTES.almas.home}
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#C6A56D] hover:text-white transition-colors"
              >
                Visitar Almas en Gratitud
                <ArrowRight className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
