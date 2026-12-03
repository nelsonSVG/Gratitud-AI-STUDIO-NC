import {getSession} from '@/lib/almas/session';
import TestWelcomeForm from '@/components/almas/magia/TestWelcomeForm';

export const dynamic = 'force-dynamic';

export default async function AdminPruebaBienvenida() {
  const user = await getSession();
  const allowed = !!user && ['owner', 'admin', 'docente'].includes(user.role);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold">Prueba de bienvenida</h1>
        <p className="mt-1 text-sm text-[#5A554E]">
          Envía la experiencia de bienvenida a un correo que elijas para revisarla sin crear ventas ni registrar alumnos.
        </p>
      </div>

      {allowed ? (
        <TestWelcomeForm />
      ) : (
        <p className="rounded-xl border border-[#E6D6C8] bg-[#FBF4EC] p-4 text-sm text-[#7A4A1E]">
          Solo propietario, administrador o docente pueden usar esta vista.
        </p>
      )}

      <div className="rounded-xl border border-[#E6E0D6] bg-white p-5 text-sm text-[#5A554E]">
        <h2 className="text-base font-semibold text-[#232322]">Qué hace y qué no hace</h2>
        <ul className="mt-2 list-disc space-y-1 pl-5">
          <li>Envía un correo marcado como <strong>prueba</strong> al destinatario que escribas.</li>
          <li>Puede incluir el enlace real del grupo solo si lo autorizas en el formulario.</li>
          <li><strong>No</strong> crea ventas, inscripciones ni alumnos, y <strong>no</strong> suma métricas.</li>
          <li>El enlace de la página vence a los 7 días y la página indica que es una vista de prueba.</li>
          <li>Quien reciba el enlace puede compartirlo; la revocación solo desde WhatsApp aplica al grupo.</li>
        </ul>
      </div>
    </div>
  );
}
