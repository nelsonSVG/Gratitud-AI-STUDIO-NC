'use client';

import React, { useLayoutEffect, useRef, useState } from 'react';
import {
  cleanPublicNotesValue,
  cleanPublicProcessValue,
  ETIQUETA_LOGO_PATHS,
  ETIQUETA_LOGO_VIEWBOX,
  resolveEffectiveLabelStyle,
} from '@/lib/label-svg';
import { LabelConfig } from '@/lib/types';

export type EditableLabelSlot =
  | 'kickerText'
  | 'commercialReference'
  | 'accentText'
  | 'variety'
  | 'process'
  | 'notes'
  | 'region'
  | 'weight';

interface LabelHtmlArtboardProps {
  config: LabelConfig;
  editable?: boolean;
  onFieldChange?: (field: keyof LabelConfig, value: string) => void;
  onSelectSlot?: (slot: EditableLabelSlot) => void;
  activeSlot?: EditableLabelSlot | null;
  showSafeGuide?: boolean;
  artboardHostWidth?: number;
  className?: string;
}

function InlineEditableText({
  slot,
  fieldKey,
  value,
  placeholder,
  editable,
  activeEditingSlot,
  setActiveEditingSlot,
  onFieldChange,
  onSelectSlot,
  multiline = false,
  className = '',
  style,
  inputClassName = '',
  children,
}: {
  slot: EditableLabelSlot;
  fieldKey: keyof LabelConfig;
  value: string;
  placeholder?: string;
  editable: boolean;
  activeEditingSlot: EditableLabelSlot | null;
  setActiveEditingSlot: (s: EditableLabelSlot | null) => void;
  onFieldChange?: (field: keyof LabelConfig, value: string) => void;
  onSelectSlot?: (slot: EditableLabelSlot) => void;
  multiline?: boolean;
  className?: string;
  style?: React.CSSProperties;
  inputClassName?: string;
  children: React.ReactNode;
}) {
  if (!editable) {
    return (
      <div className={className} style={style}>
        {children}
      </div>
    );
  }

  const isEditing = activeEditingSlot === slot;

  if (isEditing) {
    if (multiline) {
      return (
        <textarea
          autoFocus
          rows={3}
          aria-label={`Editar ${slot}`}
          value={value}
          placeholder={placeholder}
          onChange={(e) => onFieldChange?.(fieldKey, e.target.value)}
          onBlur={() => setActiveEditingSlot(null)}
          onKeyDown={(e) => {
            if (e.key === 'Escape') setActiveEditingSlot(null);
          }}
          style={style}
          className={`w-full bg-[#FFFDF8] border border-[#C24600] rounded px-1.5 py-0.5 focus:outline-none resize-none ${inputClassName}`}
        />
      );
    }

    return (
      <input
        autoFocus
        type="text"
        aria-label={`Editar ${slot}`}
        value={value}
        placeholder={placeholder}
        onChange={(e) => onFieldChange?.(fieldKey, e.target.value)}
        onBlur={() => setActiveEditingSlot(null)}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === 'Escape') setActiveEditingSlot(null);
        }}
        style={style}
        className={`w-full bg-[#FFFDF8] border border-[#C24600] rounded px-1.5 py-0.5 focus:outline-none ${inputClassName}`}
      />
    );
  }

  return (
    <button
      type="button"
      onClick={() => {
        onSelectSlot?.(slot);
        setActiveEditingSlot(slot);
      }}
      title="Haz clic para editar directamente en la etiqueta"
      style={style}
      className={`group relative text-inherit cursor-text rounded-[4px] transition-shadow hover:ring-2 hover:ring-[#FF6100]/65 focus-visible:ring-2 focus-visible:ring-[#FF6100] ${className}`}
    >
      {children}
    </button>
  );
}

/**
 * Estándar editable de etiqueta en HTML + CSS + SVG fiel a los 6 arquetipos de Papayo Christmas.pdf.
 * Usa un lienzo base proporcional de (widthMm * 10) px escalado suavemente para coincidir 1:1
 * con el generador vectorial SVG y el exportador PNG de alta resolución.
 */
