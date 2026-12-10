'use client';

import React, { useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  AlignCenter,
  AlignLeft,
  AlignRight,
  CheckCircle2,
  Download,
  FileImage,
  ImagePlus,
  Layers,
  Lock,
  MousePointerClick,
  Printer,
  RefreshCw,
  Sliders,
  Sparkles,
  Trash2,
} from 'lucide-react';
import { useCatalogStore } from '@/lib/catalog-store';
import {
  buildLabelSvg,
  exportLabelPngBlob,
  getArchetypeDefaults,
  validateLabelOverflow,
} from '@/lib/label-svg';
import {
  composeOfficialMockupBlob,
  isChristmasEdition,
  isTransparentBlendEdition,
  resolveAllowedBagFinish,
} from '@/lib/mockup-warp';
import {
  BagFinish,
  LabelConfig,
  LabelDesignMode,
  LabelSpecialVariant,
  LabelStripVariant,
  LabelTemplateStyle,
  LabelVisibleSections,
} from '@/lib/types';
import { StudioBagMockup } from '@/components/shared/StudioBagMockup';
import { EditableLabelSlot, LabelHtmlArtboard } from '@/components/shared/LabelHtmlArtboard';

const DIMENSION_PRESETS = [
  { label: 'Estándar 60 × 95 mm', widthMm: 60, heightMm: 95 },
  { label: 'Compacta 55 × 90 mm', widthMm: 55, heightMm: 90 },
  { label: 'Editorial 70 × 110 mm', widthMm: 70, heightMm: 110 },
];

const ACCENT_SWATCHES = [
  { label: 'Azul petróleo', hex: '#0D3A52' },
  { label: 'Naranja HidroHoney', hex: '#FF6100' },
  { label: 'Azul Decaf', hex: '#5B8DF0' },
  { label: 'Rojo Navidad', hex: '#B5121B' },
  { label: 'Carbón', hex: '#444444' },
];

const VISIBLE_SECTION_ITEMS: { key: keyof LabelVisibleSections; label: string }[] = [
  { key: 'edition', label: 'Edición / Kicker' },
  { key: 'variety', label: 'Variedad' },
  { key: 'process', label: 'Proceso' },
  { key: 'notes', label: 'Notas de cata' },
  { key: 'region', label: 'Región y país' },
  { key: 'weight', label: 'Peso' },
];

function triggerBlobDownload(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}

