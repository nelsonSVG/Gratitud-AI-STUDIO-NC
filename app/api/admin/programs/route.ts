import { getSession } from '@/lib/almas/session';
import { programsRepository } from '@/lib/programs';
import { createProgramHandlers } from '@/lib/programs-api';
export const dynamic = 'force-dynamic';
export const runtime = 'nodejs';
const handlers = createProgramHandlers({ session: getSession, repository: programsRepository });
export async function GET() { return handlers.list(); }
export async function POST(request: Request) { return handlers.create(request); }
