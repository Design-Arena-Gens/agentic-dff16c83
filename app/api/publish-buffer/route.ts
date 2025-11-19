import { NextRequest } from 'next/server';
import { z } from 'zod';
import { publishToBuffer } from '../../../lib/buffer';

const Schema = z.object({
  text: z.string(),
  imageUrl: z.string().url().optional(),
  profileId: z.string()
});

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { text, imageUrl, profileId } = Schema.parse(body);
    const result = await publishToBuffer({ text, imageUrl, profileId, now: true });
    return Response.json(result, { status: result.ok ? 200 : 400 });
  } catch (e: any) {
    return Response.json({ ok: false, error: e.message || 'invalid' }, { status: 400 });
  }
}
