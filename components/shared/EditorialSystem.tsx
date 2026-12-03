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
}: {
  children: React.ReactNode;
  tone?: EditorialTone;
  borderBottom?: boolean;
  className?: string;
  containerClassName?: string;
  id?: string;
  ariaLabelledBy?: string;
}) {
  return (
    <section
      id={id}
      aria-labelledby={ariaLabelledBy}
      className={`${TONE_CLASSES[tone]} ${borderBottom ? 'border-b' : ''} ${className}`}
    >
      <div className={`mx-auto w-full max-w-[1320px] px-5 sm:px-8 lg:px-12 ${containerClassName}`}>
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
    tone === 'dark'
      ? 'text-[#FFD1B3]'
      : brand === 'almas'
        ? 'text-[#856632]'
        : 'text-[#C24600]';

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

  const resolvedAccentColor = accentColorClass ?? 'text-[#C24600]';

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
  symbol = 'sun-moon',
}: {
  tone?: 'light' | 'dark';
  symbol?: 'sun-moon' | 'orbit' | 'star';
}) {
  const stroke = tone === 'dark' ? '#FF8A42' : '#FF6100';
  const mutedStroke = tone === 'dark' ? 'rgba(255,255,255,0.22)' : '#D5CFC3';

  return (
    <div className="flex items-center gap-4 py-1" aria-hidden="true">
      <div
        className="flex-1 h-px"
        style={{
          backgroundImage: `repeating-linear-gradient(to right, ${mutedStroke} 0 4px, transparent 4px 10px)`,
        }}
      />
      <svg viewBox="0 0 84 24" className="w-20 h-6 shrink-0" fill="none">
        {symbol === 'sun-moon' && (
          <>
            <circle cx="16" cy="12" r="3.5" stroke={stroke} strokeWidth="1.2" />
            <path d="M16 5 V7 M16 17 V19 M9 12 H11 M21 12 H23" stroke={stroke} strokeWidth="1.1" strokeLinecap="round" />
            <circle cx="42" cy="12" r="2" fill={stroke} />
            <circle cx="42" cy="12" r="6" stroke={stroke} strokeOpacity="0.45" strokeWidth="1" strokeDasharray="2 2" />
            <path
              d="M68 7 A5 5 0 1 0 68 17 A3.7 5 0 1 1 68 7 Z"
              stroke={stroke}
              strokeWidth="1.25"
            />
          </>
        )}
        {symbol === 'orbit' && (
          <>
            <ellipse cx="42" cy="12" rx="22" ry="6" stroke={stroke} strokeOpacity="0.55" strokeWidth="1" strokeDasharray="2 3" />
            <circle cx="42" cy="12" r="3.2" stroke={stroke} strokeWidth="1.3" />
            <circle cx="20" cy="12" r="1.5" fill={stroke} />
            <circle cx="64" cy="12" r="1.5" fill={stroke} />
          </>
        )}
        {symbol === 'star' && (
          <>
            <path d="M42 3 L44.2 9.8 L51 12 L44.2 14.2 L42 21 L39.8 14.2 L33 12 L39.8 9.8 Z" stroke={stroke} strokeWidth="1.2" />
            <circle cx="20" cy="12" r="1.4" fill={stroke} fillOpacity="0.7" />
            <circle cx="64" cy="12" r="1.4" fill={stroke} fillOpacity="0.7" />
          </>
        )}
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
