import { getSession } from '@/lib/almas/session';
import { eventsRepository } from '@/lib/events';
import { createEventHandlers } from '@/lib/events-api';

export const dynamic = 'force-dynamic';
export const runtime = 'nodejs';
const handlers = createEventHandlers({ session: getSession, repository: eventsRepository });
type Context = { params: Promise<{ id: string }> };
export async function GET(_request: Request, context: Context) { return handlers.get((await context.params).id); }
export async function PATCH(request: Request, context: Context) { return handlers.update(request, (await context.params).id); }
