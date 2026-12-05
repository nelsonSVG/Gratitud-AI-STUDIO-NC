import { getSession } from '@/lib/almas/session';
import { eventsRepository } from '@/lib/events';
import { createEventHandlers } from '@/lib/events-api';

export const dynamic = 'force-dynamic';
export const runtime = 'nodejs';
const handlers = createEventHandlers({ session: getSession, repository: eventsRepository });
export async function GET() { return handlers.list(); }
export async function POST(request: Request) { return handlers.create(request); }
