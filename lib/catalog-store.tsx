'use client';

import React, { createContext, useContext, useEffect, useState } from 'react';
import { INITIAL_COFFEES } from './data/coffees';
import { CoffeeProduct, InventoryStatus, LabelConfig, PublicCoffeeProduct } from './types';
import { labelConfigFromCoffee } from './label-svg';
import {
  applyPriceListToCoffees,
  parsePriceListText,
  sanitizeCatalogForPublic,
} from './catalog-logic';
import { resolveAllowedBagFinish } from './mockup-warp';
import { OrderBagItem, buildOrderLineId } from './commerce';
import type { MeditationKitRuntime } from './kit-client';

const STORAGE_KEY = 'gratitud_catalog_state_v1';

interface PersistedCatalogState {
  adminCoffees?: CoffeeProduct[];
  labelDrafts?: Record<string, LabelConfig>;
  orderBag?: OrderBagItem[];
}

interface CatalogContextValue {
  meditationKit: MeditationKitRuntime | null;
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
  applyBulkPriceList: (rawInput: string) => {
    updatedCount: number;
    unmatchedLines: string[];
  };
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
  /** Carrito / bolsa de solicitud de productos con configuración de molienda */
  orderBag: OrderBagItem[];
  totalBagCount: number;
  isBagOpen: boolean;
  setIsBagOpen: React.Dispatch<React.SetStateAction<boolean>>;
  addToOrderBag: (item: Omit<OrderBagItem, 'lineId'>) => void;
  updateBagItemQuantity: (lineId: string, quantity: number) => void;
  removeFromOrderBag: (lineId: string) => void;
  clearOrderBag: () => void;
}

const CatalogContext = createContext<CatalogContextValue | null>(null);

function buildDefaultDrafts(): Record<string, LabelConfig> {
  const initial: Record<string, LabelConfig> = {};
  for (const coffee of INITIAL_COFFEES) {
    initial[coffee.id] = labelConfigFromCoffee(coffee, 'es');
  }
  return initial;
}

export function CatalogProvider({ children, initialCoffees = INITIAL_COFFEES, initialLabels, initialKit = null, isolated = false }: {
  children: React.ReactNode;
  initialCoffees?: CoffeeProduct[];
  initialLabels?: Record<string, LabelConfig>;
  initialKit?: MeditationKitRuntime | null;
  isolated?: boolean;
}) {
  const [adminCoffees, setAdminCoffees] = useState<CoffeeProduct[]>(initialCoffees);
  const [labelDrafts, setLabelDrafts] = useState<Record<string, LabelConfig>>(
    () => initialLabels ?? Object.fromEntries(initialCoffees.map(coffee => [coffee.id, labelConfigFromCoffee(coffee, 'es')]))
  );
  const [activeLabel, setActiveLabel] = useState<LabelConfig>(() =>
    initialLabels?.[initialCoffees[0]?.id] ?? labelConfigFromCoffee(initialCoffees[0] ?? INITIAL_COFFEES[0], 'es')
  );

  const [orderBag, setOrderBag] = useState<OrderBagItem[]>([]);
  const [isBagOpen, setIsBagOpen] = useState(false);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    let cancelled = false;
    queueMicrotask(() => {
      if (cancelled) return;
      try {
        const raw = isolated ? null : window.localStorage.getItem(STORAGE_KEY);
        if (raw) {
          const parsed = JSON.parse(raw) as PersistedCatalogState;
          if (Array.isArray(parsed.orderBag)) {
            setOrderBag(parsed.orderBag);
          }
        }
      } catch {
        // Ignorar JSON corrupto en localStorage
      } finally {
        if (!cancelled) setHydrated(true);
      }
    });
    return () => {
      cancelled = true;
    };
  }, [isolated]);

  useEffect(() => {
    if (!hydrated || isolated) return;
    try {
      const payload: PersistedCatalogState = {
        orderBag,
      };
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch {
      // Cuota de localStorage alcanzada o no disponible
    }
  }, [hydrated, isolated, orderBag]);

  const publicCoffees = sanitizeCatalogForPublic(adminCoffees);
  const totalBagCount = orderBag.reduce((sum, item) => sum + item.quantity, 0);

  const addToOrderBag: CatalogContextValue['addToOrderBag'] = (input) => {
    const lineId =
      input.productType === 'coffee'
        ? buildOrderLineId(input.productId, input.beanFormat ?? 'en-grano', input.grindTechniqueId)
        : input.productId;
    const addQty = Math.max(1, Math.min(50, Math.round(input.quantity || 1)));

    setOrderBag((prev) => {
      const existing = prev.find((i) => i.lineId === lineId);
      if (existing) {
        return prev.map((i) =>
          i.lineId === lineId
            ? {
                ...i,
                quantity: Math.min(50, i.quantity + addQty),
                notes: input.notes?.trim() ? input.notes.trim() : i.notes,
              }
            : i
        );
      }
      return [...prev, { ...input, lineId, quantity: addQty }];
    });
  };

  const updateBagItemQuantity = (lineId: string, quantity: number) => {
    if (quantity <= 0) {
      setOrderBag((prev) => prev.filter((i) => i.lineId !== lineId));
      return;
    }
    const clamped = Math.max(1, Math.min(50, Math.round(quantity)));
    setOrderBag((prev) => prev.map((i) => (i.lineId === lineId ? { ...i, quantity: clamped } : i)));
  };

  const removeFromOrderBag = (lineId: string) => {
    setOrderBag((prev) => prev.filter((i) => i.lineId !== lineId));
  };

  const clearOrderBag = () => {
    setOrderBag([]);
  };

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

  const saveLabelDraft = (config: LabelConfig) => {
    const key = config.linkedCoffeeId || config.id;
    setLabelDrafts((prev) => ({
      ...prev,
      [key]: { ...config },
    }));
  };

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

  const applyBulkPriceList: CatalogContextValue['applyBulkPriceList'] = (rawInput) => {
    const entries = parsePriceListText(rawInput);
    const result = applyPriceListToCoffees(adminCoffees, entries);
    if (result.updatedCount > 0) {
      setAdminCoffees(result.nextCoffees);
    }
    return {
      updatedCount: result.updatedCount,
      unmatchedLines: result.unmatchedLines,
    };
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
    setLabelDrafts(buildDefaultDrafts());
    setActiveLabel(labelConfigFromCoffee(INITIAL_COFFEES[0], 'es'));
    setOrderBag([]);
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // noop
    }
  };

  return (
    <CatalogContext.Provider
      value={{
        meditationKit: initialKit,
        adminCoffees,
        publicCoffees,
        labelDrafts,
        activeLabel,
        setActiveLabel,
        loadCoffeeIntoLabelEditor,
        saveLabelDraft,
        syncLabelToCoffeeProduct,
        updateCoffeeDraft,
        applyBulkPriceList,
        createNewCoffeeWithLabel,
        resetCatalogState,
        orderBag,
        totalBagCount,
        isBagOpen,
        setIsBagOpen,
        addToOrderBag,
        updateBagItemQuantity,
        removeFromOrderBag,
        clearOrderBag,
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
