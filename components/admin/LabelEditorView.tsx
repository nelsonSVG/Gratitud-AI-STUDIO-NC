'use client';

import React, { useMemo, useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  Download,
  FileImage,
  Printer,
  Save,
} from 'lucide-react';
import { useDemoStore } from '@/lib/demo-store';
import { buildLabelSvg, validateLabelOverflow } from '@/lib/label-svg';
import { LabelTemplateStyle } from '@/lib/types';

const DIMENSION_PRESETS = [
  { label: 'Estándar 60 × 95 mm', widthMm: 60, heightMm: 95 },
  { label: 'Compacta 55 × 90 mm', widthMm: 55, heightMm: 90 },
  { label: 'Editorial 70 × 110 mm', widthMm: 70, heightMm: 110 },
];

export function LabelEditorView() {
  const {
    adminCoffees,
    activeLabel,
    setActiveLabel,
    loadCoffeeIntoLabelEditor,
    saveLabelDraft,
  } = useDemoStore();

  const [pngScale, setPngScale] = useState<1 | 2 | 3>(2);
  const [exportStatus, setExportStatus] = useState<string | null>(null);
  const [isExportingPng, setIsExportingPng] = useState(false);

  const validation = useMemo(() => validateLabelOverflow(activeLabel), [activeLabel]);
  const svgMarkup = useMemo(() => buildLabelSvg(activeLabel), [activeLabel]);

  const updateField = <K extends keyof typeof activeLabel>(
    key: K,
    value: (typeof activeLabel)[K]
  ) => {
    setExportStatus(null);
    setActiveLabel((prev) => ({ ...prev, [key]: value }));
  };

  const handleSaveDraft = () => {
    saveLabelDraft(activeLabel);
    setExportStatus(
      'Borrador de etiqueta guardado en sesión local (no modifica stock ni publica productos).'
    );
  };

  const handleDownloadSvg = () => {
    const blob = new Blob([svgMarkup], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    const safeName = (activeLabel.commercialReference || 'etiqueta')
      .toLowerCase()
      .replace(/[^a-z0-9-_]+/g, '-');
    a.href = url;
    a.download = `gratitud-${safeName}-${activeLabel.widthMm}x${activeLabel.heightMm}mm.svg`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    setExportStatus('Archivo SVG vectorial descargado sin controles ni footer.');
  };

  const handleDownloadPng = async () => {
    setIsExportingPng(true);
    setExportStatus(null);
    try {
      if (typeof document !== 'undefined' && 'fonts' in document) {
        await document.fonts.ready;
      }

      const pxPerMm = 3.7795275591 * pngScale;
      const widthPx = Math.round(activeLabel.widthMm * pxPerMm);
      const heightPx = Math.round(activeLabel.heightMm * pxPerMm);

      const svgBlob = new Blob([svgMarkup], { type: 'image/svg+xml;charset=utf-8' });
      const svgUrl = URL.createObjectURL(svgBlob);

      const img = new window.Image();
      img.decoding = 'async';

      await new Promise<void>((resolve, reject) => {
        img.onload = () => resolve();
        img.onerror = () => reject(new Error('No fue posible rasterizar el SVG a PNG'));
        img.src = svgUrl;
      });

      const canvas = document.createElement('canvas');
      canvas.width = widthPx;
      canvas.height = heightPx;
      const ctx = canvas.getContext('2d');
      if (!ctx) throw new Error('Canvas no disponible');

      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(0, 0, widthPx, heightPx);
      ctx.drawImage(img, 0, 0, widthPx, heightPx);
      URL.revokeObjectURL(svgUrl);

      const pngBlob = await new Promise<Blob | null>((resolve) =>
        canvas.toBlob((blob) => resolve(blob), 'image/png')
      );
      if (!pngBlob) throw new Error('Error generando PNG');

      const pngUrl = URL.createObjectURL(pngBlob);
      const a = document.createElement('a');
      const safeName = (activeLabel.commercialReference || 'etiqueta')
        .toLowerCase()
        .replace(/[^a-z0-9-_]+/g, '-');
      a.href = pngUrl;
      a.download = `gratitud-${safeName}-${widthPx}x${heightPx}px.png`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(pngUrl);

      setExportStatus(`PNG exportado a ${widthPx} × ${heightPx} px (escala ${pngScale}x).`);
    } catch {
      setExportStatus('No se pudo generar el PNG en este navegador. Puedes usar Descargar SVG.');
    } finally {
      setIsExportingPng(false);
    }
  };

  const handlePrintPdf = () => {
    window.print();
  };

  return (
    <div className="grid lg:grid-cols-12 gap-6 items-start">
      {/* Panel izquierdo: Formulario accesible */}
      <section className="lg:col-span-6 bg-white rounded-xl border border-[#E4E2DC] p-6 space-y-5 no-print">
        <div className="flex flex-col gap-3 pb-4 border-b border-[#E4E2DC]">
          <div>
            <h2 className="font-gratitud-display text-lg font-bold text-[#222220]">
              Datos de etiqueta
            </h2>
            <p className="text-xs text-[#5A5A56] mt-0.5">
              Plantilla vectorial coherente con el logo original (sin CREATOR ni FARM)
            </p>
          </div>
          <select
            aria-label="Cargar referencia existente en el editor"
            value={activeLabel.linkedCoffeeId ?? ''}
            onChange={(e) => {
              if (e.target.value) loadCoffeeIntoLabelEditor(e.target.value);
            }}
            className="w-full px-3 py-2 text-xs bg-[#F8F8F6] border border-[#E4E2DC] rounded-lg"
          >
            {adminCoffees.map((c) => (
              <option key={c.id} value={c.id}>
                {c.commercialName} ({c.variety})
              </option>
            ))}
          </select>
        </div>

        <div className="grid sm:grid-cols-2 gap-4">
          <div className="sm:col-span-2">
            <label htmlFor="lbl-ref" className="block text-xs font-semibold text-[#444444] mb-1">
              Referencia comercial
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
              Variedad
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
              Edición (opcional)
            </label>
            <input
              id="lbl-edition"
              type="text"
              value={activeLabel.edition}
              onChange={(e) => updateField('edition', e.target.value)}
              placeholder="Ej. Christmas Edition, Limited Edition"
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
              Estilo de plantilla
            </label>
            <select
              id="lbl-template"
              value={activeLabel.templateStyle}
              onChange={(e) => updateField('templateStyle', e.target.value as LabelTemplateStyle)}
              className="w-full px-3 py-2 text-sm bg-[#F8F8F6] border border-[#E4E2DC] rounded-lg"
            >
              <option value="editorial">Editorial limpia</option>
              <option value="hidro-honey">Franja HidroHoney</option>
              <option value="competencia">Limited Edition · Competencia</option>
              <option value="christmas">Edición Navidad</option>
              <option value="decaf">Decaf</option>
            </select>
          </div>

          <div>
            <label htmlFor="lbl-png-scale" className="block text-xs font-semibold text-[#444444] mb-1">
              Resolución PNG
            </label>
            <select
              id="lbl-png-scale"
              value={pngScale}
              onChange={(e) => setPngScale(Number(e.target.value) as 1 | 2 | 3)}
              className="w-full px-3 py-2 text-sm font-data bg-[#F8F8F6] border border-[#E4E2DC] rounded-lg"
            >
              <option value={1}>1x (pantalla ~96 DPI)</option>
              <option value={2}>2x (alta nitidez ~192 DPI)</option>
              <option value={3}>3x (impresión ~288 DPI)</option>
            </select>
          </div>

          {/* Dimensiones configurables en mm */}
          <div className="sm:col-span-2 pt-2 border-t border-[#E4E2DC] space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-semibold text-[#444444]">
                Dimensiones configurables (mm)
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
            <p className="text-[11px] text-[#5A5A56]">
              Las medidas del PDF original no se asumen como medidas físicas de imprenta; ajusta ancho
              y alto según tu troquel real.
            </p>
          </div>
        </div>

        {/* Acciones de borrador y exportación */}
        <div className="pt-3 border-t border-[#E4E2DC] flex flex-wrap gap-2.5">
          <button
            type="button"
            onClick={handleSaveDraft}
            className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-[#222220] bg-[#ECEAE2] hover:bg-[#E0DDD3] rounded-lg transition-colors"
          >
            <Save className="w-3.5 h-3.5" strokeWidth={1.5} aria-hidden="true" />
            Guardar borrador
          </button>
          <button
            type="button"
            onClick={handleDownloadSvg}
            className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-[#34483C] hover:bg-[#27372D] rounded-lg transition-colors"
          >
            <Download className="w-3.5 h-3.5" strokeWidth={1.5} aria-hidden="true" />
            Descargar SVG
          </button>
          <button
            type="button"
            disabled={isExportingPng}
            onClick={handleDownloadPng}
            className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-[#C24600] hover:bg-[#A63B00] disabled:opacity-60 rounded-lg transition-colors"
          >
            <FileImage className="w-3.5 h-3.5" strokeWidth={1.5} aria-hidden="true" />
            {isExportingPng ? 'Generando PNG...' : 'Descargar PNG'}
          </button>
          <button
            type="button"
            onClick={handlePrintPdf}
            className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-[#222220] bg-white border border-[#E4E2DC] hover:bg-[#F3F2EE] rounded-lg transition-colors"
          >
            <Printer className="w-3.5 h-3.5" strokeWidth={1.5} aria-hidden="true" />
            Imprimir / PDF
          </button>
        </div>

        {exportStatus && (
          <p className="text-xs font-medium text-[#34483C] bg-[#F3F6F4] border border-[#34483C]/20 rounded-lg px-3 py-2">
            {exportStatus}
          </p>
        )}
      </section>

      {/* Panel derecho: Previsualización SVG real + detector de desbordamiento */}
      <section className="lg:col-span-6 space-y-4">
        <div
          className={`rounded-xl border p-4 text-xs flex items-start gap-2.5 no-print ${
            validation.isValid
              ? 'bg-white border-[#34483C]/25 text-[#34483C]'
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
                  Composición SVG válida ({activeLabel.widthMm} × {activeLabel.heightMm} mm ·{' '}
                  {validation.estimatedLinesUsed}/{validation.maxSafeLines} líneas estimadas)
                </p>
                <p className="text-[#5A5A56] mt-0.5">
                  El archivo exportado contiene únicamente el SVG de la etiqueta, sin footer ni controles.
                </p>
              </div>
            </>
          ) : (
            <>
              <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" strokeWidth={1.5} aria-hidden="true" />
              <div className="space-y-1">
                <p className="font-semibold">Se detectaron alertas de desbordamiento o contenido:</p>
                <ul className="list-disc pl-4 space-y-0.5">
                  {validation.issues.map((issue, idx) => (
                    <li key={`${issue.field}-${idx}`}>{issue.message}</li>
                  ))}
                </ul>
              </div>
            </>
          )}
        </div>

        {/* Lienzo de previsualización SVG real */}
        <div className="bg-[#ECEAE2] rounded-xl border border-[#E4E2DC] p-6 sm:p-10 flex flex-col items-center justify-center min-h-[520px] print-only-label">
          <div
            data-testid="label-svg-preview"
            className="bg-white shadow-[0_12px_32px_rgba(0,0,0,0.12)] ring-1 ring-black/10 max-w-full [&>svg]:max-w-full [&>svg]:h-auto [&>svg]:max-h-[520px]"
            dangerouslySetInnerHTML={{ __html: svgMarkup }}
          />
          <p className="mt-4 text-xs font-data text-[#5A5A56] no-print">
            SVG vectorial · {activeLabel.widthMm} mm × {activeLabel.heightMm} mm · Idioma:{' '}
            {activeLabel.language.toUpperCase()}
          </p>
        </div>
      </section>
    </div>
  );
}
