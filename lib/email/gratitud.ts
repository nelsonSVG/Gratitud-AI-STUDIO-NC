import { formatCopFromCents, type KitQuote } from '@/lib/funnel/kit-offer';

/**
 * Aviso de pedido por correo para el equipo de Gratitud.
 *
 * Usa Resend con credenciales propias del proyecto. Si no están configuradas,
 * devuelve false sin romper el checkout: el pedido ya quedó guardado.
 */

type KitOrderEmailInput = {
  orderCode: string;
  quote: KitQuote;
  customerName: string;
  customerPhone: string;
  customerEmail: string;
  fulfillment: 'shipping' | 'pickup';
  city: string;
  address: string;
  grindLabel: string;
  upsellGrindLabel?: string;
  note?: string;
  paymentMethod: 'whatsapp';
};

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function buildKitOrderEmail(input: KitOrderEmailInput): { subject: string; html: string; text: string } {
  const payment = 'Confirmación por WhatsApp';
  const delivery = input.fulfillment === 'pickup'
    ? 'Recoge en Gratitud · Cra. 82 #23D-23, Modelia, Bogotá'
    : `Envío a domicilio · ${input.city} · ${input.address}`;

  const rows = input.quote.lines.map(line => {
    const amount = line.kind === 'swap'
      ? `${line.totalCents >= 0 ? '+' : '−'}${formatCopFromCents(Math.abs(line.totalCents))} (diferencia)`
      : formatCopFromCents(line.totalCents);
    return `<tr>
      <td style="padding:8px 0;border-bottom:1px solid #eee">${escapeHtml(line.label)}<br><span style="color:#777;font-size:12px">${escapeHtml(line.detail)}</span></td>
      <td style="padding:8px 0;border-bottom:1px solid #eee;text-align:center">${line.quantity}</td>
      <td style="padding:8px 0;border-bottom:1px solid #eee;text-align:right;font-weight:600">${escapeHtml(amount)}</td>
    </tr>`;
  }).join('');

  const html = `<!doctype html>
<html lang="es"><body style="margin:0;background:#F8F7F2;font-family:Arial,Helvetica,sans-serif;color:#20201D">
  <div style="max-width:640px;margin:0 auto;padding:24px">
    <p style="margin:0;color:#FF6100;font-size:12px;font-weight:700;letter-spacing:.08em;text-transform:uppercase">Gratitud Coffee</p>
    <h1 style="margin:6px 0 4px;font-size:24px">Nuevo pedido ${escapeHtml(input.orderCode)}</h1>
    <p style="margin:0 0 20px;color:#56554E">${escapeHtml(payment)}</p>

    <table style="width:100%;border-collapse:collapse;background:#fff;border-radius:12px;padding:16px">
      <tr><td style="padding:6px 0;color:#777">Cliente</td><td style="padding:6px 0;text-align:right">${escapeHtml(input.customerName)}</td></tr>
      <tr><td style="padding:6px 0;color:#777">Teléfono</td><td style="padding:6px 0;text-align:right">${escapeHtml(input.customerPhone)}</td></tr>
      <tr><td style="padding:6px 0;color:#777">Correo</td><td style="padding:6px 0;text-align:right">${escapeHtml(input.customerEmail || 'No indicado')}</td></tr>
      <tr><td style="padding:6px 0;color:#777">Entrega</td><td style="padding:6px 0;text-align:right">${escapeHtml(delivery)}</td></tr>
      <tr><td style="padding:6px 0;color:#777">Molienda</td><td style="padding:6px 0;text-align:right">${escapeHtml(input.grindLabel)}</td></tr>
      ${input.upsellGrindLabel ? `<tr><td style="padding:6px 0;color:#777">Molienda del adicional</td><td style="padding:6px 0;text-align:right">${escapeHtml(input.upsellGrindLabel)}</td></tr>` : ''}
    </table>

    <table style="width:100%;border-collapse:collapse;margin-top:16px;background:#fff;border-radius:12px;padding:16px">
      <thead><tr>
        <th style="text-align:left;padding:8px 0;border-bottom:1px solid #ddd;font-size:12px;color:#777">Producto</th>
        <th style="text-align:center;padding:8px 0;border-bottom:1px solid #ddd;font-size:12px;color:#777">Cant.</th>
        <th style="text-align:right;padding:8px 0;border-bottom:1px solid #ddd;font-size:12px;color:#777">Total</th>
      </tr></thead>
      <tbody>${rows}</tbody>
    </table>
    <p style="margin:12px 0 0;text-align:right;font-size:18px;font-weight:700">Total productos: ${escapeHtml(formatCopFromCents(input.quote.totalCents))}</p>
    ${input.note ? `<p style="margin:16px 0 0;padding:12px;background:#fff;border-radius:8px"><strong>Nota:</strong> ${escapeHtml(input.note)}</p>` : ''}
    <p style="margin:16px 0 0;color:#777;font-size:12px">El envío no está incluido. Se acuerda con el cliente.</p>
  </div>
</body></html>`;

  const text = [
    `Nuevo pedido ${input.orderCode}`,
    payment,
    `Cliente: ${input.customerName}`,
    `Teléfono: ${input.customerPhone}`,
    `Correo: ${input.customerEmail || 'No indicado'}`,
    `Entrega: ${delivery}`,
    `Molienda: ${input.grindLabel}`,
    input.upsellGrindLabel ? `Molienda del adicional: ${input.upsellGrindLabel}` : '',
    '',
    ...input.quote.lines.map(line => `${line.label} · ${line.quantity} · ${formatCopFromCents(line.totalCents)}`),
    '',
    `Total productos: ${formatCopFromCents(input.quote.totalCents)}`,
    input.note ? `Nota: ${input.note}` : '',
  ].filter(Boolean).join('\n');

  return {
    subject: `Nuevo pedido ${input.orderCode} · ${formatCopFromCents(input.quote.totalCents)} · ${payment}`,
    html,
    text,
  };
}

export async function sendKitOrderEmail(input: KitOrderEmailInput): Promise<boolean> {
  const apiKey = process.env.GRATITUD_RESEND_API_KEY;
  const from = process.env.GRATITUD_RESEND_FROM;
  const to = process.env.GRATITUD_ORDER_EMAIL;
  if (!apiKey || !from || !to) return false;

  const { subject, html, text } = buildKitOrderEmail(input);

  try {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ from, to: [to], subject, html, text }),
      signal: AbortSignal.timeout(10_000),
    });
    if (!response.ok) {
      console.error('Resend respondió', response.status);
      return false;
    }
    return true;
  } catch {
    return false;
  }
}
