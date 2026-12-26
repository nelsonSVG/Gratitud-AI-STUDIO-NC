'use client';

import {useState} from 'react';
import Image from 'next/image';
import {ArrowUpRight} from 'lucide-react';
import {INSTRUCTOR_BIO} from '@/lib/almas/magia-data';
import {whatsappLink} from '@/lib/almas/whatsapp';
import {StarDivider} from '@/components/almas/magia/SacredMarks';
import TeacherDialog from '@/components/almas/magia/TeacherDialog';

export default function TeacherSection() {
  const [open, setOpen] = useState(false);

  return (
    <section id="docente" className="border-b border-[#E6E0D6] py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <StarDivider className="mb-4 text-[#C74700]" />
        <div className="overflow-hidden rounded-3xl border border-[#E6D9C8] bg-[#F7F2EA]">
          <div className="grid lg:grid-cols-[340px_minmax(0,1fr)]">
            <div className="flex justify-center p-6 pb-0 lg:block lg:p-0">
              <div className="relative h-44 w-44 overflow-hidden rounded-full shadow-[0_16px_40px_rgba(48,37,30,0.18)] ring-4 ring-white ring-offset-2 ring-offset-[#F7F2EA] lg:h-full lg:w-full lg:rounded-none lg:shadow-none lg:ring-0 lg:ring-offset-0">
                <Image
                  src="https://9fdrzz9xg44cqkxu.public.blob.vercel-storage.com/assets/almas/fotos/Felipe_Trujillo_a8cd5d0a.png"
                  alt="Felipe Trujillo, docente de Magia I"
                  fill
                  sizes="(max-width: 1024px) 176px, 340px"
                  className="object-cover object-[center_15%]"
                />
              </div>
            </div>

            <div className="p-6 text-center sm:p-8 lg:p-10 lg:text-left">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#C74700]">Docente de Magia I</p>
              <h2 className="mt-2 text-4xl font-semibold text-[#232322] sm:text-5xl">
                Felipe Trujillo
              </h2>
              <p className="mt-3 text-xl font-medium leading-snug text-[#45403B] sm:text-2xl">{INSTRUCTOR_BIO.headline}</p>
              <p className="mt-4 text-base leading-relaxed text-[#45403B]">{INSTRUCTOR_BIO.paragraphs[0]}</p>

              <ul className="mt-5 flex flex-wrap justify-center gap-2 lg:justify-start">
                {INSTRUCTOR_BIO.highlights.map((highlight) => (
                  <li key={highlight} className="rounded-full border border-[#E0D3C2] bg-white px-3 py-1 text-[15px] text-[#3B3A37]">
                    {highlight}
                  </li>
                ))}
              </ul>

              <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-center lg:justify-start">
                <a
                  href={whatsappLink('Hola Felipe, me gustaría conocer más sobre ti y el curso Magia I.')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-[#C74700] px-5 text-[15px] font-semibold text-white transition-colors hover:bg-[#A83B00]"
                >
                  Hablar con Felipe
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
                <button
                  type="button"
                  onClick={() => setOpen(true)}
                  className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-[#D7D0C5] bg-white px-5 text-[15px] font-semibold text-[#2D2D2C] transition-colors hover:border-[#C74700] hover:text-[#C74700]"
                >
                  Conocer su trayectoria
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {open && <TeacherDialog onClose={() => setOpen(false)} />}
    </section>
  );
}
