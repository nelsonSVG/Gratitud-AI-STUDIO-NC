export const DEMO_REFERENCES = ['magia-demo-aprobado', 'magia-demo-pendiente', 'magia-demo-declinado'] as const;

export function isDemoReference(ref: string): boolean {
  return DEMO_REFERENCES.some((demo) => demo === ref);
}

export async function resolvePaymentResult<T>(ref: string | undefined, lookup: (ref: string) => Promise<T | null>): Promise<T | null> {
  if (!ref || isDemoReference(ref) || !/^magia-[a-zA-Z0-9-]{8,80}$/.test(ref)) return null;
  return lookup(ref);
}
