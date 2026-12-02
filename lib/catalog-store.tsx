'use client';

import React, { createContext, useContext, useState } from 'react';
import { INITIAL_COFFEES } from './data/coffees';
import { CoffeeProduct, InventoryStatus, LabelConfig, PublicCoffeeProduct } from './types';
import { labelConfigFromCoffee } from './label-svg';
import { sanitizeCatalogForPublic } from './catalog-logic';
import { resolveAllowedBagFinish } from './mockup-warp';

interface CatalogContextValue {
  /** Catálogo completo (uso exclusivo del panel de administración) */
  adminCoffees: CoffeeProduct[];
  /** Catálogo sanitizado sin CREATOR/FARM para vistas públicas de Gratitud Coffee */
  publicCoffees: PublicCoffeeProduct[];
  /** Borradores de etiquetas guardados en la sesión de administración */
  labelDrafts: Record<string, LabelConfig>;
  /** Etiqueta activa en el editor y previsualizador de mockups */
  activeLabel: LabelConfig;
  setActiveLabel: React.Dispatch<React.SetStateAction<LabelConfig>>;
  loadCoffeeIntoLabelEditor: (coffeeId: string) => void;
  saveLabelDraft: (config: LabelConfig) => void;
  /** Guarda la etiqueta y sincroniza metadatos comerciales con el catálogo público y mockups */
  syncLabelToCoffeeProduct: (config: LabelConfig) => void;
  updateCoffeeDraft: (
    id: string,
    patch: Partial<
      Pick<
        CoffeeProduct,
        | 'commercialName'
        | 'variety'
        | 'process'
        | 'edition'
        | 'presentation'
        | 'tastingNotes'
        | 'region'
        | 'country'
        | 'templateStyle'
        | 'recommendedBag'
        | 'priceLabel'
        | 'stockUnits'
        | 'inventoryStatus'
      >
    >
  ) => void;
  createNewCoffeeWithLabel: (input: {
    commercialName: string;
    variety: string;
    process: string;
    edition?: string;
    presentation: string;
    tastingNotes: string;
    region?: string;
    country?: string;
    templateStyle: CoffeeProduct['templateStyle'];
    recommendedBag: CoffeeProduct['recommendedBag'];
  }) => CoffeeProduct;
  resetCatalogState: () => void;
}

const CatalogContext = createContext<CatalogContextValue | null>(null);

