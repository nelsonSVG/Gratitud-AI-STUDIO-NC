import {createHash, timingSafeEqual} from 'node:crypto';

const PLANS = {
  session: {label: 'Una sesión', amountInCents: 4400000},
  half: {label: 'Mitad del programa', amountInCents: 17600000},
  full: {label: 'Programa completo', amountInCents: 35200000},
} as const;
export function getPlan(value: string) {
  return Object.prototype.hasOwnProperty.call(PLANS, value) ? PLANS[value as keyof typeof PLANS] : null;
}
export function integritySignature(reference: string, amount: number, currency: string, secret: string) {
  return createHash('sha256').update(`${reference}${amount}${currency}${secret}`).digest('hex');
}
type Event = {data?: unknown; timestamp?: unknown; signature?: {properties?: unknown; checksum?: unknown}};
export function verifyEvent(event: Event, secret: string): boolean {
  const properties = event.signature?.properties;
  const checksum = event.signature?.checksum;
  if (!secret || !Array.isArray(properties) || properties.length === 0 || properties.length > 20 || typeof checksum !== 'string' || !/^[a-fA-F0-9]{64}$/.test(checksum) || !Number.isInteger(event.timestamp)) return false;
  let values = '';
  for (const property of properties) {
    if (typeof property !== 'string' || !/^[a-zA-Z0-9_.]+$/.test(property)) return false;
    let value: unknown = event.data;
    for (const segment of property.split('.')) {
      if (value === null || typeof value !== 'object' || !Object.prototype.hasOwnProperty.call(value, segment)) return false;
      value = (value as Record<string, unknown>)[segment];
    }
    if (!['string','number','boolean'].includes(typeof value)) return false;
    values += String(value);
  }
  const expected = createHash('sha256').update(`${values}${event.timestamp}${secret}`).digest();
  return timingSafeEqual(expected, Buffer.from(checksum, 'hex'));
}
