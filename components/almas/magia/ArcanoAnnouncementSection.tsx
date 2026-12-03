import Link from 'next/link';
import {ArrowRight} from 'lucide-react';
import {ARCANO_PREVIEW} from '@/lib/almas/magia-data';
import {SeedOfLife, StarDivider} from '@/components/almas/magia/SacredMarks';
import CardFan from '@/components/almas/magia/CardFan';
import {randomArcanoNumbers} from '@/lib/almas/random-cards';

export default function ArcanoAnnouncementSection() {
  const cards = randomArcanoNumbers(5);
  return (
    <section id="arcano-2027" className="border-b border-[#E6E0D6] py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-[28px] bg-[#0F0B18] px-6 py-10 sm:px-12 sm:py-14">
          <div aria-hidden="true" className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-[#4A2F7A]/40 blur-3xl" />
          <div aria-hidden="true" className="pointer-events-none absolute -bottom-40 -left-24 h-96 w-96 rounded-full bg-[#2A1E44]/70 blur-3xl" />
          <SeedOfLife className="pointer-events-none absolute -right-10 bottom-0 h-56 w-56 text-[#E3B65C]/10" />

          <div className="relative grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-5">
              <div className="mx-auto w-full max-w-[380px]">
                <CardFan cards={cards} />
              </div>
            </div>

            <div className="lg:col-span-7">
              <StarDivider className="mb-5 text-[#E3B65C]" />
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#E3B65C]">{ARCANO_PREVIEW.status}</p>
              <h2 className="mt-3 font-serif text-3xl font-semibold tracking-tight text-[#F6F0E6] [text-wrap:balance] sm:text-4xl lg:text-5xl">
                {ARCANO_PREVIEW.title}
              </h2>
              <p className="mt-3 text-lg font-medium text-[#C9BFD6]">{ARCANO_PREVIEW.subtitle}</p>
              <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#D6CDE0]">{ARCANO_PREVIEW.description}</p>
              <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-[#9C93AC]">{ARCANO_PREVIEW.disclaimer}</p>
              <div className="mt-8">
                <Link
                  href="/arcano-2027"
                  className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-full bg-[#E3B65C] px-7 text-base font-semibold text-[#120D1C] transition-colors duration-150 hover:bg-[#F2D79B] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E3B65C]"
                >
                  Descubre tu arcano del 2027
                  <ArrowRight className="h-5 w-5" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
