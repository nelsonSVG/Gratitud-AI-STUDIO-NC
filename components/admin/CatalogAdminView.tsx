'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import {
  AlertTriangle,
  Eye,
  EyeOff,
  Image as ImageIcon,
  Plus,
  Search,
  Tag,
} from 'lucide-react';
import { useDemoStore } from '@/lib/demo-store';
import { ROUTES } from '@/lib/links';
import { formatStockDisplay, getInventoryStatusLabel } from '@/lib/catalog-logic';
import { isChristmasEdition, isTransparentBlendEdition, resolveAllowedBagFinish } from '@/lib/mockup-warp';
import { ALMAS_SERVICES, MAGIA_I_TRAINING, MEDITATION_KIT, SHARED_EVENTS } from '@/lib/data/shared';
import { BagFinish, LabelTemplateStyle } from '@/lib/types';

export function CatalogAdminView() {
  const router = useRouter();
  const {
    adminCoffees,
    labelDrafts,
    loadCoffeeIntoLabelEditor,
    createNewCoffeeWithLabel,
  } = useDemoStore();

  const [activeTab, setActiveTab] = useState<'gratitud' | 'almas'>('gratitud');
  const [search, setSearch] = useState('');
  const [showInternalPdfCols, setShowInternalPdfCols] = useState(false);
  const [showCreateForm, setShowCreateForm] = useState(false);

  // Nuevo producto + generación automática de etiqueta y mockup
  const [newName, setNewName] = useState('');
  const [newVariety, setNewVariety] = useState('');
  const [newProcess, setNewProcess] = useState('');
  const [newEdition, setNewEdition] = useState('');
  const [newWeight, setNewWeight] = useState('250g');
  const [newNotes, setNewNotes] = useState('');
  const [newRegion, setNewRegion] = useState('Bruselas, Huila');
  const [newCountry, setNewCountry] = useState('Colombia');
  const [newTemplate, setNewTemplate] = useState<LabelTemplateStyle>('editorial');
  const [newBag, setNewBag] = useState<BagFinish>('azul-petroleo');
  const [createdBanner, setCreatedBanner] = useState<string | null>(null);

  const allowRedBagForNewProduct = isChristmasEdition({
    templateStyle: newTemplate,
    edition: newEdition,
    commercialName: newName,
  });

  const allowTransparentBagForNewProduct = isTransparentBlendEdition({
    templateStyle: newTemplate,
    edition: newEdition,
    commercialName: newName,
  });

  const filteredCoffees = adminCoffees.filter((c) => {
    const q = search.trim().toLowerCase();
    if (!q) return true;
    return [c.commercialName, c.variety, c.process, c.edition ?? '', c.tastingNotes]
      .join(' ')
      .toLowerCase()
      .includes(q);
  });

  const handleCreateProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName.trim() || !newVariety.trim()) return;
    const effectiveBag = resolveAllowedBagFinish(newBag, {
      templateStyle: newTemplate,
      edition: newEdition,
      commercialName: newName,
    }).finish;

    const created = createNewCoffeeWithLabel({
      commercialName: newName.trim(),
      variety: newVariety.trim(),
      process: newProcess.trim() || 'Por definir',
      edition: newEdition.trim() || undefined,
      presentation: newWeight.trim() || '250g',
      tastingNotes: newNotes.trim() || 'Notas por registrar',
      region: newRegion.trim() || undefined,
      country: newCountry.trim() || undefined,
      templateStyle: newTemplate,
      recommendedBag: effectiveBag,
    });
    setCreatedBanner(
      `Producto "${created.commercialName}" creado en el catálogo con su etiqueta imprimible y mockup oficial listos.`
    );
    setNewName('');
    setNewVariety('');
    setNewProcess('');
    setNewEdition('');
    setNewNotes('');
    setNewTemplate('editorial');
    setNewBag('azul-petroleo');
    setShowCreateForm(false);
  };

  const handleOpenLabel = (coffeeId: string) => {
    loadCoffeeIntoLabelEditor(coffeeId);
    router.push(ROUTES.admin.etiquetas);
  };

  const handleOpenMockup = (coffeeId: string) => {
    loadCoffeeIntoLabelEditor(coffeeId);
    router.push(`${ROUTES.admin.mockups}?coffee=${encodeURIComponent(coffeeId)}`);
  };

  return (
    <div className="space-y-6">
      {/* Selector unificado entre ambas marcas */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="inline-flex p-1 bg-white rounded-lg border border-[#E4E2DC]">
          <button
            type="button"
            onClick={() => setActiveTab('gratitud')}
            className={`px-4 py-2 text-xs font-semibold rounded-md transition-colors ${
              activeTab === 'gratitud'
                ? 'bg-[#34483C] text-white'
                : 'text-[#444444] hover:text-[#222220]'
            }`}
          >
            Gratitud Coffee · Cafés ({adminCoffees.length})
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('almas')}
            className={`px-4 py-2 text-xs font-semibold rounded-md transition-colors ${
              activeTab === 'almas'
                ? 'bg-[#29251F] text-[#FAF7F2]'
                : 'text-[#444444] hover:text-[#222220]'
            }`}
          >
            Almas en Gratitud y Compartidos
          </button>
        </div>

        {activeTab === 'gratitud' && (
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setShowInternalPdfCols((v) => !v)}
              className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-[#444444] bg-white border border-[#E4E2DC] hover:bg-[#F3F2EE] rounded-lg transition-colors"
            >
              {showInternalPdfCols ? (
                <EyeOff className="w-3.5 h-3.5" strokeWidth={1.5} aria-hidden="true" />
              ) : (
                <Eye className="w-3.5 h-3.5" strokeWidth={1.5} aria-hidden="true" />
              )}
              {showInternalPdfCols ? 'Ocultar fuente interna PDF' : 'Ver fuente interna PDF'}
            </button>
            <button
              type="button"
              onClick={() => setShowCreateForm((v) => !v)}
              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-[#C24600] hover:bg-[#A63B00] rounded-lg transition-colors"
            >
              <Plus className="w-3.5 h-3.5" strokeWidth={1.5} aria-hidden="true" />
              Nuevo café + etiqueta automática
            </button>
          </div>
        )}
      </div>

      {createdBanner && (
        <div className="bg-white border border-[#34483C]/30 rounded-xl p-4 flex flex-wrap items-center justify-between gap-3 text-xs text-[#222220]">
          <span>{createdBanner}</span>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => router.push(ROUTES.admin.etiquetas)}
              className="px-3 py-1.5 font-semibold text-white bg-[#34483C] rounded-lg"
            >
              Editar / imprimir etiqueta
            </button>
            <button
              type="button"
              onClick={() => router.push(ROUTES.admin.mockups)}
              className="px-3 py-1.5 font-semibold text-white bg-[#C24600] rounded-lg"
            >
              Ver / descargar mockup
            </button>
          </div>
        </div>
      )}

      {activeTab === 'gratitud' ? (
        <>
          {/* Alerta de revisión Pentacle vs Ombligón Decaf */}
          <div className="bg-[#FFF8F3] border border-[#C24600]/30 rounded-xl p-4 flex items-start gap-3">
            <AlertTriangle className="w-5 h-5 text-[#C24600] shrink-0 mt-0.5" strokeWidth={1.5} aria-hidden="true" />
            <div className="text-xs text-[#444444] space-y-1">
              <p className="font-semibold text-[#222220]">
                Revisión pendiente de posible duplicado: Pentacle (pág. 8) y OMBLIGÓN Decaf (pág. 17)
              </p>
              <p>
                Ambos corresponden a Ombligón Decaf 250g en el PDF fuente. Se mantienen separados para
                revisión editorial y sin duplicar stock automáticamente.
              </p>
            </div>
          </div>

          {/* Formulario de creación de borrador con etiqueta automática */}
          {showCreateForm && (
            <form
              onSubmit={handleCreateProduct}
              className="bg-white rounded-xl border border-[#E4E2DC] p-6 space-y-4"
            >
              <h2 className="font-gratitud-display text-lg font-bold text-[#222220]">
                Crear borrador de café y generar etiqueta SVG automáticamente
              </h2>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                <div>
                  <label htmlFor="new-name" className="block text-xs font-semibold text-[#444444] mb-1">
                    Nombre comercial *
                  </label>
                  <input
                    id="new-name"
                    required
                    value={newName}
                    onChange={(e) => setNewName(e.target.value)}
                    placeholder="Ej. SOLSTICIO"
                    className="w-full px-3 py-2 text-sm bg-[#F8F8F6] border border-[#E4E2DC] rounded-lg"
                  />
                </div>
                <div>
                  <label htmlFor="new-variety" className="block text-xs font-semibold text-[#444444] mb-1">
                    Variedad *
                  </label>
                  <input
                    id="new-variety"
                    required
                    value={newVariety}
                    onChange={(e) => setNewVariety(e.target.value)}
                    placeholder="Ej. Pink Bourbon"
                    className="w-full px-3 py-2 text-sm bg-[#F8F8F6] border border-[#E4E2DC] rounded-lg"
                  />
                </div>
                <div>
                  <label htmlFor="new-process" className="block text-xs font-semibold text-[#444444] mb-1">
                    Proceso
                  </label>
                  <input
                    id="new-process"
                    value={newProcess}
                    onChange={(e) => setNewProcess(e.target.value)}
                    placeholder="Ej. Natural Anaerobic"
                    className="w-full px-3 py-2 text-sm bg-[#F8F8F6] border border-[#E4E2DC] rounded-lg"
                  />
                </div>
                <div>
                  <label htmlFor="new-edition" className="block text-xs font-semibold text-[#444444] mb-1">
                    Edición (opcional)
                  </label>
                  <input
                    id="new-edition"
                    value={newEdition}
                    onChange={(e) => setNewEdition(e.target.value)}
                    placeholder="Ej. Limited Edition"
                    className="w-full px-3 py-2 text-sm bg-[#F8F8F6] border border-[#E4E2DC] rounded-lg"
                  />
                </div>
                <div>
                  <label htmlFor="new-weight" className="block text-xs font-semibold text-[#444444] mb-1">
                    Presentación
                  </label>
                  <input
                    id="new-weight"
                    value={newWeight}
                    onChange={(e) => setNewWeight(e.target.value)}
                    className="w-full px-3 py-2 text-sm bg-[#F8F8F6] border border-[#E4E2DC] rounded-lg"
                  />
                </div>
                <div>
                  <label htmlFor="new-template" className="block text-xs font-semibold text-[#444444] mb-1">
                    Plantilla de etiqueta
                  </label>
                  <select
                    id="new-template"
                    value={newTemplate}
                    onChange={(e) => {
                      const nextT = e.target.value as LabelTemplateStyle;
                      setNewTemplate(nextT);
                      if (nextT === 'christmas') {
                        setNewBag('navidad-rojo');
                      } else if (nextT === 'blend') {
                        setNewBag('transparente');
                      } else {
                        setNewBag(
                          resolveAllowedBagFinish(newBag, {
                            templateStyle: nextT,
                            edition: newEdition,
                            commercialName: newName,
                          }).finish
                        );
                      }
                    }}
                    className="w-full px-3 py-2 text-sm bg-[#F8F8F6] border border-[#E4E2DC] rounded-lg"
                  >
                    <option value="editorial">Editorial clásica</option>
                    <option value="blend">Blend centrada (Ancestros)</option>
                    <option value="hidro-honey">HidroHoney</option>
                    <option value="competencia">Competencia</option>
                    <option value="christmas">Christmas Edition (Navidad)</option>
                    <option value="decaf">Decaf</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="new-bag" className="block text-xs font-semibold text-[#444444] mb-1">
                    Empaque para mockup oficial
                  </label>
                  <select
                    id="new-bag"
                    value={
                      resolveAllowedBagFinish(newBag, {
                        templateStyle: newTemplate,
                        edition: newEdition,
                        commercialName: newName,
                      }).finish
                    }
                    onChange={(e) => setNewBag(e.target.value as BagFinish)}
                    className="w-full px-3 py-2 text-sm bg-[#F8F8F6] border border-[#E4E2DC] rounded-lg"
                  >
                    <option value="azul-petroleo">Azul petróleo</option>
                    <option value="transparente" disabled={!allowTransparentBagForNewProduct}>
                      Transparente {allowTransparentBagForNewProduct ? '' : '(solo Blend Ancestros)'}
                    </option>
                    <option value="navidad-rojo" disabled={!allowRedBagForNewProduct}>
                      Rojo Navidad {allowRedBagForNewProduct ? '' : '(solo plantilla/edición Navidad)'}
                    </option>
                  </select>
                </div>
                <div>
                  <label htmlFor="new-region" className="block text-xs font-semibold text-[#444444] mb-1">
                    Región
                  </label>
                  <input
                    id="new-region"
                    value={newRegion}
                    onChange={(e) => setNewRegion(e.target.value)}
                    className="w-full px-3 py-2 text-sm bg-[#F8F8F6] border border-[#E4E2DC] rounded-lg"
                  />
                </div>
                <div>
                  <label htmlFor="new-country" className="block text-xs font-semibold text-[#444444] mb-1">
                    País
                  </label>
                  <input
                    id="new-country"
                    value={newCountry}
                    onChange={(e) => setNewCountry(e.target.value)}
                    className="w-full px-3 py-2 text-sm bg-[#F8F8F6] border border-[#E4E2DC] rounded-lg"
                  />
                </div>
                <div className="sm:col-span-2 lg:col-span-3">
                  <label htmlFor="new-notes" className="block text-xs font-semibold text-[#444444] mb-1">
                    Notas de cata (sin incluir CREATOR ni FARM)
                  </label>
                  <input
                    id="new-notes"
                    value={newNotes}
                    onChange={(e) => setNewNotes(e.target.value)}
                    placeholder="Ej. Frutos rojos, cacao, flor de jamaica"
                    className="w-full px-3 py-2 text-sm bg-[#F8F8F6] border border-[#E4E2DC] rounded-lg"
                  />
                </div>
              </div>
              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setShowCreateForm(false)}
                  className="px-4 py-2 text-xs font-semibold text-[#444444] bg-[#F3F2EE] rounded-lg"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 text-xs font-semibold text-white bg-[#34483C] hover:bg-[#27372D] rounded-lg"
                >
                  Crear borrador y generar etiqueta
                </button>
              </div>
            </form>
          )}

          {/* Tabla del catálogo */}
          <div className="bg-white rounded-xl border border-[#E4E2DC] overflow-hidden">
            <div className="p-4 border-b border-[#E4E2DC] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="relative w-full sm:w-72">
                <Search
                  className="w-4 h-4 text-[#5A5A56] absolute left-3 top-1/2 -translate-y-1/2"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Filtrar por nombre, variedad o notas..."
                  aria-label="Filtrar catálogo administrativo"
                  className="w-full pl-9 pr-3 py-2 text-xs bg-[#F8F8F6] border border-[#E4E2DC] rounded-lg"
                />
              </div>
              <p className="text-xs text-[#5A5A56]">
                Fuente: Papayo Christmas.pdf (18 páginas) · Salida pública sanitizada
              </p>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="border-b border-[#E4E2DC] bg-[#F8F8F6] text-[#5A5A56]">
                    <th className="py-3 px-4 font-semibold">PDF</th>
                    <th className="py-3 px-4 font-semibold">Referencia comercial</th>
                    <th className="py-3 px-4 font-semibold">Variedad y proceso</th>
                    <th className="py-3 px-4 font-semibold">Edición</th>
                    <th className="py-3 px-4 font-semibold">Peso</th>
                    <th className="py-3 px-4 font-semibold">Inventario</th>
                    {showInternalPdfCols && (
                      <th className="py-3 px-4 font-semibold text-[#8F3300]">
                        Fuente interna PDF (bloqueada al público)
                      </th>
                    )}
                    <th className="py-3 px-4 font-semibold text-right">Etiqueta y mockup</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E4E2DC]">
                  {filteredCoffees.map((c) => {
                    const draft = labelDrafts[c.id];
                    const customModeTag =
                      draft?.designMode === 'custom_image'
                        ? 'Imagen subida'
                        : draft?.designMode === 'canvas'
                          ? 'Lienzo flexible'
                          : null;

                    return (
                      <tr key={c.id} className="hover:bg-[#FAF9F6]">
                        <td className="py-3 px-4 font-data text-[#5A5A56]">
                          {c.internalSourceOnly ? `Pág. ${c.internalSourceOnly.pdfPage}` : 'Nuevo'}
                        </td>
                        <td className="py-3 px-4">
                          <div className="flex flex-wrap items-center gap-1.5">
                            <span className="font-semibold text-[#222220]">{c.commercialName}</span>
                            {customModeTag && (
                              <span className="text-[10px] font-semibold px-1.5 py-0.5 rounded bg-[#FFF1E8] text-[#C24600]">
                                {customModeTag}
                              </span>
                            )}
                          </div>
                          <div className="text-[11px] text-[#5A5A56] mt-0.5 max-w-xs truncate">
                            {c.tastingNotes}
                          </div>
                          {c.duplicateReviewGroup && (
                            <div className="text-[11px] text-[#C24600] font-semibold mt-0.5">
                              En revisión de duplicidad
                            </div>
                          )}
                        </td>
                        <td className="py-3 px-4 max-w-xs">
                          <div className="font-medium text-[#222220]">{c.variety}</div>
                          <div className="text-[11px] text-[#5A5A56]">{c.process}</div>
                        </td>
                        <td className="py-3 px-4 text-[#444444]">
                          <div>{c.edition || 'Estándar'}</div>
                          <div className="text-[11px] text-[#5A5A56]">
                            Bolsa:{' '}
                            {c.recommendedBag === 'navidad-rojo'
                              ? 'Roja Navidad'
                              : c.recommendedBag === 'transparente'
                                ? 'Transparente'
                                : 'Azul petróleo'}
                          </div>
                        </td>
                        <td className="py-3 px-4 font-data">{c.presentation}</td>
                        <td className="py-3 px-4">
                          <div className="font-medium text-[#222220]">
                            {formatStockDisplay(c.stockUnits)}
                          </div>
                          <div className="text-[11px] text-[#5A5A56]">
                            {getInventoryStatusLabel(c.inventoryStatus)}
                          </div>
                        </td>
                        {showInternalPdfCols && (
                          <td className="py-3 px-4 text-[11px] text-[#8F3300] bg-[#FFF8F3]">
                            {c.internalSourceOnly
                              ? `${c.internalSourceOnly.creator} · ${c.internalSourceOnly.farm}`
                              : 'Sin registro PDF'}
                          </td>
                        )}
                        <td className="py-3 px-4 text-right">
                          <div className="inline-flex items-center gap-1.5 justify-end">
                            <button
                              type="button"
                              onClick={() => handleOpenLabel(c.id)}
                              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-semibold text-[#34483C] bg-[#ECEAE2] hover:bg-[#E0DDD3] rounded-lg whitespace-nowrap"
                            >
                              <Tag className="w-3.5 h-3.5" strokeWidth={1.5} aria-hidden="true" />
                              Etiqueta
                            </button>
                            <button
                              type="button"
                              onClick={() => handleOpenMockup(c.id)}
                              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-semibold text-[#C24600] bg-[#FFF1E8] hover:bg-[#FFE3D1] rounded-lg whitespace-nowrap"
                            >
                              <ImageIcon className="w-3.5 h-3.5" strokeWidth={1.5} aria-hidden="true" />
                              Mockup
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </>
      ) : (
        /* Vista unificada de activos de Almas en Gratitud y compartidos */
        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-white rounded-xl border border-[#E4E2DC] p-6 space-y-4">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#856632]">
              Almas en Gratitud · Servicios ({ALMAS_SERVICES.length})
            </p>
            <ul className="divide-y divide-[#E4E2DC] text-xs">
              {ALMAS_SERVICES.map((s) => (
                <li key={s.id} className="py-2.5 flex items-center justify-between gap-4">
                  <span className="font-medium text-[#222220]">{s.name}</span>
                  <span className="text-[#5A5A56] shrink-0">{s.priceStatus}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-white rounded-xl border border-[#E4E2DC] p-6 space-y-5">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#C24600]">
                Elementos compartidos y formación
              </p>
              <ul className="divide-y divide-[#E4E2DC] text-xs mt-3">
                <li className="py-2.5">
                  <span className="font-semibold text-[#222220]">{MEDITATION_KIT.name}</span>
                  <span className="block text-[#5A5A56] mt-0.5">
                    Dueño comercial: Gratitud Coffee · Presentado también en Almas ·{' '}
                    {MEDITATION_KIT.priceStatus}
                  </span>
                </li>
                <li className="py-2.5">
                  <span className="font-semibold text-[#222220]">{MAGIA_I_TRAINING.title}</span>
                  <span className="block text-[#5A5A56] mt-0.5">
                    Exclusivo de Almas en Gratitud · {MAGIA_I_TRAINING.format} ·{' '}
                    {MAGIA_I_TRAINING.nextDateStatus}
                  </span>
                </li>
                {SHARED_EVENTS.map((ev) => (
                  <li key={ev.id} className="py-2.5">
                    <span className="font-semibold text-[#222220]">{ev.title}</span>
                    <span className="block text-[#5A5A56] mt-0.5">
                      Organiza: {ev.organizerLabel} · Lugar: {ev.venueLabel}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
