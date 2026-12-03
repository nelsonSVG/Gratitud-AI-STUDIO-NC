import ArcanoExperience from '@/components/almas/magia/ArcanoExperience';
import {randomArcanoNumbers} from '@/lib/almas/random-cards';

export const dynamic = 'force-dynamic';

export const metadata = {
  title: 'Descubre tu arcano del 2027',
  description:
    'Una experiencia gratuita de autoconocimiento a través del tarot, guiada por Felipe Trujillo. Descubre tu arcano para el 2027 con tu día y mes de nacimiento.',
};

const YEAR = new Date().getFullYear();

export default function Arcano2027Page() {
  const cards = randomArcanoNumbers(5);
  return (
    <div className="flex min-h-[100dvh] flex-col overflow-x-clip bg-[#0F0B18] text-[#F6F0E6]">
      <main className="flex-1">
        <ArcanoExperience initialCards={cards} groupUrl={process.env.ALMAS_WHATSAPP_GROUP_URL ?? ''} />
      </main>
      <footer className="px-5 pb-8 pt-2 text-center">
        <p className="text-[12px] text-[#9C93AC]">
          © {YEAR} Almas en Gratitud. All Rights Reserved. | Built by{' '}
          <a
            href="https://svgvisual.com"
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-[#E3B65C] transition hover:brightness-110"
          >
            SVG
          </a>
        </p>
      </footer>
    </div>
  );
}
