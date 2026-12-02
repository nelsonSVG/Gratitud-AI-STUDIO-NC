'use client';

import React from 'react';
import { AlertCircle } from 'lucide-react';
import { useCatalogStore } from '@/lib/catalog-store';
import { formatStockDisplay, getInventoryStatusLabel } from '@/lib/catalog-logic';
import { InventoryStatus } from '@/lib/types';

export function InventoryAdminView() {
  const { adminCoffees, updateCoffeeDraft } = useCatalogStore();

  const pendingCount = adminCoffees.filter((c) => c.stockUnits === null).length;
  const outCount = adminCoffees.filter((c) => c.inventoryStatus === 'agotado').length;
  const availableCount = adminCoffees.filter((c) => c.inventoryStatus === 'disponible').length;

  return (
    <div className="space-y-6">
      {/* Resumen numérico tabular */}
      <div className="grid sm:grid-cols-3 gap-4">
        <div className="bg-white rounded-xl border border-[#E4E2DC] p-5">
          <p className="text-xs text-[#5A5A56]">Pendientes de registrar</p>
          <p className="font-data text-2xl font-bold text-[#222220] mt-1">{pendingCount}</p>
        </div>
        <div className="bg-white rounded-xl border border-[#E4E2DC] p-5">
          <p className="text-xs text-[#5A5A56]">Disponibles (borrador local)</p>
          <p className="font-data text-2xl font-bold text-[#34483C] mt-1">{availableCount}</p>
        </div>
        <div className="bg-white rounded-xl border border-[#E4E2DC] p-5">
          <p className="text-xs text-[#5A5A56]">Agotados marcados</p>
          <p className="font-data text-2xl font-bold text-[#C24600] mt-1">{outCount}</p>
        </div>
      </div>

      <div className="bg-[#FFF8F3] border border-[#C24600]/30 rounded-xl p-4 flex items-start gap-3 text-xs text-[#444444]">
        <AlertCircle className="w-4 h-4 text-[#C24600] shrink-0 mt-0.5" strokeWidth={1.5} aria-hidden="true" />
        <p className="leading-relaxed">
          Las referencias sin conteo registrado se muestran como{' '}
          <strong className="text-[#222220]">Pendiente de registrar</strong> (nunca como cero
          confirmado). Editar etiquetas en el editor SVG no modifica estas cantidades.
        </p>
      </div>

      {/* Tabla editable de borradores de inventario */}
      <div className="bg-white rounded-xl border border-[#E4E2DC] overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b border-[#E4E2DC] bg-[#F8F8F6] text-[#5A5A56]">
                <th className="py-3 px-4 font-semibold">Producto</th>
                <th className="py-3 px-4 font-semibold">Presentación</th>
                <th className="py-3 px-4 font-semibold">Estado visible</th>
                <th className="py-3 px-4 font-semibold">Existencias (borrador)</th>
                <th className="py-3 px-4 font-semibold">Ajustar cantidad</th>
                <th className="py-3 px-4 font-semibold">Cambiar estado</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E4E2DC]">
              {adminCoffees.map((c) => (
                <tr key={c.id} className="hover:bg-[#FAF9F6]">
                  <td className="py-3 px-4">
                    <div className="font-semibold text-[#222220]">{c.commercialName}</div>
                    <div className="text-[11px] text-[#5A5A56]">{c.variety}</div>
                    {c.duplicateReviewGroup && (
                      <div className="text-[11px] text-[#C24600] font-medium mt-0.5">
                        Revisar duplicidad con {c.id === 'pentacle-ombligon-decaf' ? 'OMBLIGÓN Decaf' : 'Pentacle'}
                      </div>
                    )}
                  </td>
                  <td className="py-3 px-4 font-data">{c.presentation}</td>
                  <td className="py-3 px-4">{getInventoryStatusLabel(c.inventoryStatus)}</td>
                  <td className="py-3 px-4 font-data font-medium text-[#222220]">
                    {formatStockDisplay(c.stockUnits)}
                  </td>
                  <td className="py-3 px-4">
                    <div className="flex items-center gap-2">
                      <input
                        type="number"
                        min={0}
                        aria-label={`Unidades en borrador para ${c.commercialName}`}
                        value={c.stockUnits === null ? '' : c.stockUnits}
                        placeholder="Sin registro"
                        onChange={(e) => {
                          const raw = e.target.value;
                          if (raw === '') {
                            updateCoffeeDraft(c.id, {
                              stockUnits: null,
                              inventoryStatus: 'pendiente_registrar',
                            });
                            return;
                          }
                          const parsed = Math.max(0, Number.parseInt(raw, 10) || 0);
                          updateCoffeeDraft(c.id, { stockUnits: parsed });
                        }}
                        className="w-28 px-2.5 py-1.5 text-xs font-data bg-[#F8F8F6] border border-[#E4E2DC] rounded-lg"
                      />
                    </div>
                  </td>
                  <td className="py-3 px-4">
                    <select
                      aria-label={`Estado de inventario para ${c.commercialName}`}
                      value={c.inventoryStatus}
                      onChange={(e) => {
                        const status = e.target.value as InventoryStatus;
                        updateCoffeeDraft(c.id, {
                          inventoryStatus: status,
                          stockUnits:
                            status === 'pendiente_registrar'
                              ? null
                              : status === 'agotado'
                                ? 0
                                : c.stockUnits,
                        });
                      }}
                      className="px-2.5 py-1.5 text-xs bg-[#F8F8F6] border border-[#E4E2DC] rounded-lg"
                    >
                      <option value="pendiente_registrar">Pendiente de registrar</option>
                      <option value="disponible">Disponible (borrador)</option>
                      <option value="agotado">Agotado</option>
                      <option value="edicion_limitada">Edición limitada</option>
                      <option value="en_revision">En revisión (duplicado)</option>
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
