import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Clock, MapPin, MessageCircle } from 'lucide-react';
import { ASSETS, ROUTES, buildWhatsAppUrl } from '@/lib/links';
import { CoffeeRitualSunMotif } from '@/components/almas/SacredGeometry';

export function SpaceView() {
  return (
    <main className="flex-1 bg-[#F6F5F0] text-[#2C2C2A]">
      <section className="border-b border-[#444444]/12 bg-white">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 py-12 grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-5">
            <div className="flex items-center gap-2.5">
              <CoffeeRitualSunMotif className="w-6 h-6 text-[#C24600]" />
              <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#C24600]">
                Modelia, Bogotá · Gratitud Coffee
              </p>
            </div>
            <h1 className="font-gratitud-display text-3xl sm:text-4xl font-bold text-[#222220] text-balance">
              Un espacio para hacer pausa y compartir saberes
            </h1>
            <p className="text-base text-[#444444] leading-relaxed">
              Gratitud Coffee nace como un punto de encuentro en Modelia donde el café de
              especialidad convive con la conversación tranquila, la escucha y experiencias
              organizadas junto a Almas en Gratitud.
            </p>
            <div className="p-4 rounded-xl bg-[#F6F5F0] border border-[#444444]/12 space-y-2 text-xs text-[#444444]">
              <p className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-[#C24600] shrink-0" strokeWidth={1.5} aria-hidden="true" />
                <span>
                  <strong>Ubicación:</strong> Modelia, Bogotá · Dirección exacta pendiente de confirmar
                </span>
              </p>
              <p className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-[#C24600] shrink-0" strokeWidth={1.5} aria-hidden="true" />
                <span>
                  <strong>Horarios de atención:</strong> Pendientes de confirmar
                </span>
              </p>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative aspect-[4/3] w-full rounded-2xl overflow-hidden border border-[#444444]/12 bg-[#ECEAE2]">
              <Image
                src={ASSETS.photos.espacioInterior}
                alt="Sala interior de experiencias y encuentro en Gratitud Coffee, Modelia"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 560px"
                className="object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <p className="text-xs text-[#5A5A56] mt-2">
              Fotografía real aportada del espacio interior de encuentros en Gratitud Coffee.
            </p>
          </div>
        </div>
      </section>

      <section className="py-12">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 grid md:grid-cols-2 gap-8 items-stretch">
          <div className="bg-white rounded-2xl border border-[#444444]/12 overflow-hidden flex flex-col justify-between">
            <div className="relative aspect-[16/10] w-full bg-[#ECEAE2]">
              <Image
                src={ASSETS.generated.gratitudHeroPour}
                alt="Preparación de café en métodos filtrados en la barra de Gratitud Coffee"
                fill
                sizes="(max-width: 768px) 100vw, 560px"
                className="object-cover object-right"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="p-6 space-y-1.5">
              <p className="font-gratitud-display text-lg font-bold text-[#222220]">
                Barra de especialidad y métodos filtrados
              </p>
              <p className="text-xs text-[#5A5A56]">
                Preparaciones artesanales pensadas para el encuentro pausado y la cata.
              </p>
            </div>
          </div>
          <div className="bg-white rounded-2xl border border-[#444444]/12 p-8 flex flex-col justify-between space-y-6">
            <div className="space-y-3">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#856632]">
                Convivencia entre dos marcas
              </p>
              <h2 className="font-gratitud-display text-2xl font-bold text-[#222220]">
                Café cotidiano y actividades de Almas en Gratitud
              </h2>
              <p className="text-sm text-[#444444] leading-relaxed">
                Gratitud Coffee funciona como espacio anfitrión y tienda de café de especialidad.
                Cuando Almas en Gratitud convoca rituales o encuentros en esta sala, la agenda
                indica explícitamente qué marca organiza y cuál es el lugar.
              </p>
            </div>
            <div className="flex flex-wrap gap-4 pt-2">
              <Link
                href={ROUTES.gratitud.agenda}
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#34483C] hover:underline"
              >
                Consultar agenda del espacio
                <ArrowRight className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
              </Link>
              <a
                href={buildWhatsAppUrl(
                  'Hola, quisiera consultar horarios y dirección confirmada del espacio Gratitud Coffee en Modelia.'
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#C24600] hover:underline"
              >
                <MessageCircle className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
                Consultar visita por WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
