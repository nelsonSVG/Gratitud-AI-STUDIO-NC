import {ARCANOS_2027, type ArcanoEntry} from './arcanos-data';

export interface MonthDefinition {
  value: number;
  name: string;
  maxDays: number;
}

export const MONTHS_ES: MonthDefinition[] = [
  {value: 1, name: 'Enero', maxDays: 31},
  {value: 2, name: 'Febrero', maxDays: 29},
  {value: 3, name: 'Marzo', maxDays: 31},
  {value: 4, name: 'Abril', maxDays: 30},
  {value: 5, name: 'Mayo', maxDays: 31},
  {value: 6, name: 'Junio', maxDays: 30},
  {value: 7, name: 'Julio', maxDays: 31},
  {value: 8, name: 'Agosto', maxDays: 31},
  {value: 9, name: 'Septiembre', maxDays: 30},
  {value: 10, name: 'Octubre', maxDays: 31},
  {value: 11, name: 'Noviembre', maxDays: 30},
  {value: 12, name: 'Diciembre', maxDays: 31},
];

export const TARGET_CYCLE_YEAR = 2027;

export type DateValidationResult =
  | {valid: true; monthName: string; maxDays: number}
  | {valid: false; error: string};

export interface ReductionStep {
  from: number;
  digits: number[];
  to: number;
}

export type ArcanoCalculationResult =
  | {
      ok: true;
      day: number;
      month: number;
      monthName: string;
      year: number;
      allDigits: number[];
      initialSum: number;
      reductionSteps: ReductionStep[];
      calculatedNumber: number;
      guideNumber: number;
      arcano: ArcanoEntry;
    }
  | {
      ok: false;
      error: string;
    };

export function validateBirthDayMonth(
  day: number,
  month: number
): DateValidationResult {
  if (!Number.isInteger(month) || month < 1 || month > 12) {
    return {
      valid: false,
      error: 'Selecciona un mes válido entre enero (1) y diciembre (12).',
    };
  }

  const monthInfo = MONTHS_ES.find((m) => m.value === month);
  if (!monthInfo) {
    return {
      valid: false,
      error: 'El mes seleccionado no es válido.',
    };
  }

  if (!Number.isInteger(day) || day < 1) {
    return {
      valid: false,
      error: 'Ingresa un día válido a partir de 1.',
    };
  }

  if (day > monthInfo.maxDays) {
    return {
      valid: false,
      error: `${monthInfo.name} solo tiene hasta ${monthInfo.maxDays} días.`,
    };
  }

  return {
    valid: true,
    monthName: monthInfo.name,
    maxDays: monthInfo.maxDays,
  };
}

function toDigits(n: number): number[] {
  return String(n)
    .split('')
    .map((ch) => Number(ch));
}

export function calculateArcano2027(
  day: number,
  month: number
): ArcanoCalculationResult {
  const validation = validateBirthDayMonth(day, month);
  if (!validation.valid) {
    return {ok: false, error: validation.error};
  }

  const dayDigits = toDigits(day);
  const monthDigits = toDigits(month);
  const yearDigits = toDigits(TARGET_CYCLE_YEAR);
  const allDigits = [...dayDigits, ...monthDigits, ...yearDigits];
  const initialSum = allDigits.reduce((acc, d) => acc + d, 0);

  let current = initialSum;
  const reductionSteps: ReductionStep[] = [];

  while (current > 22) {
    const digits = toDigits(current);
    const next = digits.reduce((acc, d) => acc + d, 0);
    reductionSteps.push({
      from: current,
      digits,
      to: next,
    });
    current = next;
  }

  const calculatedNumber = current;
  const guideNumber = calculatedNumber === 22 ? 0 : calculatedNumber;
  const arcano = ARCANOS_2027.find((entry) => entry.guideNumber === guideNumber);

  if (!arcano) {
    return {
      ok: false,
      error: 'No se encontró la lectura simbólica para el número calculado.',
    };
  }

  return {
    ok: true,
    day,
    month,
    monthName: validation.monthName,
    year: TARGET_CYCLE_YEAR,
    allDigits,
    initialSum,
    reductionSteps,
    calculatedNumber,
    guideNumber,
    arcano,
  };
}
