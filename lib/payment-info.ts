/**
 * Datos de pago para pedidos de café. Se confirman por WhatsApp.
 * La llave Nequi y el QR Bre-B se completan cuando el negocio los entregue.
 * Sin datos configurados no se inventa ninguna llave ni se promete un pago.
 */
export const COFFEE_PAYMENT = {
  nequiKey: '',
  nequiHolder: 'Gratitud Coffee',
  breBQrSrc: '',
  transferNote:
    'Transferencia por Nequi o Bre-B. Cuando la hagas, envía el comprobante por WhatsApp.',
} as const;

export function hasCoffeePaymentDetails(): boolean {
  return Boolean(COFFEE_PAYMENT.nequiKey || COFFEE_PAYMENT.breBQrSrc);
}

/** Líneas para el mensaje de WhatsApp del pedido. */
export function coffeePaymentMessageLines(): string[] {
  const lines: string[] = ['Medios de pago:'];
  if (COFFEE_PAYMENT.nequiKey) {
    lines.push(`- Nequi: ${COFFEE_PAYMENT.nequiKey}`);
  } else {
    lines.push('- Transferencia por Nequi o Bre-B: te compartimos la llave en este chat.');
  }
  if (COFFEE_PAYMENT.breBQrSrc) {
    lines.push('- Bre-B: te compartimos el QR para escanear.');
  }
  lines.push('Cuando hagas la transferencia, envía el comprobante por este mismo WhatsApp.');
  return lines;
}
