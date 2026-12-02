'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, Globe, MapPin } from 'lucide-react';
import { ROUTES, buildWhatsAppUrl } from '@/lib/links';
import { VISUAL_PHOTOS } from '@/lib/visual-assets';
import { useCatalogStore } from '@/lib/catalog-store';
import { labelConfigFromCoffee } from '@/lib/label-svg';
import { MEDITATION_KIT, SHARED_EVENTS, TASTING_MODALITIES } from '@/lib/data/shared';
import { StudioBagMockup } from '@/components/shared/StudioBagMockup';
import { GsapScrollScope } from '@/components/shared/GsapParallaxLayer';
import { VisualArtwork } from '@/components/shared/VisualArtwork';

export function GratitudHomeView() {
  const { publicCoffees, labelDrafts } = useCatalogStore();
  const featuredCoffees = [
    'samsara-ombligon', 'ancestros-blend', 'papayo-hidrohoney', 'competencia-geisha',
  ].map((id) => publicCoffees.find((coffee) => coffee.id === id))
    .filter((coffee): coffee is NonNullable<typeof coffee> => Boolean(coffee));

  return (
    <GsapScrollScope>
      <main className="visual-journal flex-1">
        <section className="journal-hero journal-container" aria-labelledby="gratitud-home-title">
          <div className="journal-hero-copy">
            <h1 id="gratitud-home-title">Café para encontrarnos</h1>
            <p className="journal-lead">
              Cafés de especialidad, catas y un espacio para encontrarnos en Modelia, Bogotá.
            </p>
            <div className="journal-actions">
              <Link href={ROUTES.gratitud.cafes} className="journal-button">
                Explorar cafés <ArrowRight size={20} strokeWidth={1.5} aria-hidden="true" />
              </Link>
              <Link href={ROUTES.gratitud.catas} className="journal-button journal-button-outline">
                Conocer las catas
              </Link>
            </div>
          </div>
          <VisualArtwork name="solarCoffee" priority className="journal-hero-art" />
        </section>

        <section className="journal-container journal-section" aria-labelledby="home-coffees">
          <div className="journal-section-heading">
            <div>
              <h2 id="home-coffees">Nuestros cafés</h2>
              <p>{publicCoffees.length} referencias de especialidad, cada una con su carácter en taza.</p>
            </div>
            <Link href={ROUTES.gratitud.cafes} className="journal-text-link">
              Ver todos los cafés <ArrowRight size={20} strokeWidth={1.5} aria-hidden="true" />
            </Link>
          </div>
          <div className="journal-products">
            {featuredCoffees.map((coffee) => (
              <Link key={coffee.id} href={ROUTES.gratitud.cafes} className="journal-product">
                <div className="journal-product-image" data-gsap-bag>
                  <StudioBagMockup
                    labelConfig={labelDrafts[coffee.id] ?? labelConfigFromCoffee(coffee, 'es')}
                    finish={coffee.recommendedBag}
                    size="md"
                    className="w-full"
                  />
                </div>
                <h3>{coffee.commercialName}</h3>
                <p>{coffee.variety} · {coffee.presentation}</p>
              </Link>
            ))}
          </div>
        </section>

        <section className="journal-container journal-section journal-editorial" aria-labelledby="home-tastings">
          <figure className="journal-photo">
            <Image src={VISUAL_PHOTOS.pour.src} alt="Preparación conceptual de un café filtrado"
              width={397} height={212} sizes="(max-width: 760px) 100vw, 50vw" />
            <figcaption>Imagen conceptual</figcaption>
          </figure>
          <div className="journal-editorial-copy">
            <h2 id="home-tastings">Catas guiadas</h2>
            <p className="journal-lead">
              Una invitación a explorar aromas, procesos y matices. Para regalar, compartir
              o descubrir una nueva forma de disfrutar el café.
            </p>
            <ul className="journal-inline-list" aria-label="Modalidades de cata">
              {TASTING_MODALITIES.map((modality) => (
                <li key={modality.id}><Link href={ROUTES.gratitud.catas}>{modality.title}</Link></li>
              ))}
            </ul>
            <Link href={ROUTES.gratitud.catas} className="journal-button journal-button-outline">
              Explorar catas <ArrowRight size={20} strokeWidth={1.5} aria-hidden="true" />
            </Link>
          </div>
        </section>

        <section className="journal-container journal-section journal-editorial journal-editorial-reverse" aria-labelledby="home-venue">
          <div className="journal-editorial-copy">
            <h2 id="home-venue">El espacio</h2>
            <p className="journal-lead">
              Un lugar para compartir café, conversar y encontrarnos en Modelia.
              Conoce el espacio y escríbenos para coordinar tu visita.
            </p>
            <p className="journal-location"><MapPin size={20} strokeWidth={1.5} aria-hidden="true" /> Modelia, Bogotá</p>
            <Link href={ROUTES.gratitud.espacio} className="journal-text-link">
              Conocer el espacio <ArrowRight size={20} strokeWidth={1.5} aria-hidden="true" />
            </Link>
          </div>
          <figure className="journal-photo journal-photo-real">
            <Image src={VISUAL_PHOTOS.venue.src}
              alt="Barra real de Gratitud Coffee en Modelia, con métodos de café filtrado"
              width={1800} height={1013} sizes="(max-width: 760px) 100vw, 50vw" />
          </figure>
        </section>

        <section className="journal-container journal-section journal-editorial" aria-labelledby="home-kit">
          <figure className="journal-photo">
            <Image src={VISUAL_PHOTOS.kit.src}
              alt="Bodegón conceptual de una pausa con café y elementos de meditación"
              width={397} height={176} sizes="(max-width: 760px) 100vw, 50vw" />
            <figcaption>Imagen conceptual. Consulta los contenidos en la ficha del producto.</figcaption>
          </figure>
          <div className="journal-editorial-copy journal-kit-copy">
            <h2 id="home-kit">{MEDITATION_KIT.name}</h2>
            <p className="journal-lead">{MEDITATION_KIT.subtitle}</p>
            <p>{MEDITATION_KIT.commercialStatus}</p>
            <div className="journal-actions">
              <Link href={ROUTES.gratitud.meditationKitLanding} className="journal-button journal-button-outline">
                Conocer el kit
              </Link>
              <Link href={ROUTES.gratitud.meditationKitProduct} className="journal-text-link">
                Ver ficha de producto <ArrowRight size={20} strokeWidth={1.5} aria-hidden="true" />
              </Link>
            </div>
            <VisualArtwork name="meditation" className="journal-small-art" />
          </div>
        </section>

        <section className="journal-container journal-section journal-agenda" aria-labelledby="home-agenda">
          <div>
            <h2 id="home-agenda">Agenda</h2>
            <p className="journal-lead">Catas, encuentros y experiencias para seguir compartiendo.</p>
            <Link href={ROUTES.gratitud.agenda} className="journal-text-link">
              Consultar agenda <ArrowRight size={20} strokeWidth={1.5} aria-hidden="true" />
            </Link>
          </div>
          <div>
            {SHARED_EVENTS.slice(0, 3).map((event) => (
              <Link key={event.id} href={`${ROUTES.gratitud.agenda}?evento=${event.id}`} className="journal-event">
                <div>
                  <h3>{event.title}</h3>
                  <p>{event.dateTimeLabel}</p>
                  <p className="journal-event-organizer">Organiza: {event.organizerLabel}</p>
                </div>
                <ArrowRight size={20} strokeWidth={1.5} aria-hidden="true" />
              </Link>
            ))}
          </div>
        </section>

        <section className="journal-container journal-section journal-agenda" aria-labelledby="home-business">
          <div>
            <h2 id="home-business">Para compartir en equipo</h2>
            <p className="journal-lead">
              Regalos corporativos, catas privadas y café de especialidad para equipos y oficinas.
            </p>
            <Link href={ROUTES.gratitud.catas} className="journal-text-link">
              Conocer soluciones para empresas <ArrowRight size={20} strokeWidth={1.5} aria-hidden="true" />
            </Link>
          </div>
          <div className="journal-business-copy">
            <h3>Variedades, regiones y procesos</h3>
            <p>Conoce los procesos y notas de cada referencia en el catálogo. Solicitudes
              institucionales e internacionales bajo cotización personalizada.</p>
            <a href={buildWhatsAppUrl('Hola, quisiera solicitar una cotización institucional o internacional de Gratitud Coffee.')}
              target="_blank" rel="noopener noreferrer" className="journal-text-link">
              <Globe size={20} strokeWidth={1.5} aria-hidden="true" /> Solicitar cotización
            </a>
            <Link href={ROUTES.almas.home} className="journal-text-link">
              Conocer Almas en Gratitud <ArrowRight size={20} strokeWidth={1.5} aria-hidden="true" />
            </Link>
          </div>
        </section>
      </main>
    </GsapScrollScope>
  );
}
