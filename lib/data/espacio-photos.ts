import { ASSETS } from '@/lib/links';
import type { LightboxItem } from '@/components/shared/PhotoLightbox';

/**
 * Fotos del Espacio de Gratitud Coffee para la home de Almas.
 * Las tres primeras son las del collage (las mismas de la Galería de
 * Experiencias); el visor continúa con el salón, la barra y el café reales
 * del espacio de Gratitud Coffee en Modelia.
 */
export const ESPACIO_PHOTOS: LightboxItem[] = [
  {
    src: 'https://9fdrzz9xg44cqkxu.public.blob.vercel-storage.com/assets/almas/galeria/salon-encuentro-3.jpg',
    alt: 'Salón de encuentro de Almas en Gratitud con altar, velas, flores y banderines bajo luz morada',
    caption: 'El salón de encuentro, con su altar y sus velas',
  },
  {
    src: 'https://9fdrzz9xg44cqkxu.public.blob.vercel-storage.com/assets/almas/galeria/encuentro-guitarra.jpg',
    alt: 'Felipe Trujillo tocando guitarra acústica junto a un altar con flores, velas y humo de sahumerio',
    caption: 'Encuentros con música y palabra',
  },
  {
    src: 'https://9fdrzz9xg44cqkxu.public.blob.vercel-storage.com/assets/almas/galeria/salon-encuentro-1.jpg',
    alt: 'Mesa de trabajo del salón con velas, libros, una figura de Buda y banderines de oración',
    caption: 'La mesa de trabajo del salón',
  },
  {
    src: 'https://9fdrzz9xg44cqkxu.public.blob.vercel-storage.com/assets/almas/galeria/salon-encuentro-2.jpg',
    alt: 'Detalle del altar del salón con velas, un cuenco tibetano y una figura de Buda',
    caption: 'Detalle del altar',
  },
  {
    src: 'https://9fdrzz9xg44cqkxu.public.blob.vercel-storage.com/assets/gratitud/fotos/venue-room.webp',
    alt: 'Sala real de Gratitud Coffee en Modelia con mesas y luz cálida',
    caption: 'La sala de Gratitud Coffee en Modelia',
  },
  {
    src: 'https://9fdrzz9xg44cqkxu.public.blob.vercel-storage.com/assets/gratitud/fotos/venue-bar.webp',
    alt: 'Barra real de Gratitud Coffee en Modelia',
    caption: 'La barra de Gratitud Coffee',
  },
  {
    src: ASSETS.photos.salaHolisticaWide,
    alt: 'Salón real de experiencias holísticas de Gratitud Coffee con mural y mesas',
    caption: 'El salón de experiencias holísticas',
  },
  {
    src: ASSETS.photos.barraOrigamiWide,
    alt: 'Barra de Gratitud Coffee con métodos Origami y máquina de espresso',
    caption: 'La barra y los métodos de filtrado',
  },
  {
    src: ASSETS.photos.estanteriaPosters,
    alt: 'Pared de Gratitud Coffee con láminas, vitrina de cafés y mesa',
    caption: 'La vitrina de cafés y las láminas del local',
  },
  {
    src: ASSETS.photos.rinconTarotVertical,
    alt: 'Rincón contemplativo del local con láminas de tarot, sillón gris y figura de Buda',
    caption: 'El rincón contemplativo',
  },
  {
    src: ASSETS.photos.puertaMesas,
    alt: 'Mesas redondas de Gratitud Coffee frente a la puerta plegable hacia la sala interior',
    caption: 'Las mesas frente a la sala interior',
  },
  {
    src: ASSETS.photos.espacioInterior,
    alt: 'Interior del espacio de experiencias holísticas de Gratitud Coffee',
    caption: 'El interior del espacio en Modelia',
  },
];
