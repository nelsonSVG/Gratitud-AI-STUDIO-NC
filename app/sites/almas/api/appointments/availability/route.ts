import { appointmentsRepository } from '@/lib/appointments-repository';
import { createAppointmentPublicHandlers } from '@/lib/appointments-api';

export const dynamic = 'force-dynamic';
export const runtime = 'nodejs';

const handlers = createAppointmentPublicHandlers({
  repository: appointmentsRepository,
});

export async function GET(request: Request) {
  return handlers.availability(request);
}
