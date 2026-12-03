import {createHash} from 'node:crypto';
import {database} from '@/lib/almas/db';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

const styles = `
:root{color-scheme:light;--paper:#faf8f4;--ink:#232322;--muted:#514c46;--accent:#a83b00;--line:#e6e0d6;--soft:#f7f2ea}
*{box-sizing:border-box}
body{margin:0;min-height:100vh;display:flex;flex-direction:column;background:var(--paper);color:var(--ink);font-family:Manrope,Arial,sans-serif;line-height:1.6}
main{width:min(100% - 3rem,680px);margin:auto;padding:4rem 0 3rem;text-align:center}
.banner{display:inline-block;margin:0 0 1.1rem;padding:.45rem 1rem;border:1px dashed #b44100;border-radius:999px;background:#fdf3e3;color:#8a4a00;font-size:.8rem;font-weight:700;letter-spacing:.02em}
.mark{display:grid;place-items:center;width:56px;height:56px;margin:0 auto 1.25rem;border:1px solid #e6d9c8;border-radius:50%;background:var(--soft);color:var(--accent);font-size:1.5rem}
.mark::before{content:"";width:19px;height:19px;border:1px solid currentColor;border-radius:50%;box-shadow:7px 0 0 -1px var(--soft),7px 0 0 0 currentColor,-7px 0 0 -1px var(--soft),-7px 0 0 0 currentColor}
.eyebrow{margin:0;color:var(--accent);font-size:.75rem;font-weight:700;letter-spacing:.16em;text-transform:uppercase}
h1{max-width:17ch;margin:.75rem auto 0;font-size:clamp(2rem,6vw,3rem);line-height:1.13;letter-spacing:-.035em}
.intro{max-width:34rem;margin:1rem auto 0;font-size:1.1rem;color:var(--muted);overflow-wrap:anywhere}
.action{display:flex;align-items:center;justify-content:center;width:min(100%,320px);min-height:54px;margin:1.75rem auto 0;padding:.75rem 1rem;border-radius:12px;background:var(--accent);color:white;font-weight:700;text-decoration:none;transition:background-color .2s ease}
.action:hover{background:#842e00}.action:active{background:#692600}
a:focus-visible{outline:3px solid #a83b00;outline-offset:4px}
.note{max-width:30rem;margin:.85rem auto 0;color:var(--muted);font-size:.9rem}
.details{margin:2.75rem auto 0;padding:1.35rem;border:1px solid var(--line);border-radius:16px;background:#fff;text-align:left}
.details h2{margin:0 0 .7rem;font-size:1rem}
.details p{margin:.35rem 0;color:var(--muted);font-size:.95rem}
.details strong{color:var(--ink)}
footer{padding:0 1.5rem 2rem;text-align:center;color:#625d56;font-size:.75rem}
footer a{text-decoration:none}footer a:hover{text-decoration:underline}
@media(max-width:480px){main{width:calc(100% - 2rem);padding:3rem 0 2.5rem}.details{padding:1.1rem}}
`;
const styleHash = createHash('sha256').update(styles).digest('base64');

function escape(value: string) {
  return value.replace(/[&<>"']/g, char => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[char]!));
}

export async function GET(request: Request) {
  const tokens = new URL(request.url).searchParams.getAll('token');
  const token = tokens.length === 1 ? tokens[0] : '';
  let test: {recipient_name: string; plan: string; include_group: boolean; whatsapp_group_url: string | null} | undefined;
  let unavailable = false;
  if (/^[A-Za-z0-9_-]{43}$/.test(token) && Buffer.from(token, 'base64url').toString('base64url') === token) {
    try {
      const result = await database().query<{recipient_name: string; plan: string; include_group: boolean; whatsapp_group_url: string | null}>(
        `select t.recipient_name, t.plan, t.include_group, s.whatsapp_group_url from manual_test_welcome t
         left join course_settings s on s.id = 1
         where t.token_hash = $1 and t.revoked_at is null and t.expires_at > now()`,
        [createHash('sha256').update(token).digest('hex')],
      );
      test = result.rows[0];
    } catch {
      unavailable = true;
    }
  }
  let group = '';
  if (test?.include_group && test.whatsapp_group_url) {
    try {
      const url = new URL(test.whatsapp_group_url);
      if (url.protocol === 'https:' && url.hostname === 'chat.whatsapp.com' && !url.username && !url.password) {
        group = `<a class="action" href="${escape(url.toString())}" target="_blank" rel="noopener noreferrer">Entrar al grupo privado</a><p class="note">En una inscripción real, este botón abriría el grupo del curso.</p>`;
      }
    } catch { /* No mostrar enlaces inválidos. */ }
  }
  const planLabels: Record<string, string> = {full: 'Programa completo', half: 'Dos pagos', session: 'Una clase'};
  const plan = test && Object.hasOwn(planLabels, test.plan) ? planLabels[test.plan] : 'Magia I';
  const content = test
    ? `<span class="banner">Vista de prueba · No es una inscripción real</span><h1>Bienvenido a tu Iniciación Mágica</h1><p class="intro">Hola ${escape(test.recipient_name)}, esta es una vista de prueba de la bienvenida de Magia I.</p><p class="status" style="background:#fdf3e3;color:#8a4a00">Prueba autorizada por el equipo</p>${group || '<p class="note">En una inscripción real, aquí aparecería el acceso al grupo privado.</p>'}<section class="details" aria-labelledby="details-title"><h2 id="details-title">Detalle de la prueba</h2><p><strong>Plan simulado:</strong> ${escape(plan)}</p><p><strong>Modalidad:</strong> Clases en vivo por Zoom</p><p>Esta página no registra ventas ni se comparte con alumnos.</p></section>`
    : `<h1>Enlace de prueba no disponible</h1><p class="intro">${unavailable ? 'Inténtalo más tarde.' : 'El enlace no es válido o ha vencido. Genera una nueva prueba desde el panel.'}</p>`;
  const html = `<!doctype html><html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,nofollow"><meta name="referrer" content="no-referrer"><title>Bienvenida de prueba | Almas en Gratitud</title><style>${styles}</style></head><body><main><div class="mark" aria-hidden="true"></div><p class="eyebrow">Almas en Gratitud</p>${content}</main><footer><p>© ${new Date().getFullYear()} Almas en Gratitud. All Rights Reserved. | Built by <a href="https://svgvisual.com" target="_blank" rel="noopener noreferrer">SVG</a></p></footer></body></html>`;
  return new Response(html, {status: unavailable ? 503 : 200, headers: {
    'Content-Type': 'text/html; charset=utf-8',
    'Cache-Control': 'no-store, private',
    'Referrer-Policy': 'no-referrer',
    'X-Robots-Tag': 'noindex, nofollow',
    'X-Content-Type-Options': 'nosniff',
    'Content-Security-Policy': `default-src 'none'; style-src 'sha256-${styleHash}'; base-uri 'none'; form-action 'none'; frame-ancestors 'none'`,
  }});
}
