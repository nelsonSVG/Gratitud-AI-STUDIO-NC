import React from 'react';
import Link from 'next/link';
import { ChevronRight } from 'lucide-react';

export type EditorialTone = 'paper' | 'white' | 'ivory' | 'petrol' | 'night';

const TONE_CLASSES: Record<EditorialTone, string> = {
  paper: 'bg-[#F8F7F2] text-[#20201D] border-[#DDD8CE]',
  white: 'bg-white text-[#20201D] border-[#DDD8CE]',
  ivory: 'bg-[#FAF7F2] text-[#26221C] border-[#DFD8CC]',
  petrol: 'bg-[#0D3A52] text-[#F8F7F2] border-[#092A3C]',
  night: 'bg-[#221E19] text-[#FAF7F2] border-[#3B332A]',
};

export function EditorialSection({
  children,
  tone = 'paper',
  borderBottom = true,
  className = '',
  containerClassName = '',
  id,
  ariaLabelledBy,
  reveal = true,
}: {
  children: React.ReactNode;
  tone?: EditorialTone;
  borderBottom?: boolean;
  className?: string;
  containerClassName?: string;
  id?: string;
  ariaLabelledBy?: string;
  /** Aparición suave al entrar en pantalla. Se puede desactivar por sección. */
  reveal?: boolean;
}) {
  return (
    <section
      id={id}
      aria-labelledby={ariaLabelledBy}
      className={`${TONE_CLASSES[tone]} ${borderBottom ? 'border-b' : ''} ${className}`}
    >
      <div
        data-reveal-group={reveal ? '' : undefined}
        className={`mx-auto w-full max-w-[1320px] px-5 sm:px-8 lg:px-12 ${containerClassName}`}
      >
        {children}
      </div>
    </section>
  );
}

export function SectionKicker({
  children,
  tone = 'light',
  brand = 'gratitud',
  className = '',
}: {
  children: React.ReactNode;
  tone?: 'light' | 'dark';
  brand?: 'gratitud' | 'almas';
  className?: string;
}) {
  const colorClass =
    brand === 'almas'
      ? tone === 'dark'
        ? 'text-[#C6A56D]'
        : 'text-[#856632]'
      : 'text-[#FF6100]';

  return (
    <p
      className={`editorial-light-kicker text-xs sm:text-[13px] tracking-[0.06em] uppercase ${colorClass} ${className}`}
    >
      {children}
    </p>
  );
}

export function EditorialHeadline({
  as: Tag = 'h2',
  size = 'section',
  before,
  accent,
  accentStyle = 'italic',
  accentColorClass,
  after,
  id,
  className = '',
}: {
  as?: 'h1' | 'h2' | 'h3';
  size?: 'hero' | 'section' | 'card';
  before: string;
  accent?: string;
  accentStyle?: 'italic' | 'script' | 'light';
  accentColorClass?: string;
  after?: string;
  id?: string;
  className?: string;
}) {
  const sizeClasses =
    size === 'hero'
      ? 'editorial-display text-[2.35rem] sm:text-[3.4rem] lg:text-[4.25rem]'
      : size === 'section'
        ? 'editorial-heading text-[1.95rem] sm:text-[2.65rem] lg:text-[3.15rem]'
        : 'editorial-subheading text-xl sm:text-2xl';

  const accentStyleClass =
    accentStyle === 'script'
      ? 'editorial-script font-semibold'
      : accentStyle === 'light'
        ? 'font-light italic'
        : 'editorial-italic font-normal';

  const resolvedAccentColor = accentColorClass ?? 'text-[#FF6100]';

  return (
    <Tag id={id} className={`${sizeClasses} ${className}`}>
      {before}
      {accent ? (
        <>
          {' '}
          <span className={`${accentStyleClass} ${resolvedAccentColor}`}>{accent}</span>
        </>
      ) : null}
      {after ? <> {after}</> : null}
    </Tag>
  );
}