export function CatalogProvider({ children }: { children: React.ReactNode }) {
  const [adminCoffees, setAdminCoffees] = useState<CoffeeProduct[]>(INITIAL_COFFEES);
  const [labelDrafts, setLabelDrafts] = useState<Record<string, LabelConfig>>(() => {
    const initial: Record<string, LabelConfig> = {};
    for (const coffee of INITIAL_COFFEES) {
      initial[coffee.id] = labelConfigFromCoffee(coffee, 'es');
    }
    return initial;
  });
  const [activeLabel, setActiveLabel] = useState<LabelConfig>(() =>
    labelConfigFromCoffee(INITIAL_COFFEES[0], 'es')
  );

  const publicCoffees = sanitizeCatalogForPublic(adminCoffees);

  const loadCoffeeIntoLabelEditor = (coffeeId: string) => {
    const existingDraft = labelDrafts[coffeeId];
    if (existingDraft) {
      setActiveLabel(existingDraft);
      return;
    }
    const found = adminCoffees.find((c) => c.id === coffeeId);
    if (found) {
      setActiveLabel(labelConfigFromCoffee(found, 'es'));
    }
  };

  /**
   * Guardar borrador de etiqueta: solo guarda diseño/datos de etiqueta en memoria;
   * nunca modifica inventario ni publica automáticamente un producto.
   */
  const saveLabelDraft = (config: LabelConfig) => {
    const key = config.linkedCoffeeId || config.id;
    setLabelDrafts((prev) => ({
      ...prev,
      [key]: { ...config },
    }));
  };

  /**
   * Guarda la etiqueta en labelDrafts y actualiza los metadatos visibles del producto
   * vinculado para mantener catálogo, tienda, etiqueta imprimible y mockup sincronizados.
   */
  const syncLabelToCoffeeProduct = (config: LabelConfig) => {
    const key = config.linkedCoffeeId || config.id;
    setLabelDrafts((prev) => ({
      ...prev,
      [key]: { ...config },
    }));
    if (!config.linkedCoffeeId) return;
    setAdminCoffees((prev) =>
      prev.map((item) => {
        if (item.id !== config.linkedCoffeeId) return item;
        const resolvedBag = resolveAllowedBagFinish(item.recommendedBag, {
          templateStyle: config.templateStyle,
          edition: config.edition,
          commercialName: config.commercialReference,
        }).finish;
        return {
          ...item,
          commercialName: config.commercialReference || item.commercialName,
          variety: config.variety || item.variety,
          process: config.process || item.process,
          edition: config.edition || undefined,
          presentation: config.weight || item.presentation,
          tastingNotes: config.notes || item.tastingNotes,
          region: config.region || undefined,
          country: config.country || undefined,
          templateStyle: config.templateStyle,
          recommendedBag: resolvedBag,
        };
      })
    );
  };

  const updateCoffeeDraft: CatalogContextValue['updateCoffeeDraft'] = (id, patch) => {
    setAdminCoffees((prev) =>
      prev.map((item) => {
        if (item.id !== id) return item;
        const nextStatus: InventoryStatus =
          patch.inventoryStatus ??
          (patch.stockUnits === 0
            ? 'agotado'
            : patch.stockUnits !== undefined && patch.stockUnits !== null && patch.stockUnits > 0
              ? item.inventoryStatus === 'pendiente_registrar'
                ? 'disponible'
                : item.inventoryStatus
              : item.inventoryStatus);

        const nextTemplate = patch.templateStyle ?? item.templateStyle;
        const nextEdition = patch.edition !== undefined ? patch.edition : item.edition;
        const nextName = patch.commercialName ?? item.commercialName;
        const nextBag = resolveAllowedBagFinish(patch.recommendedBag ?? item.recommendedBag, {
          templateStyle: nextTemplate,
          edition: nextEdition,
          commercialName: nextName,
        }).finish;

        return {
          ...item,
          ...patch,
          recommendedBag: nextBag,
          inventoryStatus: nextStatus,
        };
      })
    );
  };

  const createNewCoffeeWithLabel: CatalogContextValue['createNewCoffeeWithLabel'] = (input) => {
    const slugBase = input.commercialName
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '');
    const id = `borrador-${slugBase || 'cafe'}-${Date.now().toString(36)}`;
    const resolvedBag = resolveAllowedBagFinish(input.recommendedBag, {
      templateStyle: input.templateStyle,
      edition: input.edition,
      commercialName: input.commercialName,
    }).finish;

    const created: CoffeeProduct = {
      id,
      commercialName: input.commercialName,
      variety: input.variety,
      process: input.process,
      edition: input.edition,
      presentation: input.presentation || '250g',
      tastingNotes: input.tastingNotes,
      region: input.region,
      country: input.country,
      templateStyle: input.templateStyle,
      recommendedBag: resolvedBag,
      stockUnits: null,
      inventoryStatus: 'pendiente_registrar',
      priceLabel: 'Precio por consulta',
      isDraft: true,
    };

    const generatedLabel = labelConfigFromCoffee(created, 'es');

    setAdminCoffees((prev) => [created, ...prev]);
    setLabelDrafts((prev) => ({
      ...prev,
      [id]: generatedLabel,
    }));
    setActiveLabel(generatedLabel);
    return created;
  };

  const resetCatalogState = () => {
    setAdminCoffees(INITIAL_COFFEES);
    const resetDrafts: Record<string, LabelConfig> = {};
    for (const coffee of INITIAL_COFFEES) {
      resetDrafts[coffee.id] = labelConfigFromCoffee(coffee, 'es');
    }
    setLabelDrafts(resetDrafts);
    setActiveLabel(labelConfigFromCoffee(INITIAL_COFFEES[0], 'es'));
  };

  return (
    <CatalogContext.Provider
      value={{
        adminCoffees,
        publicCoffees,
        labelDrafts,
        activeLabel,
        setActiveLabel,
        loadCoffeeIntoLabelEditor,
        saveLabelDraft,
        syncLabelToCoffeeProduct,
        updateCoffeeDraft,
        createNewCoffeeWithLabel,
        resetCatalogState,
      }}
    >
      {children}
    </CatalogContext.Provider>
  );
}

export function useCatalogStore(): CatalogContextValue {
  const ctx = useContext(CatalogContext);
  if (!ctx) {
    throw new Error('useCatalogStore debe usarse dentro de CatalogProvider');
  }
  return ctx;
}
