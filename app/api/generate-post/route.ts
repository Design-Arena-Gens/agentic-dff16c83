import { NextRequest } from 'next/server';
import { z } from 'zod';
import { generatePost } from '../../../lib/generate';

const Schema = z.object({
  title: z.string(),
  link: z.string().url(),
  source: z.string(),
  publishedAt: z.string().optional(),
  excerpt: z.string().optional()
});

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const item = Schema.parse(body);
    const post = await generatePost(item);
    return Response.json(post);
  } catch (e: any) {
    return Response.json({ error: e.message || 'invalid' }, { status: 400 });
  }
}
