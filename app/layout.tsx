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
import { DemoProvider } from '@/lib/demo-store';
import { ConciergeChatWidget } from '@/components/shared/ConciergeChatWidget';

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
  title: 'Gratitud Coffee & Almas en Gratitud — Prototipo Navegable',
  description:
    'Prototipo frontend navegable para Gratitud Coffee (Modelia, Bogotá), Almas en Gratitud (Felipe Trujillo) y su panel unificado de catálogo, inventario, etiquetas SVG y mockups.',
  openGraph: {
    title: 'Gratitud Coffee & Almas en Gratitud — Prototipo Navegable',
    description:
      'Prototipo frontend navegable para Gratitud Coffee y Almas en Gratitud.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Gratitud Coffee & Almas en Gratitud — Prototipo Navegable',
    description:
      'Prototipo frontend navegable para Gratitud Coffee y Almas en Gratitud.',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="es"
      className={`${poppins.variable} ${adventPro.variable} ${archivo.variable} ${bodoniModa.variable} ${sourceSans3.variable} ${dancingScript.variable} ${fredoka.variable} ${jetbrainsMono.variable}`}
    >
      <body suppressHydrationWarning className="min-h-screen flex flex-col antialiased">
        <DemoProvider>
          {children}
          <ConciergeChatWidget />
        </DemoProvider>
      </body>
    </html>
  );
}
