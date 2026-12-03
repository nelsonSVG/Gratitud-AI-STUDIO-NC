import Link from 'next/link';
import {database} from '@/lib/almas/db';
import {resolvePaymentResult} from '@/lib/almas/payment-demo';
import {formatCOP, SCHEDULE_INFO} from '@/lib/almas/magia-data';
import {whatsappLink} from '@/lib/almas/whatsapp';
import {getCourseSettings} from '@/lib/almas/settings';
import SacredGeometryBg from '@/components/almas/magia/SacredGeometryBg';
import {SeedOfLife, StepIcon, StatusIcon} from '@/components/almas/magia/SacredMarks';

const YEAR = new Date().getFullYear();

type PaymentRow = {
  plan: string;
  amount_in_cents: number;
  status: string;
};

function formatStartDate(iso: string) {
  const date = new Date(`${iso}T00:00:00`);
  if (Number.isNaN(date.getTime())) return iso;
  return new Intl.DateTimeFormat('es-CO', {day: 'numeric', month: 'long', year: 'numeric'}).format(date);
}

const primary =
  'inline-flex min-h-[54px] w-full max-w-xs items-center justify-center rounded-xl bg-[#C74700] px-6 text-base font-semibold text-white transition-colors hover:bg-[#A83B00] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C74700]';
const secondary =
  'inline-flex min-h-[54px] w-full max-w-xs items-center justify-center rounded-xl border border-[#D7D0C5] bg-white px-6 text-base font-semibold text-[#2D2D2C] transition-colors hover:border-[#C74700] hover:text-[#C74700]';
const eyebrow = 'text-xs font-semibold uppercase tracking-[0.18em] text-[#C74700]';
const statusPill =
  'inline-flex h-14 w-14 items-center justify-center rounded-full bg-[#F7F2EA] text-[#C74700] ring-1 ring-[#E6D9C8]';

const STEPS = [
  {title: 'Entra al grupo privado', text: 'Es indispensable para las clases y los avisos.'},
  {title: 'Revisa tu correo', text: 'Ahí llega la confirmación y la información del curso.'},
  {title: 'Recibe el enlace de Zoom', text: 'Felipe lo envía antes del primer encuentro.'},
];

