import {NextResponse} from 'next/server';
import {database} from '@/lib/almas/db';
import {parseAnalyticsEvent} from '@/lib/almas/own-analytics';

export const runtime = 'nodejs';

// Best-effort per-instance ceiling, not a distributed abuse protection mechanism.
let windowStart = 0;
let requests = 0;
export async function POST(request: Request) {
  const now = Date.now();
  if (now - windowStart >= 60_000) { windowStart = now; requests = 0; }
  if (++requests > 120) return NextResponse.json({ok: false}, {status: 429});
  if (Number(request.headers.get('content-length') ?? 0) > 512) return NextResponse.json({ok: false}, {status: 413});
  let input: unknown;
  try {
    const reader = request.body?.getReader();
    if (!reader) return NextResponse.json({ok: false}, {status: 400});
    const chunks: Uint8Array[] = [];
    let size = 0;
    while (true) {
      const {done, value} = await reader.read();
      if (done) break;
      size += value.byteLength;
      if (size > 512) { await reader.cancel(); return NextResponse.json({ok: false}, {status: 413}); }
      chunks.push(value);
    }
    input = JSON.parse(Buffer.concat(chunks).toString('utf8'));
  } catch {
    return NextResponse.json({ok: false}, {status: 400});
  }
  const event = parseAnalyticsEvent(input);
  if (!event) return NextResponse.json({ok: false}, {status: 400});
  try {
    await database().query('insert into analytics_events (kind, path) values ($1,$2)', [event.event, event.path]);
  } catch {
    console.error('Analytics event persistence failed');
    return NextResponse.json({ok: false}, {status: 503});
  }
  return NextResponse.json({ok: true});
}
