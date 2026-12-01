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

export default function PrototypeReviewIndexPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#F6F5F0] text-[#2C2C2A]">
      <PrototypeNavStrip activeContext="index" />

      <main className="flex-1">
        {/* Cabecera del índice de revisión */}
        <section className="bg-white border-b border-[#444444]/12">
          <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
            <div className="flex items-start gap-3 p-4 rounded-xl bg-[#FFF1E8] border border-[#C24600]/25 text-xs text-[#7D2C00] max-w-3xl mb-8">
              <Info className="w-4 h-4 shrink-0 mt-0.5" strokeWidth={1.5} aria-hidden="true" />
              <p className="leading-relaxed">
                <strong>Herramienta de revisión del prototipo:</strong> esta ruta raíz es un índice
                interno para revisar ambos sitios y el panel local. No representa la futura
                homepage pública de ninguna de las dos marcas.
              </p>
            </div>

            <div className="max-w-3xl space-y-4">
              <h1 className="font-gratitud-display text-3xl sm:text-5xl font-bold text-[#222220] text-balance">
                Prototipo navegable: Gratitud Coffee & Almas en Gratitud
              </h1>
              <p className="text-base text-[#444444] leading-relaxed">
                Arquitectura modular preparada para desplegar cada marca por separado en producción (
                <span className="font-data text-xs text-[#222220]">gratitud.shop</span> y{' '}
                <span className="font-data text-xs text-[#222220]">almasengratitud.com</span>)
                mediante un mapa de enlaces centralizado, mientras conviven en este entorno de
                revisión junto al panel administrativo unificado.
              </p>
            </div>

            {/* Dos accesos principales de marca */}
            <div className="mt-10 grid md:grid-cols-2 gap-6">
              <article className="bg-[#F6F5F0] rounded-2xl border border-[#444444]/15 p-8 flex flex-col justify-between space-y-6">
                <div className="space-y-4">
                  <img
                    src={ASSETS.logos.gratitud}
                    alt="Gratitud Coffee"
                    className="h-11 w-auto object-contain"
                    referrerPolicy="no-referrer"
                  />
                  <div className="text-xs text-[#5A5A56] flex flex-wrap gap-2">
                    <span>Modelia, Bogotá</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-data">Futuro dominio: {PRODUCTION_DOMAINS.gratitud}</span>
                  </div>
                  <h2 className="font-gratitud-display text-2xl font-bold text-[#222220]">
                    Café para encontrarnos
                  </h2>
                  <p className="text-sm text-[#444444] leading-relaxed">
                    Sitio comercial y editorial: selección de 18 cafés de especialidad, catas en
                    cuatro modalidades, el espacio en Modelia, agenda compartida y Meditation Kit.
                  </p>
                </div>

                <div className="space-y-4 pt-2 border-t border-[#444444]/12">
                  <div className="flex flex-wrap gap-x-4 gap-y-2 text-xs text-[#444444]">
                    <Link href={ROUTES.gratitud.cafes} className="hover:underline">
                      /cafes
                    </Link>
                    <Link href={ROUTES.gratitud.catas} className="hover:underline">
                      /catas
                    </Link>
                    <Link href={ROUTES.gratitud.espacio} className="hover:underline">
                      /espacio
                    </Link>
                    <Link href={ROUTES.gratitud.agenda} className="hover:underline">
                      /agenda
                    </Link>
                    <Link href={ROUTES.gratitud.meditationKitProduct} className="hover:underline">
                      /productos/meditation-kit
                    </Link>
                    <Link href={ROUTES.gratitud.meditationKitLanding} className="hover:underline">
                      /meditation-kit
                    </Link>
                  </div>

                  <Link
                    href={ROUTES.gratitud.home}
                    className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-[#F6F5F0] bg-[#34483C] hover:bg-[#27372D] rounded-lg transition-colors"
                  >
                    Abrir sitio Gratitud Coffee
                    <ArrowRight className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
                  </Link>
                </div>
              </article>

              <article className="bg-[#29251F] text-[#FAF7F2] rounded-2xl border border-[#C6A56D]/25 p-8 flex flex-col justify-between space-y-6">
                <div className="space-y-4">
                  <div className="inline-block bg-[#FAF7F2] px-3 py-1.5 rounded-lg">
                    <img
                      src={ASSETS.logos.almas}
                      alt="Almas en Gratitud"
                      className="h-10 w-auto object-contain"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div className="text-xs text-[#C6BEB0] flex flex-wrap gap-2">
                    <span>Felipe Trujillo</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-data">Futuro dominio: {PRODUCTION_DOMAINS.almas}</span>
                  </div>
                  <h2 className="font-almas-display text-2xl font-semibold">
                    Acompañamiento espiritual, formación y rituales
                  </h2>
                  <p className="text-sm text-[#DDD5C7] leading-relaxed">
                    Identidad personal de Felipe Trujillo: siete líneas de servicio, experiencia
                    2027, Ritual del Solsticio de Invierno, formación Magia I y podcast.
                  </p>
                </div>

                <div className="space-y-4 pt-2 border-t border-white/12">
                  <div className="flex flex-wrap gap-x-4 gap-y-2 text-xs text-[#DFC391]">
                    <Link href={ROUTES.almas.felipe} className="hover:underline">
                      /felipe
                    </Link>
                    <Link href={ROUTES.almas.servicios} className="hover:underline">
                      /servicios
                    </Link>
                    <Link href={ROUTES.almas.experiencias} className="hover:underline">
                      /experiencias
                    </Link>
                    <Link href={ROUTES.almas.formacion} className="hover:underline">
                      /formacion
                    </Link>
                    <Link href={ROUTES.almas.podcast} className="hover:underline">
                      /podcast
                    </Link>
                  </div>

                  <Link
                    href={ROUTES.almas.home}
                    className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-[#29251F] bg-[#C6A56D] hover:bg-[#D8BA86] rounded-lg transition-colors"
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
        <section className="py-12 border-b border-[#444444]/12">
          <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 space-y-6">
            <div>
              <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#C24600]">
                Herramientas locales de prototipo (sin autenticación ni servidor)
              </p>
              <h2 className="font-gratitud-display text-2xl font-bold text-[#222220] mt-1">
                Panel unificado para administrar ambas marcas
              </h2>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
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
                    className="bg-white rounded-xl border border-[#444444]/12 p-5 hover:border-[#C24600] transition-colors flex flex-col justify-between space-y-4"
                  >
                    <div className="space-y-2">
                      <Icon className="w-5 h-5 text-[#C24600]" strokeWidth={1.5} aria-hidden="true" />
                      <h3 className="font-gratitud-display text-base font-bold text-[#222220]">
                        {card.title}
                      </h3>
                      <p className="text-xs text-[#444444] leading-relaxed">{card.desc}</p>
                    </div>
                    <span className="text-xs font-semibold text-[#34483C] inline-flex items-center gap-1">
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
        <section className="py-12">
          <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-8">
            <div className="bg-white rounded-2xl border border-[#444444]/12 p-6 sm:p-8 space-y-4">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#C24600]">
                <ClipboardList className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
                Lista de datos pendientes de confirmar
              </div>
              <ul className="divide-y divide-[#444444]/10 text-xs">
                {PENDING_DATA_LIST.map((p) => (
                  <li key={p.item} className="py-3 space-y-0.5">
                    <p className="font-semibold text-[#222220]">
                      [{p.area}] {p.item}
                    </p>
                    <p className="text-[#5A5A56]">{p.reason}</p>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-white rounded-2xl border border-[#444444]/12 p-6 sm:p-8 space-y-4">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#34483C]">
                <Camera className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
                Inventario de fotografías (aportadas vs. pendientes)
              </div>
              <ul className="divide-y divide-[#444444]/10 text-xs">
                {PHOTO_INVENTORY.map((ph) => (
                  <li key={ph.id} className="py-3 space-y-0.5">
                    <p className="font-semibold text-[#222220]">
                      {ph.category === 'original_aportado'
                        ? 'Original aportado'
                        : ph.category === 'referencia_flyer'
                          ? 'Referencia'
                          : 'Fotografía necesaria'}{' '}
                      · {ph.title}
                    </p>
                    <p className="text-[#444444]">{ph.usage}</p>
                    <p className="text-[#5A5A56]">{ph.notes}</p>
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
