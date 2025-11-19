import { NextRequest } from 'next/server';
import { fetchResearchItems } from '../../../lib/rss';

export const dynamic = 'force-dynamic';

export async function GET(_req: NextRequest) {
  try {
    const items = await fetchResearchItems();
    return new Response(JSON.stringify({ count: items.length, items }, null, 2), {
      status: 200,
      headers: { 'Content-Type': 'application/json' }
    });
  } catch (e: any) {
    return new Response(JSON.stringify({ error: e.message || 'failed' }), { status: 500 });
  }
}