export function CelestialDivider({
  tone = 'light',
  brand = 'gratitud',
  symbol = 'sun-moon',
}: {
  tone?: 'light' | 'dark';
  brand?: 'gratitud' | 'almas';
  symbol?: 'sun-moon' | 'orbit' | 'star' | 'leaf';
}) {
  const stroke =
    brand === 'almas'
      ? tone === 'dark'
        ? '#C6A56D'
        : '#856632'
      : tone === 'dark'
        ? '#FFFFFF'
        : '#FF6100';
  const mutedStroke = tone === 'dark' ? 'rgba(255,255,255,0.22)' : '#D5CFC3';

  return (
    <div className="flex items-center gap-4 py-1" aria-hidden="true">
      <div
        className="flex-1 h-px"
        style={{
          backgroundImage: `repeating-linear-gradient(to right, ${mutedStroke} 0 4px, transparent 4px 10px)`,
        }}
      />
      <svg viewBox="0 0 112 24" className="w-28 h-6 shrink-0" fill="none">
        <circle cx="10" cy="12" r="1.2" fill={stroke} fillOpacity="0.6" />
        <circle cx="22" cy="12" r="1.6" fill={stroke} fillOpacity="0.85" />
        {symbol === 'sun-moon' && (
          <>
            <circle cx="38" cy="12" r="3.4" stroke={stroke} strokeWidth="1.2" />
            <path d="M38 5.5 V7 M38 17 V18.5 M31.5 12 H33 M43 12 H44.5" stroke={stroke} strokeWidth="1.1" strokeLinecap="round" />
            <path d="M56 5 L57.7 10.3 L63 12 L57.7 13.7 L56 19 L54.3 13.7 L49 12 L54.3 10.3 Z" stroke={stroke} strokeWidth="1.15" />
            <path
              d="M75 7 A5 5 0 1 0 75 17 A3.7 5 0 1 1 75 7 Z"
              stroke={stroke}
              strokeWidth="1.2"
            />
          </>
        )}
        {(symbol === 'orbit' || symbol === 'leaf') && (
          <>
            <circle cx="38" cy="12" r="1.3" fill={stroke} />
            <path d="M56 5 L57.7 10.3 L63 12 L57.7 13.7 L56 19 L54.3 13.7 L49 12 L54.3 10.3 Z" stroke={stroke} strokeWidth="1.15" />
            <circle cx="74" cy="12" r="1.3" fill={stroke} />
          </>
        )}
        {symbol === 'star' && (
          <>
            <circle cx="38" cy="12" r="1.3" fill={stroke} fillOpacity="0.7" />
            <path d="M56 4 L58 10 L64 12 L58 14 L56 20 L54 14 L48 12 L54 10 Z" stroke={stroke} strokeWidth="1.2" />
            <circle cx="74" cy="12" r="1.3" fill={stroke} fillOpacity="0.7" />
          </>
        )}
        <circle cx="90" cy="12" r="1.6" fill={stroke} fillOpacity="0.85" />
        <circle cx="102" cy="12" r="1.2" fill={stroke} fillOpacity="0.6" />
      </svg>
      <div
        className="flex-1 h-px"
        style={{
          backgroundImage: `repeating-linear-gradient(to right, ${mutedStroke} 0 4px, transparent 4px 10px)`,
        }}
      />
    </div>
  );
}

export function EditorialBreadcrumbs({
  items,
}: {
  items: { label: string; href?: string }[];
}) {
  return (
    <nav aria-label="Ruta de navegación" className="flex flex-wrap items-center gap-1.5 text-xs text-[#56554E]">
      {items.map((item, idx) => (
        <React.Fragment key={`${item.label}-${idx}`}>
          {idx > 0 && <ChevronRight className="w-3.5 h-3.5 text-[#8A857C]" strokeWidth={1.5} aria-hidden="true" />}
          {item.href ? (
            <Link href={item.href} className="hover:text-[#20201D] underline-offset-4 hover:underline transition-colors">
              {item.label}
            </Link>
          ) : (
            <span className="font-semibold text-[#20201D]">{item.label}</span>
          )}
        </React.Fragment>
      ))}
    </nav>
  );
}
