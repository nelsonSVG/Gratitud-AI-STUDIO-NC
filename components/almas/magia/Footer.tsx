import Link from 'next/link';
import {BRAND_INFO} from '@/lib/almas/magia-data';
import {whatsappLink, WHATSAPP_MESSAGES} from '@/lib/almas/whatsapp';
import {CompassStar} from '@/components/almas/magia/SacredMarks';

const YEAR = new Date().getFullYear();

export default function Footer() {
  return (
    <footer className="bg-[#FAF8F4] pt-12 pb-28 md:pb-8">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-8 border-b border-[#E6E0D6] pb-8 md:flex-row md:items-center">
          <div>
            <Link href="/magia-i" aria-label="Almas en Gratitud, inicio">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/assets/almas/logos/ALMAS_1_363cccd7.svg"
                alt="Almas en Gratitud"
                width={118}
                height={52}
                referrerPolicy="no-referrer"
                className="h-10 w-auto"
              />
            </Link>
            <p className="mt-2 text-sm text-[#5E5C57]">
              {BRAND_INFO.brandName} · {BRAND_INFO.instructorName}
            </p>
          </div>

          <nav aria-label="Enlaces del pie de página" className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-[#4A4947]">
            <Link href="/magia-i#programa" className="hover:text-[#C74700]">Programa</Link>
            <Link href="/magia-i#docente" className="hover:text-[#C74700]">Docente</Link>
            <Link href="/magia-i#inscripcion" className="hover:text-[#C74700]">Precios</Link>
            <Link href="/arcano-2027" className="hover:text-[#C74700]">Arcano 2027</Link>
            <Link href="/magia-i#preguntas" className="hover:text-[#C74700]">Preguntas</Link>
          </nav>
        </div>

        <div className="mt-8 flex flex-col items-center justify-center gap-4 text-center">
          <CompassStar className="h-6 w-6 text-[#C74700]" />
          <a
            href={whatsappLink(WHATSAPP_MESSAGES.general)}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm font-medium text-[#C74700] hover:underline"
          >
            WhatsApp: {BRAND_INFO.whatsappDisplay}
          </a>
          <p className="text-[12px] text-[#6B6862]">
            © {YEAR} Almas en Gratitud. All Rights Reserved. | Built by{' '}
            <a
              href="https://svgvisual.com"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-[#C74700] transition hover:brightness-110"
            >
              SVG
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
