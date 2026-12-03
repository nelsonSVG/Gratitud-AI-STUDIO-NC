import {StarDivider} from '@/components/almas/magia/SacredMarks';

const PAINS = [
  {
    quote: '«Quiero comprender cómo funciona la práctica mágica»',
    detail: 'Conocer sus fundamentos, símbolos, correspondencias y principios para comenzar a desarrollar tu propio camino.',
  },
  {
    quote: '«Quiero aprender a trabajar con la energía y la intención»',
    detail: 'Explorar rituales, herramientas, elementos y prácticas mágicas desde el conocimiento y la experiencia.',
  },
  {
    quote: '«Me interesa descubrir la sabiduría ancestral»',
    detail: 'Acercarte a las tradiciones mágicas, su filosofía, sus símbolos y su relación con la naturaleza y el ser humano.',
  },
];

export default function PainPointsSection() {
  return (
    <section className="border-b border-[#E6E0D6] py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <StarDivider className="mb-8 text-[#C74700]" />
        <div className="grid gap-10 lg:grid-cols-3">
          {PAINS.map((pain) => (
            <div key={pain.quote} className="text-center">
              <p className="text-2xl font-semibold leading-snug text-[#232322] sm:text-[1.75rem]">{pain.quote}</p>
              <p className="mx-auto mt-3 max-w-xs text-[15px] leading-relaxed text-[#5E5A54]">{pain.detail}</p>
            </div>
          ))}
        </div>
        <p className="mx-auto mt-12 max-w-2xl text-center text-3xl font-semibold leading-snug text-[#232322] sm:text-4xl">
          La diferencia no es creer más.
          <br />
          Es entender mejor.
        </p>
      </div>
    </section>
  );
}