export default async function PaymentResult({searchParams, preview}: {searchParams: Promise<{ref?: string}>, preview?: string}) {
  const {ref} = await searchParams;

  let payment: PaymentRow | null = null;
  if (preview) {
    const statuses: Record<string, string> = {aprobado: 'APPROVED', pendiente: 'PENDING', declinado: 'DECLINED'};
    if (statuses[preview]) payment = {plan: 'full', amount_in_cents: 35200000, status: statuses[preview]};
  } else {
    try {
      payment = await resolvePaymentResult(ref, async (reference) => {
        const {rows} = await database().query<PaymentRow>(
          'select plan, amount_in_cents, status from course_payment_attempts where reference = $1',
          [reference],
        );
        return rows[0] ?? null;
      });
    } catch {
      payment = null;
    }
  }

  const settings = await getCourseSettings();
  const status = payment?.status ?? null;

  const planLabel =
    payment?.plan === 'full'
      ? 'Programa completo'
      : payment?.plan === 'half'
        ? 'Dos pagos'
        : payment?.plan === 'session'
          ? 'Una clase'
          : null;

  const startDate = settings?.start_date ? formatStartDate(settings.start_date) : SCHEDULE_INFO.expectedDate;
  const timeLabel = settings?.time_label || SCHEDULE_INFO.expectedTime;

  const groupUrl = preview ? '#' :
    settings?.whatsapp_group_url?.trim() ||
    whatsappLink('Hola Felipe, acabo de inscribirme en Magia I. ¿Me compartes el enlace del grupo privado?');

  const isApproved = status === 'APPROVED';
  const isFailed = status === 'DECLINED' || status === 'ERROR';

  return (
    <div className="relative flex min-h-[100dvh] flex-col overflow-x-clip">
      <SacredGeometryBg />
      <main className="flex flex-1 flex-col">
        <div className="mx-auto flex w-full max-w-2xl flex-1 flex-col items-center justify-center px-6 py-16 text-center">
          {isApproved ? (
            <>
              <SeedOfLife className="h-12 w-12 text-[#C74700]" />
              <p className={`${eyebrow} mt-5`}>Almas en Gratitud</p>
              <h1 className="mt-3 text-4xl font-semibold leading-tight text-[#232322] sm:text-5xl">
                Bienvenido a tu Iniciación Mágica
              </h1>
              <p className="mt-4 text-lg leading-relaxed text-[#45403B]">
                Gracias por inscribirte. Ya estás inscrito en Magia I.
              </p>
              <span className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#EAF3EC] px-3 py-1 text-xs font-semibold text-[#1F7A3D]">
                <span aria-hidden="true">✓</span> Pago confirmado
              </span>

              <a href={groupUrl} target="_blank" rel="noopener noreferrer" className={`${primary} mt-7`}>
                Entrar al grupo privado
              </a>
              <p className="mt-3 max-w-md text-sm leading-relaxed text-[#5E5A54]">
                Aquí recibirás las comunicaciones del curso y los enlaces de Zoom.
              </p>

              <div className="mt-12 w-full max-w-3xl">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#9B3903]">Siguientes pasos</p>
                <ol className="mt-4 grid w-full gap-4 sm:grid-cols-3">
                  {STEPS.map((step, index) => (
                    <li key={step.title} className="rounded-2xl border border-[#E6E0D6] bg-white p-5 text-left">
                      <div className="flex items-center gap-3">
                        <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#F7F2EA] text-[#C74700]">
                          <StepIcon id={index + 1} className="h-5 w-5" />
                        </span>
                        <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#B44100]">
                          Paso {index + 1}
                        </span>
                      </div>
                      <h3 className="mt-3 text-base font-semibold text-[#232322]">{step.title}</h3>
                      <p className="mt-1 text-sm leading-relaxed text-[#5E5A54]">{step.text}</p>
                    </li>
                  ))}
                </ol>
              </div>

              <div className="mt-8 w-full max-w-2xl rounded-xl border border-[#E6E0D6] bg-white/70 px-4 py-3 text-sm text-[#5E5A54]">
                <p>
                  <span className="font-semibold text-[#45403B]">Detalle de tu compra:</span> {planLabel ?? payment?.plan} ·{' '}
                  {formatCOP((payment?.amount_in_cents ?? 0) / 100)}
                </p>
                <p className="mt-1 text-[#6B6862]">
                  Inicia el {startDate} · {timeLabel} · {SCHEDULE_INFO.modality} por {SCHEDULE_INFO.platform} ·{' '}
                  {SCHEDULE_INFO.totalModules} semanas
                </p>
              </div>

              <p className="mt-8 max-w-md text-sm leading-relaxed text-[#5E5A54]">
                Te enviamos la confirmación a tu correo. Si no la ves, revisa la carpeta de spam o promociones y agrega{' '}
                <strong className="font-semibold text-[#45403B]">hola@almasengratitud.com</strong> a tus contactos.
              </p>

              <p className="mt-8 max-w-md text-xs leading-relaxed text-[#8A857D]">
                ¿Quieres una sesión privada de tarot o acompañamiento holístico?{' '}
                <a
                  href={whatsappLink('Hola Felipe, me gustaría agendar una sesión privada de tarot o acompañamiento holístico.')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-[#C74700] underline underline-offset-2"
                >
                  Escríbele a Felipe
                </a>
              </p>
            </>
          ) : isFailed ? (
            <>
              <span className={statusPill}>
                <StatusIcon kind="declined" className="h-7 w-7" />
              </span>
              <p className={`${eyebrow} mt-5`}>Almas en Gratitud</p>
              <h1 className="mt-3 text-4xl font-semibold leading-tight text-[#232322] sm:text-5xl">El pago no se completó</h1>
              <p className="mt-4 max-w-md text-lg leading-relaxed text-[#45403B]">
                El pago no se completó. Puedes intentarlo de nuevo o hablar con Felipe para resolverlo.
              </p>
              {payment && (
                <div className="mt-6 w-full max-w-xs rounded-2xl border border-[#E6E0D6] bg-white p-5 text-left text-sm">
                  <p className="text-[#5E5A54]">
                    Plan: <strong className="text-[#232322]">{planLabel ?? payment.plan}</strong>
                  </p>
                  <p className="mt-1 text-[#5E5A54]">
                    Monto: <strong className="text-[#232322]">{formatCOP(payment.amount_in_cents / 100)}</strong>
                  </p>
                </div>
              )}
              <Link href="/magia-i#inscripcion" className={`${primary} mt-8`}>
                Intentar de nuevo
              </Link>
              <a
                href={whatsappLink('Hola Felipe, tuve un problema con mi pago del curso Magia I.')}
                target="_blank"
                rel="noopener noreferrer"
                className={`${secondary} mt-3`}
              >
                Hablar con Felipe
              </a>
            </>
          ) : payment ? (
            <>
              <span className={statusPill}>
                <StatusIcon kind="pending" className="h-7 w-7" />
              </span>
              <p className={`${eyebrow} mt-5`}>Almas en Gratitud</p>
              <h1 className="mt-3 text-4xl font-semibold leading-tight text-[#232322] sm:text-5xl">Estamos confirmando tu pago</h1>
              <p className="mt-4 max-w-md text-lg leading-relaxed text-[#45403B]">
                Wompi nos notificará el resultado. En cuanto se confirme, recibirás el acceso por correo y podrás entrar al
                grupo privado.
              </p>
              <div className="mt-6 w-full max-w-xs rounded-2xl border border-[#E6E0D6] bg-white p-5 text-left text-sm">
                <p className="text-[#5E5A54]">
                  Plan: <strong className="text-[#232322]">{planLabel ?? payment.plan}</strong>
                </p>
                <p className="mt-1 text-[#5E5A54]">
                  Monto: <strong className="text-[#232322]">{formatCOP(payment.amount_in_cents / 100)}</strong>
                </p>
              </div>
              <a
                href={whatsappLink('Hola Felipe, estoy esperando la confirmación de mi pago del curso Magia I.')}
                target="_blank"
                rel="noopener noreferrer"
                className={`${primary} mt-8`}
              >
                Hablar con Felipe
              </a>
            </>
          ) : (
            <>
              <span className={statusPill}>
                <StatusIcon kind="notfound" className="h-7 w-7" />
              </span>
              <p className={`${eyebrow} mt-5`}>Almas en Gratitud</p>
              <h1 className="mt-3 text-4xl font-semibold leading-tight text-[#232322] sm:text-5xl">No encontramos tu pago</h1>
              <p className="mt-4 max-w-md text-lg leading-relaxed text-[#45403B]">
                No pudimos identificar esta compra. Si ya pagaste, escríbele a Felipe y lo revisamos.
              </p>
              <Link href="/magia-i" className={`${primary} mt-8`}>
                Volver al curso
              </Link>
              <a
                href={whatsappLink('Hola Felipe, no encuentro mi pago del curso Magia I.')}
                target="_blank"
                rel="noopener noreferrer"
                className={`${secondary} mt-3`}
              >
                Hablar con Felipe
              </a>
            </>
          )}
        </div>

        <footer className="px-6 pb-8 text-center">
          <p className="text-[12px] text-[#6B6862]">
            © {YEAR} Almas en Gratitud. All Rights Reserved. | Built by{' '}
            <a
              href="https://svgvisual.com"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-[#C74700] transition hover:brightness-110"
            >
              SVG
            </a>
          </p>
        </footer>
      </main>
    </div>
  );
}
