'use client';

import React, { useMemo, useState, useSyncExternalStore } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  CheckCircle2,
  Download,
  FileImage,
  Layers,
  Lock,
  Pencil,
} from 'lucide-react';
import { useDemoStore } from '@/lib/demo-store';
import { buildLabelSvg, exportLabelPngBlob, labelConfigFromCoffee } from '@/lib/label-svg';
import { BagFinish } from '@/lib/types';
import { ASSETS, ROUTES } from '@/lib/links';
import {
  composeOfficialMockupBlob,
  isChristmasEdition,
  isTransparentBlendEdition,
  OFFICIAL_MOCKUP_HEIGHT,
  OFFICIAL_MOCKUP_WIDTH,
  resolveAllowedBagFinish,
} from '@/lib/mockup-warp';
import { StudioBagMockup } from '@/components/shared/StudioBagMockup';

const subscribeNoop = () => () => {};
const getClientSearch = () => (typeof window !== 'undefined' ? window.location.search : '');
const getServerSearch = () => '';

function triggerDownload(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}

export function MockupsStudioView() {
  const { adminCoffees, activeLabel, labelDrafts, loadCoffeeIntoLabelEditor } = useDemoStore();
  const urlSearch = useSyncExternalStore(subscribeNoop, getClientSearch, getServerSearch);

  const urlCoffeeMatch = useMemo(() => {
    const coffeeParam = new URLSearchParams(urlSearch).get('coffee');
    return coffeeParam ? adminCoffees.find((c) => c.id === coffeeParam) : undefined;
  }, [urlSearch, adminCoffees]);

  const [manualCoffeeId, setManualCoffeeId] = useState<string | null>(null);
  const [useActiveEditorLabel, setUseActiveEditorLabel] = useState(false);
  const [manualFinish, setManualFinish] = useState<BagFinish | null>(null);
  const [isExportingMockup, setIsExportingMockup] = useState(false);
  const [isExportingLabelPng, setIsExportingLabelPng] = useState(false);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  const selectedCoffeeId =
    manualCoffeeId ?? urlCoffeeMatch?.id ?? activeLabel.linkedCoffeeId ?? adminCoffees[0]?.id ?? '';

  const selectedCoffee =
    adminCoffees.find((c) => c.id === selectedCoffeeId) ?? adminCoffees[0];

  const finish: BagFinish = manualFinish ?? selectedCoffee?.recommendedBag ?? 'azul-petroleo';

  const displayLabel = useMemo(
    () =>
      useActiveEditorLabel
        ? activeLabel
        : labelDrafts[selectedCoffee.id] ?? labelConfigFromCoffee(selectedCoffee, 'es'),
    [useActiveEditorLabel, activeLabel, labelDrafts, selectedCoffee]
  );

  const allowsRedBag = useMemo(
    () =>
      isChristmasEdition({
        templateStyle: displayLabel.templateStyle,
        edition: displayLabel.edition,
        commercialName: displayLabel.commercialReference,
      }),
    [displayLabel.templateStyle, displayLabel.edition, displayLabel.commercialReference]
  );

  const allowsTransparentBag = useMemo(
    () =>
      isTransparentBlendEdition({
        templateStyle: displayLabel.templateStyle,
        edition: displayLabel.edition,
        commercialName: displayLabel.commercialReference,
      }),
    [displayLabel.templateStyle, displayLabel.edition, displayLabel.commercialReference]
  );

  const effectiveFinish = useMemo(
    () =>
      resolveAllowedBagFinish(finish, {
        templateStyle: displayLabel.templateStyle,
        edition: displayLabel.edition,
        commercialName: displayLabel.commercialReference,
      }).finish,
    [finish, displayLabel.templateStyle, displayLabel.edition, displayLabel.commercialReference]
  );

  const displaySvgMarkup = useMemo(() => buildLabelSvg(displayLabel), [displayLabel]);

  const handleDownloadOfficialMockup = async () => {
    setIsExportingMockup(true);
    setStatusMessage(null);
    try {
      const blob = await composeOfficialMockupBlob({
        finish: effectiveFinish,
        labelConfig: displayLabel,
        svgMarkup: displaySvgMarkup,
      });
      const safeName = (displayLabel.commercialReference || 'mockup')
        .toLowerCase()
        .replace(/[^a-z0-9-_]+/g, '-');
      triggerDownload(blob, `gratitud-mockup-${safeName}-${effectiveFinish}.png`);
      setStatusMessage(
        `Mockup oficial descargado (${OFFICIAL_MOCKUP_WIDTH} × ${OFFICIAL_MOCKUP_HEIGHT} px, fondo transparente PNG).`
      );
    } catch {
      setStatusMessage('No fue posible generar el archivo PNG del mockup en este navegador.');
    } finally {
      setIsExportingMockup(false);
    }
  };

  const handleDownloadLabelPng = async () => {
    setIsExportingLabelPng(true);
    setStatusMessage(null);
    try {
      const { blob, widthPx, heightPx } = await exportLabelPngBlob(
        displayLabel,
        displaySvgMarkup,
        3
      );
      const safeName = (displayLabel.commercialReference || 'etiqueta')
        .toLowerCase()
        .replace(/[^a-z0-9-_]+/g, '-');
      triggerDownload(blob, `gratitud-etiqueta-${safeName}-${widthPx}x${heightPx}px.png`);
      setStatusMessage(
        `Etiqueta imprimible PNG descargada a ${widthPx} × ${heightPx} px (~288 DPI).`
      );
    } catch {
      setStatusMessage('No fue posible exportar la etiqueta PNG en este navegador.');
    } finally {
      setIsExportingLabelPng(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="grid lg:grid-cols-12 gap-6 items-start">
        {/* Controles del estudio de mockups */}
        <section className="lg:col-span-5 bg-white rounded-xl border border-[#E4E2DC] p-6 space-y-5">
          <div>
            <h2 className="font-gratitud-display text-lg font-bold text-[#222220]">
              Mapeo automático sobre empaques oficiales
            </h2>
            <p className="text-xs text-[#5A5A56] mt-1">
              Proyección exacta sobre la tarjeta blanca de los tres mockups oficiales sin editar en Photoshop.
            </p>
          </div>

          <div className="space-y-4">
            <div>
              <label htmlFor="mk-coffee" className="block text-xs font-semibold text-[#444444] mb-1.5">
                Referencia de café
              </label>
              <select
                id="mk-coffee"
                disabled={useActiveEditorLabel}
                value={selectedCoffeeId}
                onChange={(e) => {
                  const id = e.target.value;
                  setManualCoffeeId(id);
                  const found = adminCoffees.find((c) => c.id === id);
                  if (found) setManualFinish(found.recommendedBag);
                  setStatusMessage(null);
                }}
                className="w-full px-3 py-2 text-sm bg-[#F8F8F6] border border-[#E4E2DC] rounded-lg disabled:opacity-50"
              >
                {adminCoffees.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.commercialName} — {c.variety} ({c.presentation})
                  </option>
                ))}
              </select>
            </div>

            <label className="flex items-start gap-2.5 text-xs text-[#444444] cursor-pointer">
              <input
                type="checkbox"
                checked={useActiveEditorLabel}
                onChange={(e) => {
                  setUseActiveEditorLabel(e.target.checked);
                  setStatusMessage(null);
                }}
                className="mt-0.5 rounded border-[#444444]/30"
              />
              <span>
                Usar directamente los cambios sin guardar abiertos en el{' '}
                <strong>Estudio de Etiquetas</strong> ({activeLabel.commercialReference})
              </span>
            </label>

            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                <span className="text-xs font-semibold text-[#444444]">
                  Empaque oficial ({OFFICIAL_MOCKUP_WIDTH} × {OFFICIAL_MOCKUP_HEIGHT})
                </span>
                <span className="text-[11px] text-[#8F3300] font-medium">
                  {allowsRedBag
                    ? 'Exclusivo Rojo Navidad'
                    : allowsTransparentBag
                      ? 'Exclusivo Transparente (Ancestros)'
                      : 'Solo Azul petróleo'}
                </span>
              </div>
              <div className="grid grid-cols-3 gap-2">
                {(
                  [
                    { key: 'azul-petroleo', label: 'Azul petróleo' },
                    { key: 'transparente', label: 'Transparente' },
                    { key: 'navidad-rojo', label: 'Rojo Navidad' },
                  ] as const
                ).map((item) => {
                  const disabledRed = item.key === 'navidad-rojo' && !allowsRedBag;
                  const disabledTransparent =
                    item.key === 'transparente' && !allowsTransparentBag;
                  const isLocked = disabledRed || disabledTransparent;
                  const active = effectiveFinish === item.key;
                  const lockTooltip = disabledRed
                    ? 'El empaque rojo es exclusivo de PAPAYO Christmas Edition'
                    : disabledTransparent
                      ? 'El empaque transparente es exclusivo del Blend Ancestros'
                      : item.label;
                  return (
                    <button
                      key={item.key}
                      type="button"
                      disabled={isLocked}
                      title={lockTooltip}
                      onClick={() => {
                        setManualFinish(item.key);
                        setStatusMessage(null);
                      }}
                      className={`inline-flex items-center justify-center gap-1 px-2.5 py-2 text-xs font-semibold rounded-lg border transition-colors ${
                        active
                          ? 'bg-[#34483C] text-white border-[#34483C]'
                          : isLocked
                            ? 'bg-[#F8F8F6] text-[#9A9A95] border-[#E4E2DC] cursor-not-allowed'
                            : 'bg-[#F8F8F6] text-[#444444] border-[#E4E2DC] hover:border-[#444444]/40'
                      }`}
                    >
                      {isLocked && (
                        <Lock className="w-3 h-3 shrink-0" strokeWidth={1.5} aria-hidden="true" />
                      )}
                      <span>{item.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Acciones de descarga directa */}
            <div className="pt-3 border-t border-[#E4E2DC] space-y-2.5">
              <button
                type="button"
                disabled={isExportingMockup}
                onClick={handleDownloadOfficialMockup}
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-semibold text-white bg-[#C24600] hover:bg-[#A63B00] disabled:opacity-60 rounded-lg transition-colors"
              >
                <Download className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
                {isExportingMockup
                  ? 'Generando Mockup PNG...'
                  : 'Descargar Mockup Oficial PNG (1426 × 1103)'}
              </button>

              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  disabled={isExportingLabelPng}
                  onClick={handleDownloadLabelPng}
                  className="inline-flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-semibold text-white bg-[#34483C] hover:bg-[#27372D] disabled:opacity-60 rounded-lg transition-colors"
                >
                  <FileImage className="w-3.5 h-3.5" strokeWidth={1.5} aria-hidden="true" />
                  {isExportingLabelPng ? 'Exportando...' : 'Etiqueta PNG'}
                </button>

                <Link
                  href={ROUTES.admin.etiquetas}
                  onClick={() => {
                    if (!useActiveEditorLabel) {
                      loadCoffeeIntoLabelEditor(selectedCoffee.id);
                    }
                  }}
                  className="inline-flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-semibold text-[#222220] bg-[#F3F2EE] hover:bg-[#E7E5DE] rounded-lg transition-colors"
                >
                  <Pencil className="w-3.5 h-3.5" strokeWidth={1.5} aria-hidden="true" />
                  Personalizar etiqueta
                </Link>
              </div>

              {statusMessage && (
                <p className="text-xs font-medium text-[#34483C] bg-[#F3F6F4] border border-[#34483C]/20 rounded-lg px-3 py-2">
                  {statusMessage}
                </p>
              )}
            </div>
          </div>

          <div className="p-4 rounded-xl bg-[#F8F8F6] border border-[#E4E2DC] text-xs text-[#444444] space-y-2">
            <p className="font-semibold text-[#222220] flex items-center gap-1.5">
              <Layers className="w-4 h-4 text-[#C24600]" strokeWidth={1.5} aria-hidden="true" />
              Mapeo proyectivo y preservación física
            </p>
            <p>
              1. Base oficial PNG transparente ({OFFICIAL_MOCKUP_WIDTH} × {OFFICIAL_MOCKUP_HEIGHT} px)
              con cordón trenzado y ojal metálico reales.
            </p>
            <p>
              2. Deformación proyectiva por matriz homográfica sobre los 4 vértices exactos de la tarjeta
              blanca, manteniendo cordón y ojal por encima al exportar.
            </p>
          </div>
        </section>

        {/* Escenario de visualización del mockup */}
        <section className="lg:col-span-7 bg-[#F6F5F0] rounded-xl border border-[#E4E2DC] p-8 sm:p-10 flex flex-col items-center justify-center min-h-[480px]">
          <StudioBagMockup
            labelConfig={displayLabel}
            finish={effectiveFinish}
            size="lg"
            priority
          />
          <div className="mt-6 text-center space-y-1">
            <p className="font-gratitud-display text-lg font-bold text-[#222220]">
              {displayLabel.commercialReference} · {displayLabel.variety}
            </p>
            <p className="text-xs text-[#5A5A56]">
              Empaque oficial:{' '}
              {effectiveFinish === 'azul-petroleo'
                ? 'Azul petróleo'
                : effectiveFinish === 'transparente'
                  ? 'Transparente con granos visibles'
                  : 'Rojo edición especial de Navidad'}
            </p>
          </div>
        </section>
      </div>

      {/* Estado de mockups oficiales vs referencias iPhone */}
      <section className="bg-white rounded-xl border border-[#E4E2DC] p-6 space-y-4">
        <div className="flex items-start gap-3">
          <CheckCircle2 className="w-5 h-5 text-[#34483C] shrink-0 mt-0.5" strokeWidth={1.5} aria-hidden="true" />
          <div className="space-y-1 text-xs text-[#444444]">
            <h3 className="font-gratitud-display text-base font-bold text-[#222220]">
              Mockups oficiales activos + archivo físico de referencia iPhone
            </h3>
            <p className="leading-relaxed">
              Los 3 empaques oficiales de estudio (`gratitud_azul`, `gratitud_transparente` y
              `gratitud_rojo` exclusivo para Navidad) ya alimentan tanto la tienda pública como este
              compositor automático. Las fotografías reales anteriores tomadas con iPhone se conservan
              abajo únicamente como registro interno (contienen textos CREATOR/FARM bloqueados en web).
            </p>
          </div>
        </div>

        <div className="grid sm:grid-cols-3 gap-4 pt-2">
          {[
            {
              src: ASSETS.photos.bagAzulRef,
              title: 'Archivo físico · Azul petróleo',
              caption: 'Foto iPhone original (solo referencia interna)',
            },
            {
              src: ASSETS.photos.bagTransparenteRefA,
              title: 'Archivo físico · Transparente',
              caption: 'Foto iPhone original (solo referencia interna)',
            },
            {
              src: ASSETS.photos.bagNavidadRefA,
              title: 'Archivo físico · Edición Navidad',
              caption: 'Foto iPhone original (solo referencia interna)',
            },
          ].map((ref) => (
            <figure key={ref.title} className="rounded-lg border border-[#E4E2DC] overflow-hidden bg-[#F8F8F6]">
              <div className="relative aspect-[4/3] w-full">
                <Image
                  src={ref.src}
                  alt={ref.title}
                  fill
                  sizes="(max-width: 640px) 100vw, 360px"
                  className="object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <figcaption className="p-3 text-xs">
                <p className="font-semibold text-[#222220]">{ref.title}</p>
                <p className="text-[11px] text-[#5A5A56]">{ref.caption}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>
    </div>
  );
}
