import { getSession } from '@/lib/almas/session';
import { appointmentsRepository } from '@/lib/appointments-repository';
import { createAppointmentAdminHandlers } from '@/lib/appointments-api';

export const dynamic = 'force-dynamic';
export const runtime = 'nodejs';

const handlers = createAppointmentAdminHandlers({
  session: getSession,
  repository: appointmentsRepository,
});

export async function POST(request: Request) {
  return handlers.createService(request);
}
