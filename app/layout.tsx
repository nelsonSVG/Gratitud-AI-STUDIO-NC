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
import { RevealObserver } from '@/components/shared/RevealObserver';
import { SectionSnap } from '@/components/shared/SectionSnap';
import { BackToTop } from '@/components/shared/BackToTop';
import { PresentationScroll } from '@/components/shared/PresentationScroll';
import { ConciergeChatWidget } from '@/components/shared/ConciergeChatWidget';
import { headers } from 'next/headers';
import { getMeditationKit } from '@/lib/meditation-kit';
import { listPublishedCoffees } from '@/lib/products';
import { publicFallbackCoffees } from '@/lib/catalog-visibility';
import { listPublicProductLabels } from '@/lib/public-product-labels';
import { INITIAL_COFFEES } from '@/lib/data/coffees';
import type { LabelConfig } from '@/lib/types';
import type { MeditationKitRuntime } from '@/lib/kit-client';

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
    default: 'Gratitud Coffee | Specialty Coffee. Ancestral. Holistic.',
    template: '%s · Gratitud Coffee',
  },
  description:
    'Gratitud Coffee es café de especialidad ancestral y holístico en Modelia, Bogotá. Un espacio para el ritual de la taza, la calma y los saberes del origen.',
  applicationName: 'Gratitud Coffee',
  alternates: { canonical: '/' },
  openGraph: {
    title: 'Gratitud Coffee | Specialty Coffee. Ancestral. Holistic.',
    description: 'Gratitud Coffee es café de especialidad ancestral y holístico en Modelia, Bogotá. Un espacio para el ritual de la taza, la calma y los saberes del origen.',
    url: 'https://www.gratitud.shop',
    siteName: 'Gratitud Coffee',
    locale: 'es_CO',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Gratitud Coffee | Specialty Coffee. Ancestral. Holistic.',
    description: 'Gratitud Coffee es café de especialidad ancestral y holístico en Modelia, Bogotá. Un espacio para el ritual de la taza, la calma y los saberes del origen.',
  },
  robots: { index: true, follow: true },
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const requestHeaders = await headers();
  const isAlmas = requestHeaders.get('x-gratitud-site') === 'almas';
  const course = requestHeaders.get('x-gratitud-surface') === 'course';
  let coffees = course || isAlmas ? [] : publicFallbackCoffees(INITIAL_COFFEES);
  let labels: Record<string, LabelConfig> = {};
  let kit: MeditationKitRuntime | null = null;
  if (!course && !isAlmas) {
    try {
      coffees = await listPublishedCoffees();
      labels = await listPublicProductLabels(coffees);
    } catch {
      coffees = publicFallbackCoffees(INITIAL_COFFEES);
    }
    try {
      kit = await getMeditationKit();
    } catch {
      kit = null;
    }
  }
  return (
    <html
      lang="es"
      suppressHydrationWarning
      className={`${poppins.variable} ${adventPro.variable} ${archivo.variable} ${bodoniModa.variable} ${sourceSans3.variable} ${dancingScript.variable} ${fredoka.variable} ${jetbrainsMono.variable}`}
    >
      <body suppressHydrationWarning className="min-h-screen flex flex-col antialiased">
        <script
          dangerouslySetInnerHTML={{
            __html:
              "(function(){try{if(window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;document.documentElement.classList.add('reveal-ready');window.setTimeout(function(){if(!document.querySelector('[data-reveal].is-visible')){document.documentElement.classList.remove('reveal-ready');}},2500);}catch(e){}})();",
          }}
        />
        <RevealObserver />
        <SectionSnap />
        <BackToTop />
        <PresentationScroll />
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
