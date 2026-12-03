import {database} from './db';

export type CourseSettings = {
  session_price: number;
  half_price: number;
  full_price: number;
  start_date: string;
  time_label: string;
  whatsapp: string;
  bre_b_key: string;
  whatsapp_group_url: string;
  wompi_enabled: boolean;
  service_fee_cop: number;
};

export type Pricing = {
  sessionPrice: number;
  halfPrice: number;
  fullPrice: number;
  serviceFeeCOP: number;
};

export const DEFAULT_PRICING: Pricing = {
  sessionPrice: 44000,
  halfPrice: 176000,
  fullPrice: 352000,
  serviceFeeCOP: 1000,
};

export async function getCourseSettings(): Promise<CourseSettings | null> {
  try {
    const {rows} = await database().query<CourseSettings>(
      "select session_price, half_price, full_price, to_char(start_date,'YYYY-MM-DD') as start_date, time_label, whatsapp, bre_b_key, whatsapp_group_url, wompi_enabled, service_fee_cop from course_settings where id = 1",
    );
    return rows[0] ?? null;
  } catch {
    return null;
  }
}

export function pricingFromSettings(settings: CourseSettings | null): Pricing {
  if (!settings) return DEFAULT_PRICING;
  return {
    sessionPrice: settings.session_price,
    halfPrice: settings.half_price,
    fullPrice: settings.full_price,
    serviceFeeCOP: settings.service_fee_cop,
  };
}
