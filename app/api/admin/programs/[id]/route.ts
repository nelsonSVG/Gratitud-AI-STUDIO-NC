import { getSession } from '@/lib/almas/session';
import { programsRepository } from '@/lib/programs';
import { createProgramHandlers } from '@/lib/programs-api';
export const dynamic = 'force-dynamic';
export const runtime = 'nodejs';
const handlers = createProgramHandlers({ session: getSession, repository: programsRepository });
type Context = { params: Promise<{ id: string }> };
export async function GET(_request: Request, context: Context) { return handlers.get((await context.params).id); }
export async function PUT(request: Request, context: Context) { return handlers.update(request, (await context.params).id); }
