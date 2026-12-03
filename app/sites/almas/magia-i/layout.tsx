import type {Metadata} from 'next';

const siteUrl = process.env.ALMAS_APP_URL || 'https://almasengratitud.com';
const description =
  'Formación introductoria de 8 módulos en vivo por Zoom con Felipe Trujillo. Fundamentos simbólicos, defensa, limpieza energética e integración consciente.';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'Almas en Gratitud — Curso de Magia I',
    template: '%s | Almas en Gratitud',
  },
  description,
  keywords: [
    'curso de magia',
    'Magia I',
    'tarot',
    'esoterismo',
    'simbolismo',
    'autoconocimiento',
    'Felipe Trujillo',
    'Almas en Gratitud',
    'curso online en vivo',
    'Bogotá',
    'Colombia',
  ],
  authors: [{name: 'Felipe Trujillo'}],
  creator: 'Almas en Gratitud',
  publisher: 'Almas en Gratitud',
  alternates: {canonical: '/magia-i'},
  robots: {index: true, follow: true},
  openGraph: {
    type: 'website',
    locale: 'es_CO',
    url: '/magia-i',
    siteName: 'Almas en Gratitud',
    title: 'Almas en Gratitud — Curso de Magia I',
    description: 'Formación introductoria de 8 módulos en vivo por Zoom con Felipe Trujillo. Inicio: 23 de noviembre de 2026.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Almas en Gratitud — Curso de Magia I',
    description: 'Formación introductoria de 8 módulos en vivo por Zoom con Felipe Trujillo.',
  },
};

export default function CourseLayout({children}: {children: React.ReactNode}) {
  return children;
}
