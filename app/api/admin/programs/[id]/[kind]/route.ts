import { getSession } from '@/lib/almas/session';
import { programsRepository } from '@/lib/programs';
import { createProgramHandlers } from '@/lib/programs-api';
export const dynamic = 'force-dynamic';
export const runtime = 'nodejs';
const handlers = createProgramHandlers({ session: getSession, repository: programsRepository });
export async function POST(request: Request, context: { params: Promise<{ id: string; kind: string }> }) {
  const { id, kind } = await context.params;
  if (kind !== 'enrollments' && kind !== 'interests') return Response.json({ error: 'Ruta no encontrada.' }, { status: 404 });
  return handlers.addRecord(request, id, kind);
}
