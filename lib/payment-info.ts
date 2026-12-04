/**
 * Datos de pago para pedidos de café. Se confirman por WhatsApp.
 * La llave Bre-B está confirmada. El QR se agrega cuando el negocio lo entregue.
 * No se inventan llaves ni se promete un pago que no ocurre.
 */
export const COFFEE_PAYMENT = {
  breBKey: '0091999955',
  breBHolder: 'Gratitud Coffee',
  breBQrSrc: '',
  transferNote:
    'Transferencia por Bre-B o Nequi. Cuando la hagas, envía el comprobante por WhatsApp.',
} as const;

export function hasCoffeePaymentDetails(): boolean {
  return Boolean(COFFEE_PAYMENT.breBKey || COFFEE_PAYMENT.breBQrSrc);
}

/** Líneas para el mensaje de WhatsApp del pedido. */
export function coffeePaymentMessageLines(): string[] {
  const lines: string[] = ['Medios de pago:'];
  if (COFFEE_PAYMENT.breBKey) {
    lines.push(`- Bre-B: ${COFFEE_PAYMENT.breBKey}`);
  } else {
    lines.push('- Transferencia por Nequi o Bre-B: te compartimos la llave en este chat.');
  }
  if (COFFEE_PAYMENT.breBQrSrc) {
    lines.push('- Bre-B: te compartimos el QR para escanear.');
  }
  lines.push('Cuando hagas la transferencia, envía el comprobante por este mismo WhatsApp.');
  return lines;
}