export function LabelEditorView({ onPersist }: { onPersist?: (config: LabelConfig) => Promise<void> }) {
  const {
    adminCoffees,
    activeLabel,
    setActiveLabel,
    loadCoffeeIntoLabelEditor,
    syncLabelToCoffeeProduct,
  } = useCatalogStore();

  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [pngScale, setPngScale] = useState<1 | 2 | 3>(3);
  const [previewTab, setPreviewTab] = useState<'label' | 'mockup'>('label');
  const [previewBag, setPreviewBag] = useState<BagFinish>('azul-petroleo');
  const [showSafeGuide, setShowSafeGuide] = useState(true);
  const [activeSlot, setActiveSlot] = useState<EditableLabelSlot | null>(null);
  const [exportStatus, setExportStatus] = useState<string | null>(null);
  const [isExportingPng, setIsExportingPng] = useState(false);
  const [isExportingMockup, setIsExportingMockup] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  const designMode: LabelDesignMode = activeLabel.designMode ?? 'template';
  const isCustomImage = designMode === 'custom_image';
  const validation = useMemo(() => validateLabelOverflow(activeLabel), [activeLabel]);
  const svgMarkup = useMemo(() => buildLabelSvg(activeLabel), [activeLabel]);

  const allowsRedBag = useMemo(
    () =>
      isChristmasEdition({
        templateStyle: activeLabel.templateStyle,
        edition: activeLabel.edition,
        commercialName: activeLabel.commercialReference,
      }),
    [activeLabel.templateStyle, activeLabel.edition, activeLabel.commercialReference]
  );

  const allowsTransparentBag = useMemo(
    () =>
      isTransparentBlendEdition({
        templateStyle: activeLabel.templateStyle,
        edition: activeLabel.edition,
        commercialName: activeLabel.commercialReference,
      }),
    [activeLabel.templateStyle, activeLabel.edition, activeLabel.commercialReference]
  );

  const effectiveBagFinish = useMemo(
    () =>
      resolveAllowedBagFinish(previewBag, {
        templateStyle: activeLabel.templateStyle,
        edition: activeLabel.edition,
        commercialName: activeLabel.commercialReference,
      }).finish,
    [
      previewBag,
      activeLabel.templateStyle,
      activeLabel.edition,
      activeLabel.commercialReference,
    ]
  );

  const linkedCoffee = useMemo(
    () => adminCoffees.find((c) => c.id === activeLabel.linkedCoffeeId),
    [adminCoffees, activeLabel.linkedCoffeeId]
  );

  const updateField = <K extends keyof LabelConfig>(
    key: K,
    value: LabelConfig[K]
  ) => {
    setExportStatus(null);
    setActiveLabel((prev) => ({ ...prev, [key]: value }));
  };

  const handleSelectCoffee = (coffeeId: string) => {
    if (!coffeeId) return;
    loadCoffeeIntoLabelEditor(coffeeId);
    const found = adminCoffees.find((c) => c.id === coffeeId);
    if (found) {
      setPreviewBag(found.recommendedBag);
    }
    setActiveSlot(null);
    setExportStatus(null);
  };

  const handleTemplateChange = (nextStyle: LabelTemplateStyle) => {
    setExportStatus(null);
    const defaults = getArchetypeDefaults(nextStyle, activeLabel.linkedCoffeeId);
    setActiveLabel((prev) => ({
      ...prev,
      ...defaults,
      templateStyle: nextStyle,
    }));
    if (nextStyle === 'christmas') {
      setPreviewBag('navidad-rojo');
    } else if (nextStyle === 'blend') {
      setPreviewBag('transparente');
    } else {
      setPreviewBag('azul-petroleo');
    }
  };

  const handleModeChange = (mode: LabelDesignMode) => {
    setExportStatus(null);
    const defaults = getArchetypeDefaults(activeLabel.templateStyle, activeLabel.linkedCoffeeId);
    setActiveLabel((prev) => ({
      ...prev,
      designMode: mode,
      align: prev.align ?? defaults.align ?? 'left',
      logoAlign: prev.logoAlign ?? defaults.logoAlign ?? 'left',
      logoScale: prev.logoScale ?? defaults.logoScale ?? 1,
      titleScale: prev.titleScale ?? defaults.titleScale ?? 1,
      titleTracking: prev.titleTracking ?? defaults.titleTracking ?? 0.26,
      titleWeight: prev.titleWeight ?? defaults.titleWeight ?? 'light',
      bodyScale: prev.bodyScale ?? defaults.bodyScale ?? 1,
      contentOffsetX: prev.contentOffsetX ?? 0,
      contentOffsetY: prev.contentOffsetY ?? 0,
      stripVariant: prev.stripVariant ?? defaults.stripVariant ?? 'none',
      specialVariant: prev.specialVariant ?? defaults.specialVariant ?? 'none',
      accentColor: prev.accentColor ?? defaults.accentColor ?? '#0D3A52',
      showRightStrip:
        prev.showRightStrip ?? defaults.showRightStrip ?? false,
      customArtworkFit: prev.customArtworkFit ?? 'cover',
    }));
  };

  const toggleVisibleSection = (sectionKey: keyof LabelVisibleSections) => {
    setExportStatus(null);
    setActiveLabel((prev) => ({
      ...prev,
      visibleSections: {
        edition: prev.visibleSections?.edition ?? true,
        variety: prev.visibleSections?.variety ?? true,
        process: prev.visibleSections?.process ?? true,
        notes: prev.visibleSections?.notes ?? true,
        region: prev.visibleSections?.region ?? true,
        weight: prev.visibleSections?.weight ?? true,
        [sectionKey]: !(prev.visibleSections?.[sectionKey] ?? true),
      },
    }));
  };

  const handleUploadArtwork = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const result = typeof reader.result === 'string' ? reader.result : '';
      if (!result) return;
      setActiveLabel((prev) => ({
        ...prev,
        designMode: 'custom_image',
        customArtworkDataUrl: result,
        customArtworkName: file.name,
        customArtworkFit: prev.customArtworkFit ?? 'cover',
      }));
      setExportStatus(
        `Arte "${file.name}" cargado en el lienzo y listo para descargar o mapear en el empaque.`
      );
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  const handleSyncAndSave = async () => {
    if (isSaving) return;
    setIsSaving(true);
    try {
      if (!onPersist) throw new Error('Abre la etiqueta desde la ficha del producto para guardarla.');
      await onPersist(activeLabel);
      syncLabelToCoffeeProduct(activeLabel);
      setExportStatus('Etiqueta guardada en el producto.');
    } catch (error) {
      setExportStatus(error instanceof Error ? error.message : 'No se pudo guardar la etiqueta.');
    } finally {
      setIsSaving(false);
    }
  };

  const handleDownloadSvg = () => {
    const blob = new Blob([svgMarkup], { type: 'image/svg+xml;charset=utf-8' });
    const safeName = (activeLabel.commercialReference || 'etiqueta')
      .toLowerCase()
      .replace(/[^a-z0-9-_]+/g, '-');
    triggerBlobDownload(
      blob,
      `gratitud-${safeName}-${activeLabel.widthMm}x${activeLabel.heightMm}mm.svg`
    );
    setExportStatus('Etiqueta vectorial SVG descargada lista para imprenta.');
  };

  const handleDownloadLabelPng = async () => {
    setIsExportingPng(true);
    setExportStatus(null);
    try {
      const { blob, widthPx, heightPx } = await exportLabelPngBlob(
        activeLabel,
        svgMarkup,
        pngScale
      );
      const safeName = (activeLabel.commercialReference || 'etiqueta')
        .toLowerCase()
        .replace(/[^a-z0-9-_]+/g, '-');
      triggerBlobDownload(blob, `etiqueta-${safeName}-${widthPx}x${heightPx}px.png`);
      setExportStatus(
        `Etiqueta PNG lista para impresión exportada a ${widthPx} × ${heightPx} px (escala ${pngScale}x).`
      );
    } catch {
      setExportStatus('No se pudo generar el PNG de la etiqueta en este navegador.');
    } finally {
      setIsExportingPng(false);
    }
  };

  const handleDownloadOfficialMockupPng = async () => {
    setIsExportingMockup(true);
    setExportStatus(null);
    try {
      const blob = await composeOfficialMockupBlob({
        finish: effectiveBagFinish,
        labelConfig: activeLabel,
        svgMarkup,
      });
      const safeName = (activeLabel.commercialReference || 'mockup')
        .toLowerCase()
        .replace(/[^a-z0-9-_]+/g, '-');
      triggerBlobDownload(blob, `mockup-${safeName}-${effectiveBagFinish}.png`);
      setExportStatus(
        `Mockup oficial PNG (1426 × 1103 px) descargado con ${activeLabel.commercialReference} sobre empaque ${effectiveBagFinish}.`
      );
    } catch {
      setExportStatus('No se pudo componer el PNG del mockup oficial en este navegador.');
    } finally {
      setIsExportingMockup(false);
    }
  };

  const handlePrintPdf = () => {
    setPreviewTab('label');
    setTimeout(() => window.print(), 60);
  };

  const effDefaults = getArchetypeDefaults(activeLabel.templateStyle, activeLabel.linkedCoffeeId);
  const currentLogoAlign = activeLabel.logoAlign ?? effDefaults.logoAlign ?? 'left';
  const currentStripVariant: LabelStripVariant =
    activeLabel.stripVariant ?? effDefaults.stripVariant ?? 'none';
  const currentSpecialVariant: LabelSpecialVariant =
    activeLabel.specialVariant ?? effDefaults.specialVariant ?? 'none';

  return (
    <div className="grid lg:grid-cols-12 gap-6 items-start">
      {/* Panel izquierdo: Estudio estandarizado HTML/SVG + Imagen subida */}
      <section className="lg:col-span-6 bg-white rounded-xl border border-[#E4E2DC] p-6 space-y-5 no-print">
        <div className="flex flex-col gap-3 pb-4 border-b border-[#E4E2DC]">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="font-gratitud-display text-lg font-bold text-[#222220]">
                Etiqueta del producto
              </h2>
              <p className="text-xs text-[#5A5A56] mt-0.5">
                Ajusta los textos y prepara la etiqueta con las fuentes y el logotipo oficiales.
              </p>
            </div>
            {linkedCoffee && (
              <span className="text-[11px] font-medium px-2.5 py-1 rounded bg-[#F6F5F0] text-[#444444]">
                Bolsa:{' '}
                {linkedCoffee.recommendedBag === 'navidad-rojo'
                  ? 'Rojo Navidad'
                  : linkedCoffee.recommendedBag === 'transparente'
                    ? 'Transparente (Ancestros)'
                    : 'Azul petróleo'}
              </span>
            )}
          </div>

          <select
            aria-label="Cargar referencia existente en el editor"
            value={activeLabel.linkedCoffeeId ?? ''}
            onChange={(e) => handleSelectCoffee(e.target.value)}
            className="w-full px-3 py-2 text-xs bg-[#F8F8F6] border border-[#E4E2DC] rounded-lg"
          >
            {adminCoffees.map((c) => (
              <option key={c.id} value={c.id}>
                {c.commercialName} ({c.variety} · {c.presentation})
              </option>
            ))}
          </select>

          {/* Selector de 3 modos de personalización */}
          <div className="grid grid-cols-3 gap-1.5 p-1 bg-[#F6F5F0] rounded-lg border border-[#E4E2DC]">
            {[
              { id: 'template' as const, label: 'Plantilla oficial', icon: Layers },
              { id: 'canvas' as const, label: 'Diseño libre', icon: Sliders },
              { id: 'custom_image' as const, label: 'Imagen subida', icon: ImagePlus },
            ].map((tab) => {
              const Icon = tab.icon;
              const active = designMode === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => handleModeChange(tab.id)}
                  className={`inline-flex items-center justify-center gap-1.5 px-2.5 py-2 text-xs font-semibold rounded-md transition-colors ${
                    active
                      ? 'bg-[#0D3A52] text-white'
                      : 'text-[#444444] hover:bg-white/70 hover:text-[#222220]'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5 shrink-0" strokeWidth={1.5} aria-hidden="true" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* MODO 3: Imagen subida personalizada */}
        {isCustomImage ? (
          <div className="space-y-4">
            <div className="p-4 rounded-xl border border-dashed border-[#444444]/30 bg-[#FAF9F6] space-y-3">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-xs font-semibold text-[#222220]">
                    Subir diseño propio para casos especiales
                  </p>
                  <p className="text-[11px] text-[#5A5A56] mt-0.5">
                    Acepta PNG, JPG o SVG. Se adapta al troquel de 60 × 95 mm y se proyecta automáticamente sobre el empaque oficial.
                  </p>
                </div>
                {activeLabel.customArtworkDataUrl && (
                  <button
                    type="button"
                    onClick={() =>
                      setActiveLabel((prev) => ({
                        ...prev,
                        customArtworkDataUrl: undefined,
                        customArtworkName: undefined,
                      }))
                    }
                    className="inline-flex items-center gap-1 px-2.5 py-1 text-[11px] font-semibold text-[#991B1B] bg-[#FFF5F5] border border-[#DC2626]/25 rounded-md"
                  >
                    <Trash2 className="w-3 h-3" strokeWidth={1.5} aria-hidden="true" />
                    Quitar
                  </button>
                )}
              </div>

              <input
                ref={fileInputRef}
                type="file"
                accept="image/png,image/jpeg,image/webp,image/svg+xml"
                onChange={handleUploadArtwork}
                className="hidden"
              />

              <div className="flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-[#0D3A52] hover:bg-[#082B3D] rounded-lg"
                >
                  <ImagePlus className="w-3.5 h-3.5" strokeWidth={1.5} aria-hidden="true" />
                  {activeLabel.customArtworkDataUrl ? 'Reemplazar archivo' : 'Seleccionar PNG / JPG / SVG'}
                </button>
                {activeLabel.customArtworkName && (
                  <span className="text-xs font-data text-[#444444]">
                    {activeLabel.customArtworkName}
                  </span>
                )}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-[#E4E2DC]">
                <label className="flex items-center gap-2 text-xs text-[#444444]">
                  <span>Ajuste al troquel:</span>
                  <select
                    value={activeLabel.customArtworkFit ?? 'cover'}
                    onChange={(e) =>
                      updateField('customArtworkFit', e.target.value as 'cover' | 'contain')
                    }
                    className="px-2.5 py-1 text-xs bg-white border border-[#E4E2DC] rounded"
                  >
                    <option value="cover">Llenar tarjeta (cover)</option>
                    <option value="contain">Mostrar completo (contain)</option>
                  </select>
                </label>

                <label className="flex items-center gap-1.5 text-xs text-[#444444] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={showSafeGuide}
                    onChange={(e) => setShowSafeGuide(e.target.checked)}
                    className="rounded border-[#444444]/30"
                  />
                  <span>Mostrar guía del ojal superior</span>
                </label>
              </div>
            </div>

            <div>
              <label htmlFor="lbl-ref-custom" className="block text-xs font-semibold text-[#444444] mb-1">
                Nombre comercial asociado en catálogo y descarga
              </label>
              <input
                id="lbl-ref-custom"
                type="text"
                value={activeLabel.commercialReference}
                onChange={(e) => updateField('commercialReference', e.target.value)}
                className="w-full px-3 py-2 text-sm bg-[#F8F8F6] border border-[#E4E2DC] rounded-lg"
              />
            </div>
          </div>
        ) : (
          /* MODOS 1 Y 2: Campos comerciales sanitizados + Controles de Lienzo HTML flexible */
          <div className="space-y-4">
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="sm:col-span-2">
                <label htmlFor="lbl-ref" className="block text-xs font-semibold text-[#444444] mb-1">
                  Referencia comercial (titular principal)
                </label>
                <input
                  id="lbl-ref"
                  type="text"
                  value={activeLabel.commercialReference}
                  onChange={(e) => updateField('commercialReference', e.target.value)}
                  className="w-full px-3 py-2 text-sm bg-[#F8F8F6] border border-[#E4E2DC] rounded-lg"
                />
              </div>

              <div>
                <label htmlFor="lbl-variety" className="block text-xs font-semibold text-[#444444] mb-1">
                  Variedad (separa líneas con “·”)
                </label>
                <input
                  id="lbl-variety"
                  type="text"
                  value={activeLabel.variety}
                  onChange={(e) => updateField('variety', e.target.value)}
                  className="w-full px-3 py-2 text-sm bg-[#F8F8F6] border border-[#E4E2DC] rounded-lg"
                />
              </div>

              <div>
                <label htmlFor="lbl-edition" className="block text-xs font-semibold text-[#444444] mb-1">
                  Edición / Kicker (ej. Blend, Limited Edition)
                </label>
                <input
                  id="lbl-edition"
                  type="text"
                  value={activeLabel.edition}
                  onChange={(e) => updateField('edition', e.target.value)}
                  placeholder="Ej. Christmas Edition, Blend"
                  className="w-full px-3 py-2 text-sm bg-[#F8F8F6] border border-[#E4E2DC] rounded-lg"
                />
              </div>

              <div className="sm:col-span-2">
                <label htmlFor="lbl-process" className="block text-xs font-semibold text-[#444444] mb-1">
                  Proceso (separa líneas con “·”)
                </label>
                <input
                  id="lbl-process"
                  type="text"
                  value={activeLabel.process}
                  onChange={(e) => updateField('process', e.target.value)}
                  className="w-full px-3 py-2 text-sm bg-[#F8F8F6] border border-[#E4E2DC] rounded-lg"
                />
              </div>

              <div className="sm:col-span-2">
                <label htmlFor="lbl-notes" className="block text-xs font-semibold text-[#444444] mb-1">
                  Notas de cata
                </label>
                <textarea
                  id="lbl-notes"
                  rows={2}
                  value={activeLabel.notes}
                  onChange={(e) => updateField('notes', e.target.value)}
                  className="w-full px-3 py-2 text-sm bg-[#F8F8F6] border border-[#E4E2DC] rounded-lg"
                />
              </div>

              <div>
                <label htmlFor="lbl-region" className="block text-xs font-semibold text-[#444444] mb-1">
                  Región
                </label>
                <input
                  id="lbl-region"
                  type="text"
                  value={activeLabel.region}
                  onChange={(e) => updateField('region', e.target.value)}
                  className="w-full px-3 py-2 text-sm bg-[#F8F8F6] border border-[#E4E2DC] rounded-lg"
                />
              </div>

              <div>
                <label htmlFor="lbl-country" className="block text-xs font-semibold text-[#444444] mb-1">
                  País
                </label>
                <input
                  id="lbl-country"
                  type="text"
                  value={activeLabel.country}
                  onChange={(e) => updateField('country', e.target.value)}
                  className="w-full px-3 py-2 text-sm bg-[#F8F8F6] border border-[#E4E2DC] rounded-lg"
                />
              </div>

              <div>
                <label htmlFor="lbl-weight" className="block text-xs font-semibold text-[#444444] mb-1">
                  Peso / Presentación
                </label>
                <input
                  id="lbl-weight"
                  type="text"
                  value={activeLabel.weight}
                  onChange={(e) => updateField('weight', e.target.value)}
                  className="w-full px-3 py-2 text-sm font-data bg-[#F8F8F6] border border-[#E4E2DC] rounded-lg"
                />
              </div>

              <div>
                <label htmlFor="lbl-lang" className="block text-xs font-semibold text-[#444444] mb-1">
                  Idioma de etiqueta
                </label>
                <select
                  id="lbl-lang"
                  value={activeLabel.language}
                  onChange={(e) => updateField('language', e.target.value as 'es' | 'en')}
                  className="w-full px-3 py-2 text-sm bg-[#F8F8F6] border border-[#E4E2DC] rounded-lg"
                >
                  <option value="es">Español (REGIÓN)</option>
                  <option value="en">English (REGION)</option>
                </select>
              </div>

              <div>
                <label htmlFor="lbl-template" className="block text-xs font-semibold text-[#444444] mb-1">
                  Arquetipo oficial (PDF)
                </label>
                <select
                  id="lbl-template"
                  value={activeLabel.templateStyle}
                  onChange={(e) => handleTemplateChange(e.target.value as LabelTemplateStyle)}
                  className="w-full px-3 py-2 text-sm bg-[#F8F8F6] border border-[#E4E2DC] rounded-lg"
                >
                  <option value="editorial">Editorial limpia (Págs. 1–8)</option>
                  <option value="blend">Blend centrada · Ancestros (Pág. 9)</option>
                  <option value="competencia">Limited Edition · Competencia (Págs. 10–14)</option>
                  <option value="hidro-honey">Franja HidroHoney (Págs. 15–16)</option>
                  <option value="decaf">Decaf con cuerdas (Pág. 17)</option>
                  <option value="christmas">Christmas Edition (Pág. 18)</option>
                </select>
              </div>

              <div>
                <label htmlFor="lbl-png-scale" className="block text-xs font-semibold text-[#444444] mb-1">
                  Resolución PNG de etiqueta
                </label>
                <select
                  id="lbl-png-scale"
                  value={pngScale}
                  onChange={(e) => setPngScale(Number(e.target.value) as 1 | 2 | 3)}
                  className="w-full px-3 py-2 text-sm font-data bg-[#F8F8F6] border border-[#E4E2DC] rounded-lg"
                >
                  <option value={1}>1x (~96 DPI pantalla)</option>
                  <option value={2}>2x (~192 DPI digital)</option>
                  <option value={3}>3x (~288 DPI imprenta)</option>
                </select>
              </div>
            </div>

            {/* MODO 2: Controles avanzados del Lienzo HTML flexible */}
            {designMode === 'canvas' && (
              <div className="p-4 rounded-xl bg-[#FAF9F6] border border-[#E4E2DC] space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#222220]">
                    <Sparkles className="w-3.5 h-3.5 text-[#FF6100]" strokeWidth={1.5} aria-hidden="true" />
                    Lienzo HTML personalizable (logo oficial bloqueado)
                  </span>

                  <div className="flex items-center gap-2">
                    <div className="inline-flex items-center rounded-md border border-[#E4E2DC] bg-white p-0.5">
                      <span className="px-1.5 text-[10px] font-medium text-[#5A5A56]">Logo:</span>
                      {(
                        [
                          { val: 'left', icon: AlignLeft, title: 'Logo a la izquierda' },
                          { val: 'center', icon: AlignCenter, title: 'Logo centrado' },
                          { val: 'right', icon: AlignRight, title: 'Logo a la derecha' },
                        ] as const
                      ).map((opt) => {
                        const Icon = opt.icon;
                        return (
                          <button
                            key={opt.val}
                            type="button"
                            onClick={() => updateField('logoAlign', opt.val)}
                            aria-label={opt.title}
                            title={opt.title}
                            className={`p-1 rounded ${
                              currentLogoAlign === opt.val
                                ? 'bg-[#0D3A52] text-white'
                                : 'text-[#444444]'
                            }`}
                          >
                            <Icon className="w-3 h-3" strokeWidth={1.5} />
                          </button>
                        );
                      })}
                    </div>

                    <div className="inline-flex items-center rounded-md border border-[#E4E2DC] bg-white p-0.5">
                      <span className="px-1.5 text-[10px] font-medium text-[#5A5A56]">Texto:</span>
                      <button
                        type="button"
                        onClick={() => updateField('align', 'left')}
                        aria-label="Alinear texto a la izquierda"
                        className={`p-1 rounded ${
                          (activeLabel.align ?? effDefaults.align ?? 'left') === 'left'
                            ? 'bg-[#0D3A52] text-white'
                            : 'text-[#444444]'
                        }`}
                      >
                        <AlignLeft className="w-3 h-3" strokeWidth={1.5} />
                      </button>
                      <button
                        type="button"
                        onClick={() => updateField('align', 'center')}
                        aria-label="Centrar texto"
                        className={`p-1 rounded ${
                          (activeLabel.align ?? effDefaults.align) === 'center'
                            ? 'bg-[#0D3A52] text-white'
                            : 'text-[#444444]'
                        }`}
                      >
                        <AlignCenter className="w-3 h-3" strokeWidth={1.5} />
                      </button>
                    </div>
                  </div>
                </div>

                {/* Variantes estructurales y franja */}
                <div className="grid sm:grid-cols-2 gap-3 text-xs">
                  <div>
                    <label htmlFor="lbl-special-variant" className="block text-[11px] font-medium text-[#444444] mb-1">
                      Composición central
                    </label>
                    <select
                      id="lbl-special-variant"
                      value={currentSpecialVariant}
                      onChange={(e) => updateField('specialVariant', e.target.value as LabelSpecialVariant)}
                      className="w-full px-2.5 py-1.5 text-xs bg-white border border-[#E4E2DC] rounded-lg"
                    >
                      <option value="none">Estándar (Editorial / Blend)</option>
                      <option value="competencia-header">Café de Competencia</option>
                      <option value="hidro-honey-script">HidroHoney tipográfico</option>
                      <option value="decaf-ropes">Decaf con cuerdas</option>
                      <option value="christmas-script">Christmas + tarjeta blanca</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="lbl-strip-variant" className="block text-[11px] font-medium text-[#444444] mb-1">
                      Franja lateral derecha
                    </label>
                    <select
                      id="lbl-strip-variant"
                      value={currentStripVariant}
                      onChange={(e) => {
                        const v = e.target.value as LabelStripVariant;
                        setActiveLabel((prev) => ({
                          ...prev,
                          stripVariant: v,
                          showRightStrip: v !== 'none',
                        }));
                      }}
                      className="w-full px-2.5 py-1.5 text-xs bg-white border border-[#E4E2DC] rounded-lg"
                    >
                      <option value="none">Sin franja</option>
                      <option value="hidro-pastel">Iridescente HidroHoney</option>
                      <option value="christmas-bokeh">Navidad Bokeh</option>
                      <option value="solid">Franja color sólido</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="lbl-kicker-text" className="block text-[11px] font-medium text-[#444444] mb-1">
                      Subtítulo / Kicker (ej. Blend, Hidro, Limited Edition)
                    </label>
                    <input
                      id="lbl-kicker-text"
                      type="text"
                      value={activeLabel.kickerText ?? effDefaults.kickerText ?? ''}
                      onChange={(e) => updateField('kickerText', e.target.value)}
                      placeholder="Ej. Blend"
                      className="w-full px-2.5 py-1.5 text-xs bg-white border border-[#E4E2DC] rounded-lg"
                    />
                  </div>

                  <div>
                    <label htmlFor="lbl-accent-text" className="block text-[11px] font-medium text-[#444444] mb-1">
                      Texto destacado (ej. Honey, Decaf, Christmas Edition)
                    </label>
                    <input
                      id="lbl-accent-text"
                      type="text"
                      value={activeLabel.accentText ?? effDefaults.accentText ?? ''}
                      onChange={(e) => updateField('accentText', e.target.value)}
                      placeholder="Ej. Honey"
                      className="w-full px-2.5 py-1.5 text-xs bg-white border border-[#E4E2DC] rounded-lg"
                    />
                  </div>
                </div>

                {/* Deslizadores de tipografía y posición */}
                <div className="grid sm:grid-cols-3 gap-3 text-[11px]">
                  <label className="space-y-1">
                    <span className="flex justify-between font-medium text-[#444444]">
                      <span>Escala logo</span>
                      <span className="font-data">{(activeLabel.logoScale ?? 1).toFixed(2)}×</span>
                    </span>
                    <input
                      type="range"
                      min={0.7}
                      max={1.25}
                      step={0.05}
                      value={activeLabel.logoScale ?? effDefaults.logoScale ?? 1}
                      onChange={(e) => updateField('logoScale', Number(e.target.value))}
                      className="w-full accent-[#FF6100]"
                    />
                  </label>

                  <label className="space-y-1">
                    <span className="flex justify-between font-medium text-[#444444]">
                      <span>Escala titular</span>
                      <span className="font-data">{(activeLabel.titleScale ?? 1).toFixed(2)}×</span>
                    </span>
                    <input
                      type="range"
                      min={0.75}
                      max={1.25}
                      step={0.05}
                      value={activeLabel.titleScale ?? effDefaults.titleScale ?? 1}
                      onChange={(e) => updateField('titleScale', Number(e.target.value))}
                      className="w-full accent-[#FF6100]"
                    />
                  </label>

                  <label className="space-y-1">
                    <span className="flex justify-between font-medium text-[#444444]">
                      <span>Tracking titular</span>
                      <span className="font-data">
                        {(activeLabel.titleTracking ?? effDefaults.titleTracking ?? 0.26).toFixed(2)}em
                      </span>
                    </span>
                    <input
                      type="range"
                      min={0}
                      max={0.42}
                      step={0.02}
                      value={activeLabel.titleTracking ?? effDefaults.titleTracking ?? 0.26}
                      onChange={(e) => updateField('titleTracking', Number(e.target.value))}
                      className="w-full accent-[#FF6100]"
                    />
                  </label>

                  <label className="space-y-1">
                    <span className="flex justify-between font-medium text-[#444444]">
                      <span>Escala cuerpo</span>
                      <span className="font-data">{(activeLabel.bodyScale ?? 1).toFixed(2)}×</span>
                    </span>
                    <input
                      type="range"
                      min={0.8}
                      max={1.25}
                      step={0.05}
                      value={activeLabel.bodyScale ?? 1}
                      onChange={(e) => updateField('bodyScale', Number(e.target.value))}
                      className="w-full accent-[#FF6100]"
                    />
                  </label>

                  <label className="space-y-1">
                    <span className="flex justify-between font-medium text-[#444444]">
                      <span>Desplazar X (mm)</span>
                      <span className="font-data">{activeLabel.contentOffsetX ?? 0} mm</span>
                    </span>
                    <input
                      type="range"
                      min={-5}
                      max={5}
                      step={0.5}
                      value={activeLabel.contentOffsetX ?? 0}
                      onChange={(e) => updateField('contentOffsetX', Number(e.target.value))}
                      className="w-full accent-[#0D3A52]"
                    />
                  </label>

                  <label className="space-y-1">
                    <span className="flex justify-between font-medium text-[#444444]">
                      <span>Desplazar Y (mm)</span>
                      <span className="font-data">{activeLabel.contentOffsetY ?? 0} mm</span>
                    </span>
                    <input
                      type="range"
                      min={-4}
                      max={8}
                      step={0.5}
                      value={activeLabel.contentOffsetY ?? 0}
                      onChange={(e) => updateField('contentOffsetY', Number(e.target.value))}
                      className="w-full accent-[#0D3A52]"
                    />
                  </label>
                </div>

                {/* Peso titular, color, insignia y secciones visibles */}
                <div className="grid sm:grid-cols-2 gap-3 pt-1">
                  <div>
                    <span className="block text-[11px] font-medium text-[#444444] mb-1.5">
                      Color de acento / texto destacado
                    </span>
                    <div className="flex items-center gap-2">
                      {ACCENT_SWATCHES.map((sw) => {
                        const currentAccent = activeLabel.accentColor ?? effDefaults.accentColor ?? '#0D3A52';
                        const selected = currentAccent.toLowerCase() === sw.hex.toLowerCase();
                        return (
                          <button
                            key={sw.hex}
                            type="button"
                            title={sw.label}
                            aria-label={sw.label}
                            onClick={() => updateField('accentColor', sw.hex)}
                            style={{ backgroundColor: sw.hex }}
                            className={`w-6 h-6 rounded-full border-2 transition-transform ${
                              selected ? 'border-[#222220] scale-110' : 'border-white shadow-sm'
                            }`}
                          />
                        );
                      })}
                      <label className="ml-2 flex items-center gap-1.5 text-[11px] text-[#444444] cursor-pointer">
                        <input
                          type="checkbox"
                          checked={Boolean(activeLabel.showStars ?? effDefaults.showStars)}
                          onChange={(e) => updateField('showStars', e.target.checked)}
                          className="rounded border-[#444444]/30"
                        />
                        <span>Estrellas</span>
                      </label>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="lbl-title-weight" className="block text-[11px] font-medium text-[#444444] mb-1">
                      Peso del titular
                    </label>
                    <select
                      id="lbl-title-weight"
                      value={activeLabel.titleWeight ?? effDefaults.titleWeight ?? 'light'}
                      onChange={(e) =>
                        updateField(
                          'titleWeight',
                          e.target.value as LabelConfig['titleWeight']
                        )
                      }
                      className="w-full px-2.5 py-1.5 text-xs bg-white border border-[#E4E2DC] rounded-lg"
                    >
                      <option value="light">Advent Pro Light (SAMSARA / DHARMA)</option>
                      <option value="regular">Advent Pro Regular</option>
                      <option value="bold">Advent Pro Bold (Ancestros / Competencia)</option>
                      <option value="black">Poppins ExtraBold (HidroHoney / Navidad / Decaf)</option>
                    </select>
                  </div>

                  <div className="sm:col-span-2">
                    <label htmlFor="lbl-custom-badge" className="block text-[11px] font-medium text-[#444444] mb-1">
                      Cinta / insignia superior (opcional)
                    </label>
                    <input
                      id="lbl-custom-badge"
                      type="text"
                      value={activeLabel.customBadgeText ?? ''}
                      onChange={(e) => updateField('customBadgeText', e.target.value)}
                      placeholder="Ej. Microlote Bogotá"
                      className="w-full px-2.5 py-1.5 text-xs bg-white border border-[#E4E2DC] rounded-lg"
                    />
                  </div>
                </div>

                {/* Toggles de bloques visibles en HTML */}
                <div className="pt-2 border-t border-[#E4E2DC]">
                  <span className="block text-[11px] font-medium text-[#444444] mb-2">
                    Bloques visibles en la etiqueta HTML
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {VISIBLE_SECTION_ITEMS.map((item) => {
                      const checked = activeLabel.visibleSections?.[item.key] ?? true;
                      return (
                        <label
                          key={item.key}
                          className={`inline-flex items-center gap-1.5 px-2.5 py-1 text-[11px] font-medium rounded-md border cursor-pointer ${
                            checked
                              ? 'bg-white border-[#0D3A52]/40 text-[#222220]'
                              : 'bg-[#F3F2EE] border-[#E4E2DC] text-[#7A7A75]'
                          }`}
                        >
                          <input
                            type="checkbox"
                            checked={checked}
                            onChange={() => toggleVisibleSection(item.key)}
                            className="rounded border-[#444444]/30"
                          />
                          <span>{item.label}</span>
                        </label>
                      );
                    })}
                  </div>
                </div>
              </div>
            )}

            {/* Dimensiones configurables en mm */}
            <div className="pt-2 border-t border-[#E4E2DC] space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-semibold text-[#444444]">
                  Dimensiones de impresión (mm)
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {DIMENSION_PRESETS.map((preset) => (
                    <button
                      key={preset.label}
                      type="button"
                      onClick={() =>
                        setActiveLabel((prev) => ({
                          ...prev,
                          widthMm: preset.widthMm,
                          heightMm: preset.heightMm,
                        }))
                      }
                      className="px-2.5 py-1 text-[11px] font-medium bg-[#F3F2EE] hover:bg-[#E7E5DE] rounded"
                    >
                      {preset.label}
                    </button>
                  ))}
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label htmlFor="lbl-w" className="block text-[11px] text-[#5A5A56] mb-1">
                    Ancho (mm)
                  </label>
                  <input
                    id="lbl-w"
                    type="number"
                    min={40}
                    max={140}
                    value={activeLabel.widthMm}
                    onChange={(e) =>
                      updateField('widthMm', Math.max(40, Math.min(140, Number(e.target.value) || 60)))
                    }
                    className="w-full px-3 py-2 text-sm font-data bg-[#F8F8F6] border border-[#E4E2DC] rounded-lg"
                  />
                </div>
                <div>
                  <label htmlFor="lbl-h" className="block text-[11px] text-[#5A5A56] mb-1">
                    Alto (mm)
                  </label>
                  <input
                    id="lbl-h"
                    type="number"
                    min={60}
                    max={180}
                    value={activeLabel.heightMm}
                    onChange={(e) =>
                      updateField('heightMm', Math.max(60, Math.min(180, Number(e.target.value) || 95)))
                    }
                    className="w-full px-3 py-2 text-sm font-data bg-[#F8F8F6] border border-[#E4E2DC] rounded-lg"
                  />
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Acciones de sincronización y exportación PNG / SVG / Mockup / PDF */}
        <div className="pt-3 border-t border-[#E4E2DC] space-y-2.5">
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={handleSyncAndSave}
              disabled={isSaving}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-[#222220] bg-[#ECEAE2] hover:bg-[#E0DDD3] rounded-lg transition-colors"
            >
              <RefreshCw className="w-3.5 h-3.5" strokeWidth={1.5} aria-hidden="true" />
              {isSaving ? 'Guardando...' : 'Guardar etiqueta'}
            </button>

            <button
              type="button"
              disabled={isExportingPng}
              onClick={handleDownloadLabelPng}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-white bg-[#FF6100] hover:brightness-90 disabled:opacity-60 rounded-lg transition-all"
            >
              <FileImage className="w-3.5 h-3.5" strokeWidth={1.5} aria-hidden="true" />
              {isExportingPng ? 'Generando PNG...' : 'Descargar Etiqueta PNG'}
            </button>

            <button
              type="button"
              disabled={isExportingMockup}
              onClick={handleDownloadOfficialMockupPng}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-white bg-[#0D3A52] hover:bg-[#082B3D] disabled:opacity-60 rounded-lg transition-colors"
            >
              <Download className="w-3.5 h-3.5" strokeWidth={1.5} aria-hidden="true" />
              {isExportingMockup ? 'Componiendo mockup...' : 'Descargar Mockup PNG'}
            </button>

            {!isCustomImage && (
              <button
                type="button"
                onClick={handleDownloadSvg}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-[#222220] bg-white border border-[#E4E2DC] hover:bg-[#F3F2EE] rounded-lg transition-colors"
              >
                <Download className="w-3.5 h-3.5" strokeWidth={1.5} aria-hidden="true" />
                SVG
              </button>
            )}

            <button
              type="button"
              onClick={handlePrintPdf}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-[#222220] bg-white border border-[#E4E2DC] hover:bg-[#F3F2EE] rounded-lg transition-colors"
            >
              <Printer className="w-3.5 h-3.5" strokeWidth={1.5} aria-hidden="true" />
              Imprimir / PDF
            </button>
          </div>

          {exportStatus && (
            <p className="text-xs font-medium text-[#0D3A52] bg-[#F3F6F4] border border-[#0D3A52]/20 rounded-lg px-3 py-2">
              {exportStatus}
            </p>
          )}
        </div>
      </section>

      {/* Panel derecho: Lienzo HTML interactivo / Mockup Oficial */}
      <section className="lg:col-span-6 space-y-4">
        <div
          className={`rounded-xl border p-4 text-xs flex items-start gap-2.5 no-print ${
            validation.isValid
              ? 'bg-white border-[#0D3A52]/25 text-[#0D3A52]'
              : 'bg-[#FFF5F5] border-[#DC2626]/35 text-[#991B1B]'
          }`}
          role="status"
          aria-live="polite"
        >
          {validation.isValid ? (
            <>
              <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" strokeWidth={1.5} aria-hidden="true" />
              <div>
                <p className="font-semibold">
                  {isCustomImage
                    ? 'Modo Imagen subida activo (se exporta el arte adaptado a imprenta y mockup)'
                    : `Composición válida (${activeLabel.widthMm} × ${activeLabel.heightMm} mm · ${validation.estimatedLinesUsed}/${validation.maxSafeLines} líneas)`}
                </p>
                <p className="text-[#5A5A56] mt-0.5">
                  Edita los textos en la vista previa o descarga la etiqueta para impresión.
                </p>
              </div>
            </>
          ) : (
            <>
              <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" strokeWidth={1.5} aria-hidden="true" />
              <div className="space-y-1">
                <p className="font-semibold">Alertas de seguridad o desbordamiento:</p>
                <ul className="list-disc pl-4 space-y-0.5">
                  {validation.issues.map((issue, idx) => (
                    <li key={`${issue.field}-${idx}`}>{issue.message}</li>
                  ))}
                </ul>
              </div>
            </>
          )}
        </div>

        {/* Selector de vista previa derecha */}
        <div className="bg-white rounded-xl border border-[#E4E2DC] p-3 flex flex-wrap items-center justify-between gap-3 no-print">
          <div className="inline-flex p-1 bg-[#F6F5F0] rounded-lg border border-[#E4E2DC]">
            <button
              type="button"
              onClick={() => setPreviewTab('label')}
              className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors ${
                previewTab === 'label'
                  ? 'bg-[#0D3A52] text-white'
                  : 'text-[#444444] hover:text-[#222220]'
              }`}
            >
              Etiqueta para imprimir
            </button>
            <button
              type="button"
              onClick={() => setPreviewTab('mockup')}
              className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors ${
                previewTab === 'mockup'
                  ? 'bg-[#FF6100] text-white'
                  : 'text-[#444444] hover:text-[#222220]'
              }`}
            >
              Mockup oficial en empaque
            </button>
          </div>

          {previewTab === 'label' ? (
            <div className="flex items-center gap-3 text-[11px] text-[#5A5A56]">
              {!isCustomImage && (
                <span className="inline-flex items-center gap-1 font-medium text-[#0D3A52]">
                  <MousePointerClick className="w-3.5 h-3.5" strokeWidth={1.5} aria-hidden="true" />
                  Clic directo en cualquier texto para editar
                  {activeSlot ? ` (${activeSlot})` : ''}
                </span>
              )}
              <label className="inline-flex items-center gap-1.5 cursor-pointer">
                <input
                  type="checkbox"
                  checked={showSafeGuide}
                  onChange={(e) => setShowSafeGuide(e.target.checked)}
                  className="rounded border-[#444444]/30"
                />
                <span>Guía ojal</span>
              </label>
            </div>
          ) : (
            <div className="flex flex-wrap items-center gap-1.5">
              {(
                [
                  { key: 'azul-petroleo', label: 'Azul' },
                  { key: 'transparente', label: 'Transparente' },
                  { key: 'navidad-rojo', label: 'Rojo Navidad' },
                ] as const
              ).map((item) => {
                const disabledRed = item.key === 'navidad-rojo' && !allowsRedBag;
                const disabledTransparent =
                  item.key === 'transparente' && !allowsTransparentBag;
                const isLocked = disabledRed || disabledTransparent;
                const active = effectiveBagFinish === item.key;
                const lockTitle = disabledRed
                  ? 'El empaque rojo es exclusivo de PAPAYO Christmas Edition'
                  : disabledTransparent
                    ? 'El empaque transparente es exclusivo del Blend Ancestros'
                    : item.label;
                return (
                  <button
                    key={item.key}
                    type="button"
                    disabled={isLocked}
                    title={lockTitle}
                    onClick={() => setPreviewBag(item.key)}
                    className={`inline-flex items-center gap-1 px-2.5 py-1 text-[11px] font-semibold rounded border transition-colors ${
                      active
                        ? 'bg-[#0D3A52] text-white border-[#0D3A52]'
                        : isLocked
                          ? 'bg-[#F8F8F6] text-[#9A9A95] border-[#E4E2DC] cursor-not-allowed'
                          : 'bg-white text-[#444444] border-[#E4E2DC] hover:border-[#444444]/40'
                    }`}
                  >
                    {isLocked && <Lock className="w-3 h-3" strokeWidth={1.5} aria-hidden="true" />}
                    {item.label}
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* Lienzo de previsualización */}
        <div className="bg-[#ECEAE2] rounded-xl border border-[#E4E2DC] p-6 sm:p-10 flex flex-col items-center justify-center min-h-[500px] print-only-label">
          {previewTab === 'label' ? (
            <>
              <div
                data-testid="label-svg-preview"
                style={{
                  aspectRatio: `${activeLabel.widthMm} / ${activeLabel.heightMm}`,
                }}
                className="relative bg-white shadow-[0_12px_32px_rgba(0,0,0,0.12)] ring-1 ring-black/10 w-full max-w-[330px] overflow-hidden"
              >
                {isCustomImage && !activeLabel.customArtworkDataUrl ? (
                  <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center text-xs text-[#5A5A56] gap-2">
                    <ImagePlus className="w-6 h-6 text-[#FF6100]" strokeWidth={1.5} />
                    <p className="font-semibold text-[#222220]">Sube tu arte en el panel izquierdo</p>
                    <p>Mientras tanto, se mantiene la vista previa editorial estándar.</p>
                  </div>
                ) : (
                  <LabelHtmlArtboard
                    config={activeLabel}
                    editable={!isCustomImage}
                    onFieldChange={(field, val) => updateField(field, val)}
                    onSelectSlot={(slot) => setActiveSlot(slot)}
                    activeSlot={activeSlot}
                    showSafeGuide={showSafeGuide}
                    className="w-full h-full"
                  />
                )}
              </div>

              <p className="mt-4 text-xs font-data text-[#5A5A56] no-print">
                {isCustomImage
                  ? 'Arte personalizado'
                  : `HTML estandarizado (${designMode === 'canvas' ? 'Lienzo flexible' : 'Plantilla PDF'})`}{' '}
                · {activeLabel.widthMm} × {activeLabel.heightMm} mm · {activeLabel.language.toUpperCase()}
              </p>
            </>
          ) : (
            <div className="w-full flex flex-col items-center">
              <StudioBagMockup
                labelConfig={activeLabel}
                finish={effectiveBagFinish}
                size="lg"
                priority
              />
              <p className="mt-4 text-xs text-[#5A5A56] text-center">
                Mapeo proyectivo en vivo sobre empaque oficial 1426 × 1103 · El ojal metálico y cordón se preservan encima de la tarjeta.
              </p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
