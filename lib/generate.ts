import { GeneratedPost, ResearchItem } from './types';
import { normalizeWhitespace, truncate } from './strings';

// Optional OpenAI-backed generation with graceful fallback
export async function generatePost(item: ResearchItem): Promise<GeneratedPost> {
  const base: GeneratedPost = {
    headline: truncate(item.title, 92),
    text: fallbackGenerate(item),
    tags: ['#DigitalFraud', '#CyberSafety', '#India']
  };

  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) return base;

  try {
    const { OpenAI } = await import('openai');
    const client = new OpenAI({ apiKey });
    const prompt = `You are a concise social media content writer. Create a single compelling LinkedIn/Twitter-ready post (max 240 words) summarizing this Indian digital fraud news with 3 actionable tips and 3-6 relevant hashtags. Avoid hype, be clear, cite the source link at the end.\n\nTITLE: ${item.title}\nSOURCE: ${item.source}\nLINK: ${item.link}\nSUMMARY: ${item.excerpt || ''}`;
    const completion = await client.chat.completions.create({
      model: 'gpt-4o-mini',
      messages: [
        { role: 'system', content: 'Write crisp, factual, helpful security awareness posts.' },
        { role: 'user', content: prompt }
      ],
      temperature: 0.6,
      max_tokens: 400
    });
    const content = normalizeWhitespace(completion.choices[0]?.message?.content || base.text);

    return {
      headline: truncate(item.title, 92),
      text: content,
      tags: ['#DigitalFraud', '#CyberSafety', '#India']
    };
  } catch {
    return base;
  }
}

function fallbackGenerate(item: ResearchItem): string {
  const summary = item.excerpt ? truncate(item.excerpt, 300) : '';
  const tips = [
    'Verify unknown links and caller identity',
    'Never share OTPs or KYC details on chat',
    'Use UPI limits and SMS alerts'
  ];
  const hashtags = ['#DigitalFraud', '#CyberSafety', '#India', '#StaySafeOnline'];
  return [
    `${item.title}`,
    summary && `\n${summary}`,
    `\nKey tips:`,
    ...tips.map((t, i) => `${i + 1}. ${t}`),
    `\nSource: ${item.link}`,
    `\n${hashtags.join(' ')}`
  ].filter(Boolean).join('\n');
}
