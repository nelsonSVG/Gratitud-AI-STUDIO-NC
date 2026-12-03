// Tarifa confirmada por Felipe el 16-11-2026 para el plan Avanzado Agregador de Wompi.
// QR (1 %) no se incluye como base: se aplica la tarifa general a todos los medios.
export const WOMPI_TARIFF = {
  rateBps: 265, // 2,65 % de la venta
  fixedCOP: 700, // cargo fijo por transacción exitosa
  ivaBps: 1900, // IVA del 19 % sobre la comisión
  version: '2026-11-16-agregador',
} as const;

const SCALE = BigInt(10000); // rateBps/10000, ivaBps/10000
const ROUND_STEP = BigInt(100); // redondeo del total hacia arriba a $100
const ONE_HUNDRED = BigInt(100);

function ceilDiv(numerator: bigint, denominator: bigint): bigint {
  return (numerator + denominator - BigInt(1)) / denominator;
}

export type CheckoutPricing = {
  baseCOP: number;
  serviceCOP: number;
  totalCOP: number;
  wompiFeeCOP: number;
  tariffVersion: string;
};

export function computeCheckout(baseCOP: number, serviceCOP: number): CheckoutPricing {
  if (!Number.isInteger(baseCOP) || baseCOP <= 0) throw new Error('Precio base inválido.');
  if (!Number.isInteger(serviceCOP) || serviceCOP < 0) throw new Error('Cargo de servicio inválido.');

  const base = BigInt(baseCOP);
  const service = BigInt(serviceCOP);
  const rate = BigInt(WOMPI_TARIFF.rateBps);
  const ivaBps = BigInt(WOMPI_TARIFF.ivaBps);
  const fixedCents = BigInt(WOMPI_TARIFF.fixedCOP) * ONE_HUNDRED;
  const multiplier = SCALE + ivaBps; // 1.19 exacto

  // t - (t*rate/SCALE + fijo) * multiplier/SCALE >= base + service
  const den = SCALE * SCALE - rate * multiplier;
  const baseCents = (base + service) * ONE_HUNDRED;
  const totalCents = ceilDiv(baseCents * (SCALE * SCALE) + fixedCents * multiplier * SCALE, den);
  const totalCOPNum = ceilDiv(totalCents, ROUND_STEP * ONE_HUNDRED) * ROUND_STEP;
  const totalCOP = Number(totalCOPNum);

  const feeCents = ceilDiv((BigInt(totalCOP) * ONE_HUNDRED * rate + fixedCents * SCALE) * multiplier, SCALE * SCALE);
  const wompiFeeCOP = Number(ceilDiv(feeCents, ONE_HUNDRED));

  return {
    baseCOP,
    serviceCOP,
    totalCOP,
    wompiFeeCOP,
    tariffVersion: WOMPI_TARIFF.version,
  };
}
