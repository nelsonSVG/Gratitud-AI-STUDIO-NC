/**
 * Galería de Experiencias de Almas en Gratitud.
 * Para agregar una foto: copiar el archivo a public/assets/almas/galeria/ y
 * añadir un objeto a esta lista. `wide` ocupa dos columnas en escritorio y
 * `tall` dos filas. `caption` es opcional y se muestra en el visor.
 */
export interface AlmasGalleryItem {
  src: string;
  alt: string;
  caption?: string;
  wide?: boolean;
  wideMd?: boolean;
  tall?: boolean;
}

export const ALMAS_GALLERY: AlmasGalleryItem[] = [
  {
    src: 'https://9fdrzz9xg44cqkxu.public.blob.vercel-storage.com/assets/almas/galeria/salon-encuentro-3.jpg',
    alt: 'Salón de encuentro en Gratitud Coffee con altar, velas, flores y banderines de oración bajo luz morada',
    caption: 'Encuentros y rituales en el espacio de Gratitud Coffee',
    wide: true,
  },
  {
    src: 'https://9fdrzz9xg44cqkxu.public.blob.vercel-storage.com/assets/almas/galeria/encuentro-guitarra.jpg',
    alt: 'Felipe Trujillo tocando guitarra acústica junto a un altar con flores, velas y humo de sahumerio',
    caption: 'Música y palabra en los encuentros de Almas en Gratitud',
    tall: true,
  },
  {
    src: 'https://9fdrzz9xg44cqkxu.public.blob.vercel-storage.com/assets/almas/galeria/salon-encuentro-1.jpg',
    alt: 'Mesa de trabajo del salón con velas, libros, una figura de Buda y banderines de oración',
    wideMd: true,
  },
  {
    src: 'https://9fdrzz9xg44cqkxu.public.blob.vercel-storage.com/assets/almas/galeria/salon-encuentro-2.jpg',
    alt: 'Detalle del altar del salón con velas, un cuenco tibetano y una figura de Buda',
  },
];
