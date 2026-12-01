import type { Metadata } from 'next';
import { Archivo, Bodoni_Moda, Source_Sans_3, JetBrains_Mono } from 'next/font/google';
import './globals.css';
import { DemoProvider } from '@/lib/demo-store';

const archivo = Archivo({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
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
  weight: ['400', '500', '600', '700'],
  variable: '--font-source-sans',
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
      className={`${archivo.variable} ${bodoniModa.variable} ${sourceSans3.variable} ${jetbrainsMono.variable}`}
    >
      <body suppressHydrationWarning className="min-h-screen flex flex-col antialiased">
        <DemoProvider>{children}</DemoProvider>
      </body>
    </html>
  );
}
