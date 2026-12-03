'use client';

import {useEffect, useRef, useState} from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {AnimatePresence, motion, useReducedMotion} from 'motion/react';
import {ArrowLeft, ArrowRight, BookOpen, ChevronDown, RotateCcw, UserRound} from 'lucide-react';
import {MONTHS_ES, calculateArcano2027, type ArcanoCalculationResult} from '@/lib/almas/arcano-calculator';
import ArcanoCardArtwork from '@/components/almas/magia/ArcanoCardArtwork';
import {whatsappLink} from '@/lib/almas/whatsapp';
import {CompassStar, SeedOfLife, StarDivider} from '@/components/almas/magia/SacredMarks';
import {trackEvent} from '@/lib/almas/meta-pixel';
import {trackOwnEvent} from '@/lib/almas/own-analytics';
import CardRow from '@/components/almas/magia/CardRow';
import LeadOptInDialog from '@/components/almas/magia/LeadOptInDialog';

type Result = Extract<ArcanoCalculationResult, {ok: true}>;
type Step = 'form' | 'shuffling' | 'reveal' | 'reading';

export default function ArcanoExperience({initialCards, groupUrl}: {initialCards: number[]; groupUrl?: string}) {
  const [step, setStep] = useState<Step>('form');
  const [day, setDay] = useState('');
  const [month, setMonth] = useState('');
  const [result, setResult] = useState<Result | null>(null);
  const [error, setError] = useState('');
  const [expanded, setExpanded] = useState(false);
  const [leadOpen, setLeadOpen] = useState(false);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    if (step !== 'shuffling') return;
    const timer = window.setTimeout(() => setStep('reveal'), reduce ? 0 : 1500);
    return () => window.clearTimeout(timer);
  }, [step, reduce]);

  useEffect(() => {
    if (step !== 'form') titleRef.current?.focus();
  }, [step]);

  useEffect(() => {
    if (step === 'reveal' && result) {
      trackEvent('ViewContent', {content_name: 'arcano-2027'});
      trackOwnEvent('arcano_revealed');
    }
  }, [step, result]);

  function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const dayNumber = Number(day);
    if (!Number.isInteger(dayNumber) || dayNumber < 1 || dayNumber > 31) {
      setError('Escribe un día entre 1 y 31.');
      return;
    }
    if (!month) {
      setError('Selecciona tu mes de nacimiento.');
      return;
    }
    const calculated = calculateArcano2027(dayNumber, Number(month));
    if (!calculated.ok) {
      setError(calculated.error);
      return;
    }
    setError('');
    trackOwnEvent('arcano_started');
    setResult(calculated);
    setStep('shuffling');
  }

  function reset() {
    setStep('form');
    setDay('');
    setMonth('');
    setResult(null);
    setError('');
    setExpanded(false);
    setLeadOpen(false);
  }

  const button =
    'inline-flex min-h-[50px] items-center justify-center gap-2 rounded-xl bg-[#E3B65C] px-6 text-base font-semibold text-[#120D1C] transition-colors hover:bg-[#F2D79B] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E3B65C]';
  const ghost =
    'inline-flex min-h-[42px] items-center gap-2 text-sm font-semibold text-[#C9BFD6] transition-colors hover:text-[#F6F0E6]';

  return (
    <section
      className={`relative mx-auto flex min-h-[calc(100dvh-48px)] w-full max-w-4xl flex-col px-5 py-5 sm:px-8 sm:py-10 ${
        step === 'reading' ? 'justify-start' : 'justify-center'
      }`}
    >
      <SeedOfLife className="pointer-events-none absolute right-0 top-4 h-36 w-36 text-[#E3B65C]/10" />

      <AnimatePresence mode="wait">
        {step === 'form' && (
          <motion.div
            key="form"
            initial={{opacity: 0, y: 14}}
            animate={{opacity: 1, y: 0}}
            exit={{opacity: 0, y: -14}}
            transition={{duration: 0.35}}
            className="relative"
          >
            <CardRow cards={initialCards} className="mb-2" />

            <div className="text-center">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#E3B65C]">Experiencia gratuita</p>
              <h1
                ref={titleRef}
                tabIndex={-1}
                className="mx-auto mt-2 max-w-xl font-serif text-3xl font-semibold leading-[1.05] text-[#F6F0E6] [text-wrap:balance] sm:text-4xl"
              >
                Descubre tu arcano para el 2027
              </h1>
              <p className="mx-auto mt-2 max-w-md text-[15px] leading-relaxed text-[#C9BFD6]">
                Solo necesitamos tu día y mes de nacimiento. No pedimos tu año.
              </p>
            </div>

            <form onSubmit={submit} noValidate className="mx-auto mt-4 max-w-md rounded-2xl border border-[#E3B65C]/25 bg-[#171022] p-4 sm:p-5">
              <div className="grid grid-cols-2 gap-3">
                <label className="block text-[15px] font-semibold text-[#F6F0E6]">
                  Día
                  <input
                    type="number"
                    inputMode="numeric"
                    min={1}
                    max={31}
                    placeholder="11"
                    value={day}
                    onChange={(event) => {
                      setDay(event.target.value);
                      setError('');
                    }}
                    className="mt-1 h-11 w-full appearance-none rounded-lg border border-[#3A3150] bg-[#120D1C] px-3 text-base text-[#F6F0E6] placeholder:text-[#6F6680] focus-visible:border-[#E3B65C] focus-visible:outline-none"
                  />
                </label>
                <label className="block text-[15px] font-semibold text-[#F6F0E6]">
                  Mes
                  <div className="relative mt-1">
                    <select
                      value={month}
                      onChange={(event) => {
                        setMonth(event.target.value);
                        setError('');
                      }}
                      className="h-11 w-full appearance-none rounded-lg border border-[#3A3150] bg-[#120D1C] pl-3 pr-9 text-base text-[#F6F0E6] focus-visible:border-[#E3B65C] focus-visible:outline-none"
                    >
                      <option value="">Elige</option>
                      {MONTHS_ES.map((item) => (
                        <option key={item.value} value={item.value}>
                          {item.name}
                        </option>
                      ))}
                    </select>
                    <ChevronDown
                      className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#9C93AC]"
                      aria-hidden="true"
                    />
                  </div>
                </label>
              </div>

              {error && (
                <p role="alert" className="mt-2 text-sm text-[#F0A58A]">
                  {error}
                </p>
              )}

              <button type="submit" className={`${button} mt-4 w-full`}>
                Descubrir mi arcano
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
              <p className="mt-2 text-center text-[13px] text-[#9C93AC]">Gratis · Resultado inmediato · Sin registro para verlo</p>
            </form>

            <div className="mt-4 flex justify-center">
              <Link href="/magia-i" aria-label="Almas en Gratitud, curso Magia I">
                <Image
                  src="/assets/almas/logos/ALMAS_2_9dbd17fe.svg"
                  alt="Almas en Gratitud"
                  width={150}
                  height={66}
                  className="h-8 w-auto opacity-90"
                />
              </Link>
            </div>
          </motion.div>
        )}

        {step === 'shuffling' && result && (
          <motion.div
            key="shuffling"
            initial={{opacity: 0}}
            animate={{opacity: 1}}
            exit={{opacity: 0}}
            className="flex flex-col items-center justify-center py-16"
            aria-live="polite"
          >
            <div className="flex items-center justify-center">
              {[0, 1, 2].map((index) => (
                <motion.div
                  key={index}
                  animate={reduce ? {} : {rotate: [0, index === 0 ? -10 : index === 2 ? 10 : 0, 0], y: [0, -10, 0]}}
                  transition={{duration: 1.2, repeat: Infinity, delay: index * 0.1, ease: 'easeInOut'}}
                  className="-mx-3 h-36 w-24 rounded-xl border border-[#E3B65C]/40 bg-[#171022] shadow-2xl"
                  style={{zIndex: 3 - Math.abs(index - 1)}}
                >
                  <div className="flex h-full items-center justify-center">
                    <StarDivider className="w-14 text-[#E3B65C]/60" />
                  </div>
                </motion.div>
              ))}
            </div>
            <p className="mt-6 text-[#C9BFD6]">Preparando tu carta…</p>
          </motion.div>
        )}

        {step === 'reveal' && result && (
          <motion.div
            key="reveal"
            initial={{opacity: 0, y: 16}}
            animate={{opacity: 1, y: 0}}
            exit={{opacity: 0, y: -16}}
            transition={{duration: 0.4}}
            className="text-center"
            aria-live="polite"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#E3B65C]">Tu arcano para el 2027</p>
            <motion.div
              initial={reduce ? {opacity: 1} : {rotateY: 90, opacity: 0}}
              animate={{rotateY: 0, opacity: 1}}
              transition={{duration: reduce ? 0 : 0.7, ease: 'easeOut'}}
              className="mx-auto mt-4 w-full max-w-[185px]"
              style={{perspective: 1000}}
            >
              <ArcanoCardArtwork arcano={result.arcano} priority />
            </motion.div>
            <h1 ref={titleRef} tabIndex={-1} className="mt-4 font-serif text-3xl font-semibold text-[#F6F0E6] sm:text-4xl">
              {result.arcano.name}
            </h1>
            <p className="mt-1.5 text-base text-[#C9BFD6]">{result.arcano.subtitle}</p>
            <p className="mx-auto mt-2 max-w-md text-base leading-relaxed text-[#D6CDE0]">
              Una imagen para detenerte, mirar hacia dentro y explorar tu próximo ciclo.
            </p>
            <div className="mt-5 flex flex-col items-center gap-2">
              <button type="button" onClick={() => { trackOwnEvent('arcano_reading_opened'); setStep('reading'); }} className={button}>
                Leer mi interpretación
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
              <button type="button" onClick={reset} className={ghost}>
                <RotateCcw className="h-4 w-4" aria-hidden="true" /> Volver a empezar
              </button>
            </div>
          </motion.div>
        )}

        {step === 'reading' && result && (
          <motion.div
            key="reading"
            initial={{opacity: 0, y: 16}}
            animate={{opacity: 1, y: 0}}
            exit={{opacity: 0}}
            transition={{duration: 0.35}}
          >
            <div className="grid gap-8 lg:grid-cols-[200px_minmax(0,1fr)] lg:items-start">
              <div className="mx-auto w-full max-w-[180px] lg:sticky lg:top-6">
                <ArcanoCardArtwork arcano={result.arcano} />
              </div>

              <div>
                <button type="button" onClick={() => setStep('reveal')} className={ghost}>
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" /> Mi carta
                </button>
                <p className="mt-4 text-xs font-semibold uppercase tracking-[0.22em] text-[#E3B65C]">
                  Tu lectura · {result.calculatedNumber === 22 ? '22' : result.arcano.roman}
                </p>
                <h1 ref={titleRef} tabIndex={-1} className="mt-1.5 font-serif text-3xl font-semibold text-[#F6F0E6] sm:text-4xl">
                  {result.arcano.name}
                </h1>
                <p className="mt-1 text-[#C9BFD6]">{result.arcano.subtitle}</p>

                <div className="mt-5 space-y-3 text-[#D6CDE0]">
                  <h2 className="font-serif text-xl text-[#F6F0E6]">La esencia de tu arcano</h2>
                  <p className="leading-relaxed">{result.arcano.esencia}</p>
                  <h2 className="pt-1 font-serif text-xl text-[#F6F0E6]">Una pregunta para ti</h2>
                  <p className="leading-relaxed">{result.arcano.preguntas}</p>
                </div>

                {!expanded && (
                  <button
                    type="button"
                    onClick={() => { trackOwnEvent('arcano_lead_form_opened'); setLeadOpen(true); }}
                    className="mt-5 inline-flex min-h-[50px] w-full items-center justify-center gap-2 rounded-xl border border-[#E3B65C]/40 bg-[#171022] px-5 font-semibold text-[#F6F0E6] hover:border-[#E3B65C] sm:w-auto"
                  >
                    Ver mi lectura completa
                    <CompassStar className="h-4 w-4 text-[#E3B65C]" />
                  </button>
                )}

                {expanded && (
                  <div className="mt-5 space-y-3 text-[#D6CDE0]">
                    <h2 className="font-serif text-xl text-[#F6F0E6]">Su luz</h2>
                    <p className="leading-relaxed">{result.arcano.luminosa}</p>
                    <h2 className="pt-1 font-serif text-xl text-[#F6F0E6]">Su sombra</h2>
                    <p className="leading-relaxed">{result.arcano.sombra}</p>
                    <h2 className="pt-1 font-serif text-xl text-[#F6F0E6]">Una invitación a integrar</h2>
                    <p className="leading-relaxed">{result.arcano.integracion}</p>
                    <h2 className="pt-1 font-serif text-xl text-[#F6F0E6]">Su simbología</h2>
                    <p className="leading-relaxed">{result.arcano.simbologia}</p>
                  </div>
                )}

                <div className="mt-7 rounded-2xl border border-[#E3B65C]/25 bg-[#171022] p-5">
                  <StarDivider className="mb-4 text-[#E3B65C]" />
                  <h2 className="text-center font-serif text-2xl text-[#F6F0E6]">¿Quieres seguir profundizando?</h2>
                  <div className="mt-4 grid gap-3">
                    <Link href="/magia-i" onClick={() => trackOwnEvent('arcano_course_clicked')} className={`${button} w-full`}>
                      <BookOpen className="h-4 w-4" aria-hidden="true" />
                      Aprender magia
                    </Link>
                    <a
                      href={whatsappLink(`Hola Felipe, descubrí que mi arcano es ${result.arcano.name}. Me gustaría reservar una lectura de tarot.`)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[50px] w-full items-center justify-center gap-2 rounded-xl border border-[#E3B65C]/40 px-5 font-semibold text-[#F6F0E6] hover:border-[#E3B65C]"
                    >
                      <UserRound className="h-4 w-4 text-[#E3B65C]" aria-hidden="true" />
                      Reservar una lectura con Felipe
                    </a>
                  </div>
                </div>

                <p className="mt-4 text-[13px] leading-relaxed text-[#9C93AC]">
                  Esta lectura es una invitación simbólica al autoconocimiento. No determina lo que te ocurrirá ni sustituye
                  la atención profesional.
                </p>
                <button type="button" onClick={reset} className={`${ghost} mt-3`}>
                  <RotateCcw className="h-4 w-4" aria-hidden="true" /> Volver a empezar
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {leadOpen && result && (
        <LeadOptInDialog
          arcanoName={result.arcano.name}
          arcanoNumber={result.calculatedNumber}
          groupUrl={groupUrl}
          onUnlocked={() => setExpanded(true)}
          onClose={() => setLeadOpen(false)}
        />
      )}
    </section>
  );
}
