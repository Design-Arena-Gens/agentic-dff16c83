import { NextRequest } from 'next/server';
import { fetchResearchItems } from '../../../lib/rss';
import { generatePost } from '../../../lib/generate';
import { publishToBuffer } from '../../../lib/buffer';
import { truncate } from '../../../lib/strings';

export const dynamic = 'force-dynamic';

export async function POST(req: NextRequest) {
  try {
    const runSecret = process.env.RUN_SECRET;
    const headerSecret = req.headers.get('x-run-secret');
    if (runSecret && headerSecret !== runSecret) {
      return new Response(JSON.stringify({ error: 'Unauthorized' }), { status: 401 });
    }

    const items = await fetchResearchItems();
    if (!items.length) {
      return Response.json({ ok: true, published: [], note: 'No items found' });
    }

    const top = items.slice(0, 3);

    const profileId = process.env.BUFFER_PROFILE_ID || '';
    const published: any[] = [];

    for (const item of top) {
      const post = await generatePost(item);
      const imageUrl = buildOgUrl({ title: truncate(post.headline, 120), source: item.source });

      if (!profileId) {
        published.push({ skipped: true, reason: 'Missing BUFFER_PROFILE_ID', preview: { post, imageUrl } });
        continue;
      }

      const result = await publishToBuffer({
        text: post.text,
        imageUrl,
        profileId,
        now: true
      });

      published.push({ item, post, imageUrl, result });
      // Gentle pacing
      await new Promise((r) => setTimeout(r, 800));
    }

    return Response.json({ ok: true, count: top.length, published });
  } catch (e: any) {
    return new Response(JSON.stringify({ error: e.message || 'failed' }), { status: 500 });
  }
}

function buildOgUrl({ title, source }: { title: string; source: string }) {
  const q = new URLSearchParams({ title, source }).toString();
  return `${process.env.NEXT_PUBLIC_BASE_URL || ''}/api/og-image?${q}`;
}
