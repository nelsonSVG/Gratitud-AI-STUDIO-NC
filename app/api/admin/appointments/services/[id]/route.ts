import { getSession } from '@/lib/almas/session';
import { appointmentsRepository } from '@/lib/appointments-repository';
import { createAppointmentAdminHandlers } from '@/lib/appointments-api';

export const dynamic = 'force-dynamic';
export const runtime = 'nodejs';

const handlers = createAppointmentAdminHandlers({
  session: getSession,
  repository: appointmentsRepository,
});

type Context = { params: Promise<{ id: string }> };

export async function PATCH(request: Request, context: Context) {
  return handlers.updateService(request, (await context.params).id);
}
