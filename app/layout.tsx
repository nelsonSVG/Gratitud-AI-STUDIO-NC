import type { Metadata } from 'next';
import {
  Advent_Pro,
  Archivo,
  Bodoni_Moda,
  Dancing_Script,
  Fredoka,
  JetBrains_Mono,
  Poppins,
  Source_Sans_3,
} from 'next/font/google';
import './globals.css';
import { CatalogProvider } from '@/lib/catalog-store';
import { ConciergeChatWidget } from '@/components/shared/ConciergeChatWidget';
import { headers } from 'next/headers';
import { getMeditationKit } from '@/lib/meditation-kit';
import { listPublishedCoffees } from '@/lib/products';
import { listPublicProductLabels } from '@/lib/public-product-labels';

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700', '800'],
  style: ['normal', 'italic'],
  variable: '--font-poppins',
  display: 'swap',
});

const adventPro = Advent_Pro({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-advent',
  display: 'swap',
});

const archivo = Archivo({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700', '800', '900'],
  style: ['normal', 'italic'],
  variable: '--font-archivo',
  display: 'swap',
});

const bodoniModa = Bodoni_Moda({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-bodoni',
  display: 'swap',
});

const sourceSans3 = Source_Sans_3({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-source-sans',
  display: 'swap',
});

const dancingScript = Dancing_Script({
  subsets: ['latin'],
  weight: ['600', '700'],
  variable: '--font-script',
  display: 'swap',
});

const fredoka = Fredoka({
  subsets: ['latin'],
  weight: ['600', '700'],
  variable: '--font-decaf',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://www.gratitud.shop'),
  title: {
    default: 'Gratitud Coffee · Café de especialidad en Modelia, Bogotá',
    template: '%s · Gratitud Coffee',
  },
  description:
    'Cafés de especialidad, catas guiadas, espacio en Modelia y Meditation Kit.',
  applicationName: 'Gratitud Coffee',
  alternates: { canonical: '/' },
  openGraph: {
    title: 'Gratitud Coffee · Café de especialidad en Modelia, Bogotá',
    description: 'Cafés de especialidad, catas guiadas, espacio en Modelia y Meditation Kit.',
    url: 'https://www.gratitud.shop',
    siteName: 'Gratitud Coffee',
    locale: 'es_CO',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Gratitud Coffee · Café de especialidad en Modelia, Bogotá',
    description: 'Cafés de especialidad, catas guiadas, espacio en Modelia y Meditation Kit.',
  },
  robots: { index: true, follow: true },
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const requestHeaders = await headers();
  const isAlmas = requestHeaders.get('x-gratitud-site') === 'almas';
  const course = requestHeaders.get('x-gratitud-surface') === 'course';
  const coffees = course || isAlmas ? [] : await listPublishedCoffees();
  const labels = await listPublicProductLabels(coffees);
  const kit = course ? null : await getMeditationKit();
  return (
    <html
      lang="es"
      className={`${poppins.variable} ${adventPro.variable} ${archivo.variable} ${bodoniModa.variable} ${sourceSans3.variable} ${dancingScript.variable} ${fredoka.variable} ${jetbrainsMono.variable}`}
    >
      <body suppressHydrationWarning className="min-h-screen flex flex-col antialiased">
        {course ? children : (
          <CatalogProvider key={JSON.stringify({ coffees, labels, kit })} initialCoffees={coffees} initialLabels={labels} initialKit={kit}>
            {children}
            <ConciergeChatWidget key={isAlmas ? 'almas' : 'gratitud'} brand={isAlmas ? 'almas' : 'gratitud'} />
          </CatalogProvider>
        )}
      </body>
    </html>
  );
}
