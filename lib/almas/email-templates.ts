import type {ArcanoEntry} from './arcanos-data';
import {whatsappLink} from './whatsapp';

const YEAR = new Date().getFullYear();

function escapeHtml(value: string): string {
  return value.replace(/[&<>"']/g, (char) => {
    const map: Record<string, string> = {'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'};
    return map[char] ?? char;
  });
}

function shell(title: string, body: string): string {
  return `<!doctype html>
<html lang="es">
  <body style="margin:0;background:#FAF8F4;font-family:Arial,Helvetica,sans-serif;color:#232322;">
    <div style="max-width:600px;margin:0 auto;padding:32px 24px;">
      <p style="font-size:11px;letter-spacing:2px;text-transform:uppercase;color:#C74700;margin:0 0 10px;">Almas en Gratitud</p>
      <h1 style="font-size:26px;line-height:1.2;margin:0 0 20px;color:#232322;">${title}</h1>
      ${body}
      <hr style="border:none;border-top:1px solid #E6E0D6;margin:28px 0;" />
      <p style="font-size:11px;color:#8A857D;text-align:center;margin:0;">
        © ${YEAR} Almas en Gratitud. All Rights Reserved. | Built by
        <a href="https://svgvisual.com" style="color:#C74700;font-weight:600;text-decoration:none;">SVG</a>
      </p>
    </div>
  </body>
</html>`;
}

function paragraph(text: string): string {
  return `<p style="font-size:15px;line-height:1.7;margin:0 0 14px;">${text}</p>`;
}

function heading(text: string): string {
  return `<h2 style="font-size:18px;margin:22px 0 8px;color:#232322;">${text}</h2>`;
}

function button(href: string, label: string): string {
  return `<p style="margin:20px 0;"><a href="${href}" style="display:inline-block;background:#C74700;color:#ffffff;font-weight:700;font-size:15px;padding:13px 22px;border-radius:8px;text-decoration:none;">${label}</a></p>`;
}

export function arcanoReadingEmail(arcano: ArcanoEntry, siteUrl: string) {
  const subject = `Tu arcano del 2027: ${arcano.name}`;
  const body = [
    paragraph('Hola,'),
    paragraph(
      `Esta es la lectura de tu arcano para el 2027: <strong>${arcano.name}</strong>. ${arcano.subtitle}.`,
    ),
    heading('La esencia'),
    paragraph(arcano.esencia),
    heading('Su luz'),
    paragraph(arcano.luminosa),
    heading('Su sombra'),
    paragraph(arcano.sombra),
    heading('Una invitación a integrar'),
    paragraph(arcano.integracion),
    heading('Una pregunta para ti'),
    paragraph(arcano.preguntas),
    heading('Su simbología'),
    paragraph(arcano.simbologia),
    button(new URL('/magia-i', siteUrl).toString(), 'Conocer Magia I'),
    button(whatsappLink(`Hola Felipe, descubrí que mi arcano es ${arcano.name}. Me gustaría conversar contigo.`), 'Hablar con Felipe'),
    paragraph(
      'Esta lectura es una invitación simbólica al autoconocimiento. No determina lo que te ocurrirá ni sustituye la atención profesional.',
    ),
  ].join('');
  return {subject, html: shell(subject, body)};
}

export function welcomeEmail({
  name,
  plan,
  groupUrl,
  siteUrl,
  startDate,
  timeLabel,
}: {
  name: string;
  plan: string;
  groupUrl?: string;
  siteUrl: string;
  startDate?: string;
  timeLabel?: string;
}) {
  const planLabel = plan === 'full' ? 'Programa completo' : plan === 'half' ? 'Dos pagos' : 'Una clase';
  const subject = 'Bienvenido a Magia I';
  const schedule = startDate
    ? `Inicio: <strong>${escapeHtml(startDate)}</strong>${timeLabel ? ` a las <strong>${escapeHtml(timeLabel)}</strong>` : ''} por Zoom.`
    : '';
  const body = [
    paragraph(`Hola ${escapeHtml(name)},`),
    paragraph(
      'Tu pago fue aprobado. Bienvenido a <strong>Magia I: Fundamentos de la práctica mágica</strong>.',
    ),
    paragraph(`Plan: <strong>${planLabel}</strong>.`),
    schedule ? paragraph(schedule) : '',
    groupUrl
      ? button(groupUrl, 'Entrar al grupo privado')
      : paragraph('Felipe te compartirá el enlace del grupo privado por WhatsApp.'),
    paragraph('El grupo privado es donde recibirás las comunicaciones del curso y los enlaces de Zoom de cada encuentro.'),
    paragraph('Si no ves este correo en tu bandeja principal, revisa la carpeta de spam o promociones y agrega hola@almasengratitud.com a tus contactos.'),
    button(whatsappLink('Hola Felipe, acabo de inscribirme en Magia I. ¿Cuáles son los siguientes pasos?'), 'Hablar con Felipe'),
    paragraph(`También puedes volver al curso aquí: <a href="${new URL('/magia-i', siteUrl).toString()}" style="color:#C74700;">${new URL('/magia-i', siteUrl).toString()}</a>.`),
  ].join('');
  return {subject, html: shell(subject, body)};
}
