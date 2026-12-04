import React from 'react';
import { RitualVideoMedia } from '@/components/gratitud/RitualVideoMedia';

/** Full-bleed cinematic band used between sections. */
export function RitualVideoBand() {
  return (
    <section
      aria-label="Gratitud Coffee en Modelia"
      className="relative isolate w-full overflow-hidden bg-[#20201D] h-[46vh] min-h-[320px] sm:h-[56vh] lg:h-[68vh]"
    >
      <RitualVideoMedia />

      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-[#FF6100]/55 via-[#FF6100]/45 to-[#20201D]/85"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_35%,rgba(32,32,29,0.55)_100%)]"
      />

      <div className="absolute inset-x-0 bottom-0 p-6 sm:p-10 lg:p-12">
        <p className="text-[10px] sm:text-xs font-semibold uppercase tracking-[0.18em] text-white/80">
          Gratitud Coffee · Modelia, Bogotá
        </p>
        <p className="editorial-italic mt-1 text-2xl sm:text-3xl lg:text-4xl text-white">
          Café, energía y presencia
        </p>
      </div>
    </section>
  );
}
