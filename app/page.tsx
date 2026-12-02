import React from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  Boxes,
  Camera,
  ClipboardList,
  FolderKanban,
  Image as ImageIcon,
  Info,
  Tag,
} from 'lucide-react';
import { ASSETS, PRODUCTION_DOMAINS, ROUTES } from '@/lib/links';
import { PENDING_DATA_LIST, PHOTO_INVENTORY } from '@/lib/data/brands';
import { PrototypeNavStrip } from '@/components/shared/PrototypeNavStrip';
import { BrandFooter } from '@/components/shared/BrandFooter';
import {
  AlmasServiceIllustration,
  CoffeeSunMandalaArt,
  HolisticPlate,
} from '@/components/shared/HolisticLineArt';

export default function PrototypeReviewIndexPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#F6F5F0] text-[#222220]">
      <PrototypeNavStrip activeContext="index" />

      <main className="flex-1">
        {/* Cabecera luminosa del índice de revisión */}
        <section className="border-b border-dashed border-[#D6D1C7] bg-white">
          <div className="w-full px-5 sm:px-8 lg:px-12 py-12 sm:py-16">
            <div className="flex items-start gap-3 p-4 rounded-[12px] bg-[#F6F5F0] border border-dashed border-[#D6D1C7] text-xs text-[#5A5A56] max-w-3xl mb-8">
              <Info className="w-4 h-4 text-[#C24600] shrink-0 mt-0.5" strokeWidth={1.5} aria-hidden="true" />
              <p className="oryzo-body leading-relaxed">
                Herramienta de revisión del prototipo: esta ruta raíz es un índice interno para revisar
                ambos sitios y el panel local. No representa la futura homepage pública de ninguna de
                las dos marcas.
              </p>
            </div>

            <div className="max-w-5xl space-y-5">
              <p className="oryzo-label text-xs text-[#C24600]">
                Índice maestro · Arquitectura de marcas
              </p>
              <h1 className="oryzo-display text-4xl sm:text-5xl lg:text-[3.3rem] text-[#222220] text-balance">
                Prototipo navegable: Gratitud Coffee & Almas en Gratitud
              </h1>
              <p className="oryzo-body-lead text-lg sm:text-xl text-[#5A5A56] max-w-3xl">
                Arquitectura modular preparada para desplegar cada marca por separado en producción (
                <span className="font-data text-base text-[#222220]">gratitud.shop</span> y{' '}
                <span className="font-data text-base text-[#222220]">almasengratitud.com</span>)
                mediante un mapa de enlaces centralizado, junto al panel administrativo unificado.
              </p>
            </div>

            {/* Dos accesos principales de marca */}
            <div className="mt-12 grid md:grid-cols-2 gap-[18px]">
              <article className="bg-[#F6F5F0] rounded-[12px] border border-dashed border-[#D6D1C7] p-6 sm:p-8 flex flex-col justify-between space-y-6">
                <div className="space-y-4">
                  <div className="flex items-start justify-between gap-4">
                    <img
                      src={ASSETS.logos.gratitud}
                      alt="Gratitud Coffee"
                      className="h-9 w-auto object-contain"
                      referrerPolicy="no-referrer"
                    />
                    <HolisticPlate className="p-2.5 shrink-0">
                      <CoffeeSunMandalaArt className="w-16 h-16" />
                    </HolisticPlate>
                  </div>
                  <div className="oryzo-label text-xs text-[#5A5A56] flex flex-wrap gap-2">
                    <span>Modelia, Bogotá</span>
                    <span aria-hidden="true">/</span>
                    <span className="text-[#C24600]">Futuro dominio: {PRODUCTION_DOMAINS.gratitud}</span>
                  </div>
                  <h2 className="oryzo-heading text-2xl sm:text-[1.95rem] text-[#222220]">
                    Café para encontrarnos
                  </h2>
                  <p className="oryzo-body text-sm sm:text-base text-[#5A5A56]">
                    Sitio comercial y editorial en versión clara y holística: selección de 18 cafés
                    de especialidad, catas en cuatro modalidades, espacio real en Modelia, calendario
                    rápido de agenda y Meditation Kit.
                  </p>
                </div>

                <div className="space-y-5 pt-5 border-t border-dashed border-[#D6D1C7]">
                  <div className="flex flex-wrap gap-x-5 gap-y-2 oryzo-label text-[11px] text-[#5A5A56]">
                    <Link href={ROUTES.gratitud.cafes} className="underline underline-offset-4 hover:text-[#222220]">
                      /cafes
                    </Link>
                    <Link href={ROUTES.gratitud.catas} className="underline underline-offset-4 hover:text-[#222220]">
                      /catas
                    </Link>
                    <Link href={ROUTES.gratitud.espacio} className="underline underline-offset-4 hover:text-[#222220]">
                      /espacio
                    </Link>
                    <Link href={ROUTES.gratitud.agenda} className="underline underline-offset-4 hover:text-[#222220]">
                      /agenda
                    </Link>
                    <Link href={ROUTES.gratitud.meditationKitProduct} className="underline underline-offset-4 hover:text-[#222220]">
                      /productos/meditation-kit
                    </Link>
                    <Link href={ROUTES.gratitud.meditationKitLanding} className="underline underline-offset-4 hover:text-[#222220]">
                      /meditation-kit
                    </Link>
                  </div>

                  <Link
                    href={ROUTES.gratitud.home}
                    className="inline-flex items-center gap-2.5 px-6 py-3.5 text-xs oryzo-pill-cta"
                  >
                    Abrir sitio Gratitud Coffee
                    <ArrowRight className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
                  </Link>
                </div>
              </article>

              <article className="bg-[#FAF7F2] rounded-[12px] border border-dashed border-[#D6D1C7] p-6 sm:p-8 flex flex-col justify-between space-y-6">
                <div className="space-y-4">
                  <div className="flex items-start justify-between gap-4">
                    <img
                      src={ASSETS.logos.almas}
                      alt="Almas en Gratitud"
                      className="h-9 w-auto object-contain"
                      referrerPolicy="no-referrer"
                    />
                    <HolisticPlate tone="ivory" className="p-2.5 shrink-0">
                      <AlmasServiceIllustration motifId="tarot" className="w-16 h-16" />
                    </HolisticPlate>
                  </div>
                  <div className="oryzo-label text-xs text-[#5A5A56] flex flex-wrap gap-2">
                    <span>Felipe Trujillo</span>
                    <span aria-hidden="true">/</span>
                    <span className="text-[#C24600]">Futuro dominio: {PRODUCTION_DOMAINS.almas}</span>
                  </div>
                  <h2 className="oryzo-heading text-2xl sm:text-[1.95rem] text-[#29251F]">
                    Acompañamiento espiritual, formación y rituales
                  </h2>
                  <p className="oryzo-body text-sm sm:text-base text-[#5A5A56]">
                    Identidad personal de Felipe Trujillo: siete líneas de servicio, experiencia
                    2027, Ritual del Solsticio de Invierno, formación Magia I y podcast.
                  </p>
                </div>

                <div className="space-y-5 pt-5 border-t border-dashed border-[#D6D1C7]">
                  <div className="flex flex-wrap gap-x-5 gap-y-2 oryzo-label text-[11px] text-[#5A5A56]">
                    <Link href={ROUTES.almas.felipe} className="underline underline-offset-4 hover:text-[#29251F]">
                      /felipe
                    </Link>
                    <Link href={ROUTES.almas.servicios} className="underline underline-offset-4 hover:text-[#29251F]">
                      /servicios
                    </Link>
                    <Link href={ROUTES.almas.experiencias} className="underline underline-offset-4 hover:text-[#29251F]">
                      /experiencias
                    </Link>
                    <Link href={ROUTES.almas.formacion} className="underline underline-offset-4 hover:text-[#29251F]">
                      /formacion
                    </Link>
                    <Link href={ROUTES.almas.podcast} className="underline underline-offset-4 hover:text-[#29251F]">
                      /podcast
                    </Link>
                  </div>

                  <Link
                    href={ROUTES.almas.home}
                    className="inline-flex items-center gap-2.5 px-6 py-3.5 text-xs almas-pill-cta"
                  >
                    Abrir sitio Almas en Gratitud
                    <ArrowRight className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
                  </Link>
                </div>
              </article>
            </div>
          </div>
        </section>

        {/* Panel local de administración unificado */}
        <section className="py-12 sm:py-16 border-b border-dashed border-[#D6D1C7] bg-[#F6F5F0]">
          <div className="w-full px-5 sm:px-8 lg:px-12 space-y-8">
            <div className="space-y-2">
              <p className="oryzo-label text-xs text-[#34483C]">
                Herramientas locales de prototipo
              </p>
              <h2 className="oryzo-heading text-2xl sm:text-3xl text-[#222220]">
                Panel unificado para administrar ambas marcas
              </h2>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-[18px]">
              {[
                {
                  title: 'Catálogo unificado',
                  desc: '18 cafés del PDF, revisión Pentacle / Ombligón Decaf, vista de Almas y creación de borradores.',
                  href: ROUTES.admin.catalogo,
                  icon: FolderKanban,
                },
                {
                  title: 'Inventario local',
                  desc: 'Existencias como "Pendiente de registrar" sin ceros inventados y control de estado.',
                  href: ROUTES.admin.inventario,
                  icon: Boxes,
                },
                {
                  title: 'Estudio de Etiquetas',
                  desc: 'Modos híbridos (plantilla oficial, lienzo flexible o imagen subida), exportación PNG/SVG/PDF y sincronización.',
                  href: ROUTES.admin.etiquetas,
                  icon: Tag,
                },
                {
                  title: 'Mockups de empaque',
                  desc: 'Mapeo proyectivo sobre los 3 mockups oficiales (azul, transparente y rojo solo Navidad) y descarga PNG.',
                  href: ROUTES.admin.mockups,
                  icon: ImageIcon,
                },
              ].map((card) => {
                const Icon = card.icon;
                return (
                  <Link
                    key={card.href}
                    href={card.href}
                    className="bg-white rounded-[12px] border border-dashed border-[#D6D1C7] hover:border-[#34483C] p-6 transition-colors flex flex-col justify-between space-y-5"
                  >
                    <div className="space-y-3">
                      <Icon className="w-5 h-5 text-[#34483C]" strokeWidth={1.5} aria-hidden="true" />
                      <h3 className="oryzo-heading-sm text-lg text-[#222220]">
                        {card.title}
                      </h3>
                      <p className="oryzo-body text-sm text-[#5A5A56] leading-relaxed">{card.desc}</p>
                    </div>
                    <span className="oryzo-label text-xs text-[#34483C] underline underline-offset-4 inline-flex items-center gap-1.5">
                      Abrir módulo
                      <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.5} aria-hidden="true" />
                    </span>
                  </Link>
                );
              })}
            </div>
          </div>
        </section>

        {/* Datos pendientes e inventario fotográfico */}
        <section className="py-12 sm:py-16 bg-white">
          <div className="w-full px-5 sm:px-8 lg:px-12 grid lg:grid-cols-2 gap-[18px]">
            <div className="bg-[#F6F5F0] rounded-[12px] border border-dashed border-[#D6D1C7] p-6 sm:p-8 space-y-5">
              <div className="flex items-center gap-2 oryzo-label text-xs text-[#C24600]">
                <ClipboardList className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
                Lista de datos pendientes de confirmar
              </div>
              <ul className="divide-y divide-dashed divide-[#D6D1C7] text-xs">
                {PENDING_DATA_LIST.map((p) => (
                  <li key={p.item} className="py-3.5 space-y-1">
                    <p className="oryzo-label text-xs text-[#222220]">
                      [{p.area}] {p.item}
                    </p>
                    <p className="oryzo-body text-sm text-[#5A5A56]">{p.reason}</p>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-[#F6F5F0] rounded-[12px] border border-dashed border-[#D6D1C7] p-6 sm:p-8 space-y-5">
              <div className="flex items-center gap-2 oryzo-label text-xs text-[#222220]">
                <Camera className="w-4 h-4 text-[#C24600]" strokeWidth={1.5} aria-hidden="true" />
                Inventario de fotografías (aportadas vs. pendientes)
              </div>
              <ul className="divide-y divide-dashed divide-[#D6D1C7] text-xs">
                {PHOTO_INVENTORY.map((ph) => (
                  <li key={ph.id} className="py-3.5 space-y-1">
                    <p className="oryzo-label text-xs text-[#222220]">
                      {ph.category === 'original_aportado'
                        ? 'Original aportado'
                        : ph.category === 'referencia_flyer'
                          ? 'Referencia'
                          : 'Fotografía necesaria'}{' '}
                      / {ph.title}
                    </p>
                    <p className="oryzo-body text-sm text-[#222220]/85">{ph.usage}</p>
                    <p className="oryzo-body text-xs text-[#5A5A56]">{ph.notes}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      </main>

      <BrandFooter brandName="Gratitud Coffee & Almas en Gratitud" />
    </div>
  );
}
