import {METHODOLOGY_STEPS, SCHEDULE_INFO, STUDENT_RESOURCES} from '@/lib/almas/magia-data';
import {StarDivider} from '@/components/almas/magia/SacredMarks';

export default function MethodologySection() {
  return (
    <section id="metodologia" className="border-b border-[#E6E0D6] py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <StarDivider className="mb-4 text-[#C74700]" />
          <h2 className="font-serif text-4xl font-semibold tracking-tight text-[#232322] sm:text-5xl [text-wrap:balance]">
            Clases en vivo por Zoom con estructura teórico-práctica
          </h2>
          <p className="mt-3 text-lg leading-relaxed text-[#52504C]">
            El curso ofrece acompañamiento directo del instructor a través de{' '}
            {SCHEDULE_INFO.platform} y WhatsApp durante las {SCHEDULE_INFO.totalModules}{' '}
            sesiones semanales ({SCHEDULE_INFO.sessionLength}). Cada encuentro sigue cuatro momentos definidos:
          </p>
        </div>

        {/* 4 moments grid */}
        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {METHODOLOGY_STEPS.map((step) => (
            <div
              key={step.number}
              className="rounded-xl border border-[#E2DCD0] bg-white p-6"
            >
              <span className="font-serif text-3xl font-semibold text-[#C74700] tabular-nums">
                {step.number}
              </span>
              <h3 className="mt-3 font-serif text-2xl font-semibold text-[#232322]">
                {step.title}
              </h3>
              <p className="mt-2 text-base leading-relaxed text-[#575551]">
                {step.description}
              </p>
            </div>
          ))}
        </div>

        {/* Student resources */}
        <div className="mt-12 rounded-2xl border border-[#E2DCD0] bg-[#F5F1EA]/70 p-6 sm:p-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <h3 className="font-serif text-2xl font-semibold text-[#232322]">
                Recursos incluidos para cada estudiante
              </h3>
              <p className="mt-2 text-base leading-relaxed text-[#575551]">
                Material digital y acompañamiento diseñado para sostener la práctica entre sesiones.
              </p>
            </div>
            <ul className="grid grid-cols-1 gap-x-8 gap-y-3 text-[15px] leading-relaxed text-[#3B3A37] sm:grid-cols-2 lg:col-span-8">
              {STUDENT_RESOURCES.map((resource, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <span
                    aria-hidden="true"
                    className="mt-0.5 font-semibold text-[#C74700] tabular-nums"
                  >
                    {String(idx + 1).padStart(2, '0')}.
                  </span>
                  <span>{resource}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