export function LabelHtmlArtboard({
  config,
  editable = false,
  onFieldChange,
  onSelectSlot,
  showSafeGuide = false,
  artboardHostWidth,
  className = '',
}: LabelHtmlArtboardProps) {
  const hostRef = useRef<HTMLDivElement | null>(null);
  const [measuredWidth, setMeasuredWidth] = useState<number>(artboardHostWidth ?? 330);
  const [editingSlot, setEditingSlot] = useState<EditableLabelSlot | null>(null);

  const stageW = Math.round((config.widthMm || 60) * 10);
  const stageH = Math.round((config.heightMm || 95) * 10);

  useLayoutEffect(() => {
    if (artboardHostWidth && artboardHostWidth > 0) return;
    const el = hostRef.current;
    if (!el) return;
    const update = () => {
      // clientWidth devuelve el ancho de diseño previo a transformaciones CSS (ej. matrix3d en StudioBagMockup)
      const w = el.clientWidth;
      if (w > 0) setMeasuredWidth(w);
    };
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, [artboardHostWidth]);

  const effectiveHostWidth =
    artboardHostWidth && artboardHostWidth > 0 ? artboardHostWidth : measuredWidth;
  const scale = effectiveHostWidth / stageW;
  const eff = resolveEffectiveLabelStyle(config);

  const offsetX = (config.contentOffsetX ?? 0) * 10;
  const offsetY = (config.contentOffsetY ?? 0) * 10;
  const logoScaleUser = Math.max(0.7, Math.min(1.25, config.logoScale ?? 1));
  const titleScale = Math.max(0.75, Math.min(1.3, config.titleScale ?? 1));
  const bodyScale = Math.max(0.8, Math.min(1.25, config.bodyScale ?? 1));

  const cleanProcess = cleanPublicProcessValue(config.process);
  const cleanNotes = cleanPublicNotesValue(config.notes);
  const processLines = cleanProcess
    .split('·')
    .map((s) => s.trim())
    .filter(Boolean);
  const varietyLines = (config.variety || '')
    .split('·')
    .map((s) => s.trim())
    .filter(Boolean);
  const locationLines = [config.region, config.country].filter(Boolean);

  const logoWidthPct =
    (eff.logoAlign === 'right' ? 56 : eff.logoAlign === 'center' ? 66 : 68) * logoScaleUser;

  const titleWeightNum =
    eff.titleWeight === 'black'
      ? 900
      : eff.titleWeight === 'bold'
        ? 700
        : eff.titleWeight === 'regular'
          ? 400
          : 300;

  const regionHeader = config.language === 'es' ? 'REGIÓN' : 'REGION';

  const isCustomImage =
    config.designMode === 'custom_image' && Boolean(config.customArtworkDataUrl);

  // Gradient CSS for decorative right strip
  const rightStripWidthPct = eff.stripVariant === 'christmas-bokeh' ? 35 : 33;
  const stripBackgroundStyle: React.CSSProperties =
    eff.stripVariant === 'hidro-pastel'
      ? {
          backgroundImage: [
            'radial-gradient(circle at 92% 35%, rgba(188,243,245,0.92) 0%, rgba(188,243,245,0) 68%)',
            'radial-gradient(circle at 38% 72%, rgba(235,196,232,0.85) 0%, rgba(235,196,232,0) 65%)',
            'linear-gradient(160deg, #D5CAFA 0%, #ECC9E2 44%, #D9D8FA 74%, #C6F1F4 100%)',
          ].join(', '),
        }
      : eff.stripVariant === 'christmas-bokeh'
        ? {
            backgroundImage: [
              'radial-gradient(circle at 95% 8%, rgba(20,91,87,0.94) 0%, rgba(20,91,87,0) 48%)',
              'radial-gradient(circle at 18% 48%, rgba(242,155,127,0.74) 0%, rgba(242,155,127,0) 56%)',
              'radial-gradient(circle at 12% 94%, rgba(201,36,43,0.88) 0%, rgba(201,36,43,0) 46%)',
              'linear-gradient(145deg, #A31B24 0%, #CA6754 48%, #154F42 100%)',
            ].join(', '),
          }
        : {
            backgroundColor: eff.accentColor,
          };

  return (
    <div
      ref={hostRef}
      style={{ aspectRatio: `${config.widthMm} / ${config.heightMm}` }}
      className={`relative w-full overflow-hidden bg-white select-none ${className}`}
    >
      {isCustomImage ? (
        <img
          src={config.customArtworkDataUrl}
          alt={config.commercialReference}
          className={`w-full h-full ${
            config.customArtworkFit === 'contain' ? 'object-contain' : 'object-cover'
          }`}
        />
      ) : (
        <div
          style={{
            width: `${stageW}px`,
            height: `${stageH}px`,
            transformOrigin: '0 0',
            transform: `scale(${scale})`,
          }}
          className="relative bg-white text-[#111111] font-label-poppins overflow-hidden"
        >
          {/* Franja decorativa derecha (HidroHoney / Navidad / Sólida) */}
          {eff.hasRightStrip && (
            <div
              aria-hidden="true"
              style={{
                ...stripBackgroundStyle,
                width: `${rightStripWidthPct}%`,
                top: '22px',
              }}
              className="absolute right-0 bottom-0 pointer-events-none"
            >
              {eff.showStars && (
                <svg
                  viewBox="0 0 210 900"
                  className="w-full h-full block"
                  preserveAspectRatio="none"
                >
                  <path
                    d="M158 34 L161 54 L179 56.5 L161 59 L158 79 L155 59 L137 56.5 L155 54 Z"
                    fill="#F0CF8E"
                    opacity="0.92"
                  />
                  <path
                    d="M150 698 L153 718 L171 720.5 L153 723 L150 743 L147 723 L129 720.5 L147 718 Z"
                    fill="#F0CF8E"
                    opacity="0.92"
                  />
                  <path
                    d="M134 756 L135.5 764 L143 765.5 L135.5 767 L134 775 L132.5 767 L125 765.5 L132.5 764 Z"
                    fill="#F0CF8E"
                    opacity="0.82"
                  />
                </svg>
              )}
            </div>
          )}

          {/* Contenido HTML principal fiel al PDF */}
          <div
            style={{
              transform: `translate(${offsetX}px, ${offsetY}px)`,
              padding: '38px 42px 34px 42px',
            }}
            className="relative z-10 h-full flex flex-col"
          >
            {/* Cabecera con logo apilado exacto ETIQUETA_LOGO */}
            <div
              className={`flex w-full shrink-0 ${
                eff.logoAlign === 'right'
                  ? 'justify-end pr-[64px]'
                  : eff.logoAlign === 'center'
                    ? 'justify-center'
                    : 'justify-start'
              }`}
            >
              <div style={{ width: `${Math.min(86, logoWidthPct)}%` }}>
                <svg
                  viewBox={ETIQUETA_LOGO_VIEWBOX}
                  className="w-full h-auto block"
                  aria-label="Logotipo oficial de etiqueta Gratitud Coffee"
                  dangerouslySetInnerHTML={{ __html: ETIQUETA_LOGO_PATHS }}
                />
              </div>
            </div>

            {/* Insignia opcional en modo personalizable */}
            {config.customBadgeText?.trim() && (
              <div
                className={`mt-4 flex ${
                  eff.contentAlign === 'center' ? 'justify-center' : 'justify-start'
                }`}
              >
                <span
                  style={{ backgroundColor: eff.accentColor }}
                  className="inline-block px-3.5 py-1 rounded text-[13px] font-bold tracking-[0.14em] uppercase text-white"
                >
                  {config.customBadgeText}
                </span>
              </div>
            )}

            {/* BLOQUE CENTRAL SEGÚN ARQUETIPO */}
            {eff.specialVariant === 'competencia-header' ? (
              <div className="mt-8 flex-1 flex flex-col items-center text-center">
                {eff.visible.edition && (
                  <InlineEditableText
                    slot="kickerText"
                    fieldKey="kickerText"
                    value={eff.kickerText || 'Limited Edition'}
                    editable={editable}
                    activeEditingSlot={editingSlot}
                    setActiveEditingSlot={setEditingSlot}
                    onFieldChange={onFieldChange}
                    onSelectSlot={onSelectSlot}
                    style={{ fontSize: `${Math.round(30 * titleScale)}px` }}
                    className="font-normal tracking-[0.04em] text-[#111111]"
                    inputClassName="text-center"
                  >
                    {eff.kickerText || 'Limited Edition'}
                  </InlineEditableText>
                )}

                <div className="w-full mt-5 text-left">
                  <div
                    style={{ fontSize: `${Math.round(20 * bodyScale)}px` }}
                    className="font-normal text-[#111111] leading-none mb-1.5"
                  >
                    Café de
                  </div>
                  <InlineEditableText
                    slot="accentText"
                    fieldKey="accentText"
                    value={eff.accentText || 'COMPETENCIA'}
                    editable={editable}
                    activeEditingSlot={editingSlot}
                    setActiveEditingSlot={setEditingSlot}
                    onFieldChange={onFieldChange}
                    onSelectSlot={onSelectSlot}
                    style={{
                      fontSize: `${Math.round(48 * titleScale)}px`,
                      letterSpacing: '0.24em',
                    }}
                    className="w-full text-center font-label-advent font-bold uppercase text-[#111111] leading-none"
                    inputClassName="text-center uppercase font-bold"
                  >
                    {(eff.accentText || 'COMPETENCIA').toUpperCase()}
                  </InlineEditableText>
                </div>

                {eff.visible.variety && (
                  <InlineEditableText
                    slot="commercialReference"
                    fieldKey="commercialReference"
                    value={config.commercialReference || config.variety}
                    editable={editable}
                    activeEditingSlot={editingSlot}
                    setActiveEditingSlot={setEditingSlot}
                    onFieldChange={onFieldChange}
                    onSelectSlot={onSelectSlot}
                    style={{ fontSize: `${Math.round(40 * bodyScale)}px` }}
                    className="mt-10 font-label-poppins font-bold italic text-[#0F0F0F] leading-tight"
                    inputClassName="text-center font-bold italic"
                  >
                    {config.commercialReference || config.variety}
                  </InlineEditableText>
                )}

                {eff.visible.process && processLines.length > 0 && (
                  <InlineEditableText
                    slot="process"
                    fieldKey="process"
                    value={config.process}
                    editable={editable}
                    activeEditingSlot={editingSlot}
                    setActiveEditingSlot={setEditingSlot}
                    onFieldChange={onFieldChange}
                    onSelectSlot={onSelectSlot}
                    style={{ fontSize: `${Math.round(19 * bodyScale)}px` }}
                    className="mt-2 font-label-poppins font-normal text-[#111111] leading-[1.35]"
                    inputClassName="text-center"
                  >
                    {processLines.map((line, i) => (
                      <div key={i}>{line}</div>
                    ))}
                  </InlineEditableText>
                )}

                {eff.visible.notes && (cleanNotes || editable) && (
                  <InlineEditableText
                    slot="notes"
                    fieldKey="notes"
                    value={config.notes}
                    placeholder="Notas de cata..."
                    multiline
                    editable={editable}
                    activeEditingSlot={editingSlot}
                    setActiveEditingSlot={setEditingSlot}
                    onFieldChange={onFieldChange}
                    onSelectSlot={onSelectSlot}
                    style={{ fontSize: `${Math.round(18 * bodyScale)}px` }}
                    className="mt-12 font-label-poppins italic text-[#1A1A1A] leading-snug"
                    inputClassName="text-center italic"
                  >
                    {cleanNotes || 'Agregar notas de cata'}
                  </InlineEditableText>
                )}
              </div>
            ) : eff.specialVariant === 'hidro-honey-script' ? (
              <div className="mt-10 flex-1 flex flex-col items-start">
                <InlineEditableText
                  slot="commercialReference"
                  fieldKey="commercialReference"
                  value={config.commercialReference || config.variety}
                  editable={editable}
                  activeEditingSlot={editingSlot}
                  setActiveEditingSlot={setEditingSlot}
                  onFieldChange={onFieldChange}
                  onSelectSlot={onSelectSlot}
                  style={{ fontSize: `${Math.round(62 * titleScale)}px` }}
                  className="font-label-poppins font-extrabold uppercase text-[#090909] leading-[0.95] tracking-[0.01em]"
                  inputClassName="font-extrabold uppercase"
                >
                  {(config.commercialReference || config.variety || 'SIDRA').toUpperCase()}
                </InlineEditableText>

                {/* Hidro + Honey redondeada naranja cruzando hacia la franja pastel */}
                <div className="mt-1 ml-[104px] flex items-baseline whitespace-nowrap">
                  <InlineEditableText
                    slot="kickerText"
                    fieldKey="kickerText"
                    value={eff.kickerText || 'Hidro'}
                    editable={editable}
                    activeEditingSlot={editingSlot}
                    setActiveEditingSlot={setEditingSlot}
                    onFieldChange={onFieldChange}
                    onSelectSlot={onSelectSlot}
                    style={{ fontSize: `${Math.round(50 * bodyScale)}px` }}
                    className="font-label-poppins font-light text-[#111111] leading-none"
                  >
                    {eff.kickerText || 'Hidro'}
                  </InlineEditableText>
                  <InlineEditableText
                    slot="accentText"
                    fieldKey="accentText"
                    value={eff.accentText || 'Honey'}
                    editable={editable}
                    activeEditingSlot={editingSlot}
                    setActiveEditingSlot={setEditingSlot}
                    onFieldChange={onFieldChange}
                    onSelectSlot={onSelectSlot}
                    style={{
                      fontSize: `${Math.round(58 * bodyScale)}px`,
                      color: eff.accentColor,
                    }}
                    className="font-label-decaf font-bold leading-none ml-1.5"
                  >
                    {eff.accentText || 'Honey'}
                  </InlineEditableText>
                </div>

                {eff.visible.notes && (cleanNotes || editable) && (
                  <InlineEditableText
                    slot="notes"
                    fieldKey="notes"
                    value={config.notes}
                    placeholder="Notas de cata..."
                    multiline
                    editable={editable}
                    activeEditingSlot={editingSlot}
                    setActiveEditingSlot={setEditingSlot}
                    onFieldChange={onFieldChange}
                    onSelectSlot={onSelectSlot}
                    style={{ fontSize: `${Math.round(21 * bodyScale)}px`, maxWidth: '64%' }}
                    className="mt-14 font-label-poppins italic text-[#1A1A1A] leading-snug text-left"
                  >
                    {cleanNotes ? (
                      cleanNotes.split('·').map((seg, i) => <div key={i}>{seg.trim()}</div>)
                    ) : (
                      <span className="opacity-45">Agregar notas</span>
                    )}
                  </InlineEditableText>
                )}
              </div>
            ) : eff.specialVariant === 'decaf-ropes' ? (
              <div className="mt-12 flex-1 flex flex-col items-center text-center">
                <InlineEditableText
                  slot="commercialReference"
                  fieldKey="commercialReference"
                  value={config.commercialReference || 'OMBLIGÓN'}
                  editable={editable}
                  activeEditingSlot={editingSlot}
                  setActiveEditingSlot={setEditingSlot}
                  onFieldChange={onFieldChange}
                  onSelectSlot={onSelectSlot}
                  style={{ fontSize: `${Math.round(68 * titleScale)}px` }}
                  className="font-black uppercase text-[#090909] leading-none tracking-[0.01em]"
                  inputClassName="text-center font-black uppercase"
                >
                  {(config.commercialReference || config.variety || 'OMBLIGÓN').toUpperCase()}
                </InlineEditableText>

                {/* Cuerdas trenzadas + Decaf azul lúdico */}
                <div className="relative w-full h-[185px] -mt-3 flex items-center justify-center">
                  <svg
                    viewBox="0 0 516 190"
                    className="absolute inset-0 w-full h-full pointer-events-none"
                    aria-hidden="true"
                  >
                    <g>
                      <path
                        d="M78 4 C74 34, 84 62, 78 96"
                        stroke="#AE855B"
                        strokeWidth="12"
                        strokeLinecap="round"
                        fill="none"
                      />
                      <path
                        d="M78 4 C74 34, 84 62, 78 96"
                        stroke="#DCC2A3"
                        strokeWidth="5.5"
                        strokeDasharray="6 5"
                        strokeLinecap="round"
                        fill="none"
                      />
                      <ellipse cx="78" cy="88" rx="12" ry="8.5" fill="#8C6743" />
                      <circle cx="78" cy="101" r="4.5" fill="#1F2937" />
                    </g>
                    <g>
                      <path
                        d="M428 4 C432 34, 422 62, 428 92"
                        stroke="#AE855B"
                        strokeWidth="12"
                        strokeLinecap="round"
                        fill="none"
                      />
                      <path
                        d="M428 4 C432 34, 422 62, 428 92"
                        stroke="#DCC2A3"
                        strokeWidth="5.5"
                        strokeDasharray="6 5"
                        strokeLinecap="round"
                        fill="none"
                      />
                      <ellipse cx="428" cy="84" rx="12" ry="8.5" fill="#8C6743" />
                      <circle cx="428" cy="96" r="4.5" fill="#1F2937" />
                    </g>
                  </svg>

                  <InlineEditableText
                    slot="accentText"
                    fieldKey="accentText"
                    value={eff.accentText || 'Decaf'}
                    editable={editable}
                    activeEditingSlot={editingSlot}
                    setActiveEditingSlot={setEditingSlot}
                    onFieldChange={onFieldChange}
                    onSelectSlot={onSelectSlot}
                    style={{
                      fontSize: `${Math.round(98 * bodyScale)}px`,
                      color: eff.accentColor,
                      transform: 'rotate(-4deg)',
                    }}
                    className="font-label-decaf font-bold leading-none mt-12"
                    inputClassName="text-center font-bold"
                  >
                    {eff.accentText || 'Decaf'}
                  </InlineEditableText>
                </div>
              </div>
            ) : eff.specialVariant === 'christmas-script' ? (
              <div className="mt-10 flex-1 flex flex-col items-start">
                <InlineEditableText
                  slot="commercialReference"
                  fieldKey="commercialReference"
                  value={config.commercialReference || config.variety || 'PAPAYO'}
                  editable={editable}
                  activeEditingSlot={editingSlot}
                  setActiveEditingSlot={setEditingSlot}
                  onFieldChange={onFieldChange}
                  onSelectSlot={onSelectSlot}
                  style={{ fontSize: `${Math.round(68 * titleScale)}px` }}
                  className="-ml-2 font-black uppercase text-[#090909] leading-[0.95]"
                  inputClassName="font-black uppercase"
                >
                  {(config.commercialReference || config.variety || 'PAPAYO').toUpperCase()}
                </InlineEditableText>

                <InlineEditableText
                  slot="accentText"
                  fieldKey="accentText"
                  value={eff.accentText || 'Christmas Edition'}
                  editable={editable}
                  activeEditingSlot={editingSlot}
                  setActiveEditingSlot={setEditingSlot}
                  onFieldChange={onFieldChange}
                  onSelectSlot={onSelectSlot}
                  style={{
                    fontSize: `${Math.round(48 * bodyScale)}px`,
                    color: eff.accentColor,
                  }}
                  className="ml-[138px] mt-1 font-label-script font-bold leading-none whitespace-nowrap"
                >
                  {eff.accentText || 'Christmas Edition'}
                </InlineEditableText>

                {/* Recuadro blanco limpio sobre el cruce de la franja navideña */}
                <div className="mt-6 -ml-6 w-[72%] bg-white px-5 py-6 text-center flex flex-col items-center gap-4">
                  {eff.visible.process && (cleanProcess || editable) && (
                    <InlineEditableText
                      slot="process"
                      fieldKey="process"
                      value={config.process}
                      editable={editable}
                      activeEditingSlot={editingSlot}
                      setActiveEditingSlot={setEditingSlot}
                      onFieldChange={onFieldChange}
                      onSelectSlot={onSelectSlot}
                      style={{ fontSize: `${Math.round(22 * bodyScale)}px` }}
                      className="font-bold text-[#111111] leading-tight"
                      inputClassName="text-center font-bold"
                    >
                      {processLines.map((line, i) => (
                        <div key={i}>{line}</div>
                      ))}
                    </InlineEditableText>
                  )}

                  {eff.visible.notes && (cleanNotes || editable) && (
                    <InlineEditableText
                      slot="notes"
                      fieldKey="notes"
                      value={config.notes}
                      multiline
                      editable={editable}
                      activeEditingSlot={editingSlot}
                      setActiveEditingSlot={setEditingSlot}
                      onFieldChange={onFieldChange}
                      onSelectSlot={onSelectSlot}
                      style={{ fontSize: `${Math.round(20.5 * bodyScale)}px` }}
                      className="font-reading italic text-[#1A1A1A] leading-snug"
                      inputClassName="text-center italic"
                    >
                      {cleanNotes}
                    </InlineEditableText>
                  )}
                </div>
              </div>
            ) : config.templateStyle === 'blend' ? (
              <div className="mt-8 flex-1 flex flex-col items-center text-center">
                {eff.visible.edition && (eff.kickerText || config.edition) && (
                  <InlineEditableText
                    slot="kickerText"
                    fieldKey="kickerText"
                    value={eff.kickerText || config.edition}
                    editable={editable}
                    activeEditingSlot={editingSlot}
                    setActiveEditingSlot={setEditingSlot}
                    onFieldChange={onFieldChange}
                    onSelectSlot={onSelectSlot}
                    style={{ fontSize: `${Math.round(36 * bodyScale)}px` }}
                    className="font-normal text-[#111111] leading-tight"
                    inputClassName="text-center"
                  >
                    {eff.kickerText || config.edition}
                  </InlineEditableText>
                )}

                <InlineEditableText
                  slot="commercialReference"
                  fieldKey="commercialReference"
                  value={config.commercialReference}
                  editable={editable}
                  activeEditingSlot={editingSlot}
                  setActiveEditingSlot={setEditingSlot}
                  onFieldChange={onFieldChange}
                  onSelectSlot={onSelectSlot}
                  style={{
                    fontSize: `${Math.round(52 * titleScale)}px`,
                    fontWeight: titleWeightNum,
                    letterSpacing: `${eff.titleTracking}em`,
                  }}
                  className="mt-2 font-label-advent text-[#111111] leading-tight"
                  inputClassName="text-center"
                >
                  {config.commercialReference}
                </InlineEditableText>

                {eff.visible.variety && varietyLines.length > 0 && (
                  <InlineEditableText
                    slot="variety"
                    fieldKey="variety"
                    value={config.variety}
                    editable={editable}
                    activeEditingSlot={editingSlot}
                    setActiveEditingSlot={setEditingSlot}
                    onFieldChange={onFieldChange}
                    onSelectSlot={onSelectSlot}
                    style={{ fontSize: `${Math.round(26 * bodyScale)}px` }}
                    className="mt-10 font-label-poppins font-bold italic text-[#0F0F0F] leading-[1.32]"
                    inputClassName="text-center font-bold italic"
                  >
                    {varietyLines.map((line, i) => (
                      <div key={i}>{line}</div>
                    ))}
                  </InlineEditableText>
                )}

                {eff.visible.process && processLines.length > 0 && (
                  <InlineEditableText
                    slot="process"
                    fieldKey="process"
                    value={config.process}
                    editable={editable}
                    activeEditingSlot={editingSlot}
                    setActiveEditingSlot={setEditingSlot}
                    onFieldChange={onFieldChange}
                    onSelectSlot={onSelectSlot}
                    style={{ fontSize: `${Math.round(19 * bodyScale)}px` }}
                    className="mt-6 font-label-poppins font-normal text-[#1A1A1A] leading-[1.35]"
                    inputClassName="text-center"
                  >
                    {processLines.map((line, i) => (
                      <div key={i}>{line}</div>
                    ))}
                  </InlineEditableText>
                )}

                {eff.visible.notes && (cleanNotes || editable) && (
                  <InlineEditableText
                    slot="notes"
                    fieldKey="notes"
                    value={config.notes}
                    multiline
                    editable={editable}
                    activeEditingSlot={editingSlot}
                    setActiveEditingSlot={setEditingSlot}
                    onFieldChange={onFieldChange}
                    onSelectSlot={onSelectSlot}
                    style={{ fontSize: `${Math.round(18 * bodyScale)}px` }}
                    className="mt-12 font-label-poppins italic text-[#1A1A1A] leading-snug"
                    inputClassName="text-center italic"
                  >
                    {cleanNotes}
                  </InlineEditableText>
                )}
              </div>
            ) : (
              /* EDITORIAL LIMPIA (Págs. 1–8: Advent Pro título + Poppins Bold Italic + Poppins Italic) */
              <div
                className={`mt-5 flex-1 flex flex-col ${
                  eff.contentAlign === 'center' ? 'items-center text-center' : 'items-start text-left'
                }`}
              >
                {eff.visible.edition &&
                  config.edition &&
                  config.edition.toUpperCase() !== 'DECAF' && (
                    <span
                      style={{
                        color: eff.accentColor,
                        fontSize: `${Math.round(16 * bodyScale)}px`,
                      }}
                      className="font-label-poppins font-semibold uppercase tracking-[0.14em] mb-1"
                    >
                      {config.edition}
                    </span>
                  )}

                <InlineEditableText
                  slot="commercialReference"
                  fieldKey="commercialReference"
                  value={config.commercialReference}
                  editable={editable}
                  activeEditingSlot={editingSlot}
                  setActiveEditingSlot={setEditingSlot}
                  onFieldChange={onFieldChange}
                  onSelectSlot={onSelectSlot}
                  style={{
                    fontSize: `${Math.round(48 * titleScale)}px`,
                    fontWeight: titleWeightNum,
                    letterSpacing: `${eff.titleTracking}em`,
                    marginLeft: eff.contentAlign === 'center' ? 0 : '22px',
                  }}
                  className="font-label-advent text-[#111111] leading-tight"
                >
                  {config.commercialReference || 'GRATITUD'}
                </InlineEditableText>

                {eff.visible.variety && (
                  <InlineEditableText
                    slot="variety"
                    fieldKey="variety"
                    value={config.variety}
                    editable={editable}
                    activeEditingSlot={editingSlot}
                    setActiveEditingSlot={setEditingSlot}
                    onFieldChange={onFieldChange}
                    onSelectSlot={onSelectSlot}
                    style={{ fontSize: `${Math.round(24 * bodyScale)}px` }}
                    className="mt-5 font-label-poppins font-bold italic text-[#0F0F0F] leading-[1.28]"
                  >
                    {varietyLines.map((line, i) => (
                      <div key={i}>{line}</div>
                    ))}
                    {config.edition.toUpperCase() === 'DECAF' && <div>DECAF</div>}
                  </InlineEditableText>
                )}

                {eff.visible.process && processLines.length > 0 && (
                  <InlineEditableText
                    slot="process"
                    fieldKey="process"
                    value={config.process}
                    editable={editable}
                    activeEditingSlot={editingSlot}
                    setActiveEditingSlot={setEditingSlot}
                    onFieldChange={onFieldChange}
                    onSelectSlot={onSelectSlot}
                    style={{ fontSize: `${Math.round(23.5 * bodyScale)}px` }}
                    className="font-label-poppins font-bold italic text-[#0F0F0F] leading-[1.28]"
                  >
                    {processLines.map((line, i) => (
                      <div key={i}>{line}</div>
                    ))}
                  </InlineEditableText>
                )}

                {eff.visible.notes && (cleanNotes || editable) && (
                  <InlineEditableText
                    slot="notes"
                    fieldKey="notes"
                    value={config.notes}
                    multiline
                    placeholder="Agregar notas de cata..."
                    editable={editable}
                    activeEditingSlot={editingSlot}
                    setActiveEditingSlot={setEditingSlot}
                    onFieldChange={onFieldChange}
                    onSelectSlot={onSelectSlot}
                    style={{ fontSize: `${Math.round(20 * bodyScale)}px`, maxWidth: '82%' }}
                    className="mt-5 font-label-poppins italic text-[#1F1F1D] leading-[1.28]"
                  >
                    {cleanNotes}
                  </InlineEditableText>
                )}
              </div>
            )}

            {/* PIE DE ETIQUETA (REGIÓN + PESO — Nunca CREATOR ni FARM) */}
            <div className="mt-auto pt-4 flex items-end justify-between gap-4 shrink-0">
              {eff.visible.region && locationLines.length > 0 ? (
                <InlineEditableText
                  slot="region"
                  fieldKey="region"
                  value={config.region}
                  editable={editable}
                  activeEditingSlot={editingSlot}
                  setActiveEditingSlot={setEditingSlot}
                  onFieldChange={onFieldChange}
                  onSelectSlot={onSelectSlot}
                  className="text-left"
                >
                  <div className="text-[18px] font-normal tracking-[0.06em] text-[#1F1F1D] leading-tight">
                    {regionHeader}
                  </div>
                  <div className="text-[22px] font-bold text-[#111111] leading-[1.14]">
                    {locationLines.map((line, i) => (
                      <div key={i}>{line}</div>
                    ))}
                  </div>
                </InlineEditableText>
              ) : (
                <div />
              )}

              {eff.visible.weight && (
                <InlineEditableText
                  slot="weight"
                  fieldKey="weight"
                  value={config.weight}
                  editable={editable}
                  activeEditingSlot={editingSlot}
                  setActiveEditingSlot={setEditingSlot}
                  onFieldChange={onFieldChange}
                  onSelectSlot={onSelectSlot}
                  className="text-right"
                  inputClassName="text-right w-28"
                >
                  <span className="text-[26px] font-normal text-[#111111] leading-none">
                    {config.weight || '250g'}
                  </span>
                </InlineEditableText>
              )}
            </div>
          </div>

          {/* Guía visual opcional del ojal superior (solo en modo edición admin) */}
          {showSafeGuide && (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-[18px] right-[18px] w-[84px] h-[94px] rounded border border-dashed border-[#C24600] bg-[#C24600]/8 flex items-center justify-center text-[14px] font-semibold text-[#C24600] no-print"
            >
              Ojal
            </div>
          )}
        </div>
      )}
    </div>
  );
}
