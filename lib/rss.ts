import Parser from 'rss-parser';
import { ResearchItem } from './types';
import { dedupeBy, normalizeWhitespace } from './strings';

const parser = new Parser({ timeout: 15000 });

// A curated list of India-focused cyber/digital fraud related RSS feeds
const SOURCES: { name: string; url: string }[] = [
  { name: 'CERT-In Advisories', url: 'https://www.cert-in.org.in/s2cMainServlet?pageid=PUBADVSRSS' },
  { name: 'RBI Press Releases', url: 'https://rbi.org.in/Scripts/BS_PressReleaseDisplay.aspx?prid=0' }, // not an RSS; kept for future
  { name: 'PIB Home', url: 'https://pib.gov.in/PressReleseRss.aspx' },
  { name: 'The Hindu - National', url: 'https://www.thehindu.com/news/national/feeder/default.rss' },
  { name: 'Indian Express - Technology', url: 'https://indianexpress.com/section/technology/feed/' },
  { name: 'Economic Times - Tech', url: 'https://economictimes.indiatimes.com/tech/rss.cms' },
  { name: 'ET Government', url: 'https://government.economictimes.indiatimes.com/rss/tech' },
  { name: 'Cybercrime.gov.in News', url: 'https://cybercrime.gov.in/Webform/syndication_feed.aspx' },
];

const KEYWORDS = [
  'digital fraud', 'cyber fraud', 'online scam', 'phishing', 'upi scam', 'kyc fraud', 'otp', 'aadhaar', 'upi', 'banking fraud', 'loan app', 'deepfake', 'investment scam', 'whatsapp scam', 'instagram scam', 'job scam', 'sextortion', 'ponzi', 'ransomware', 'malware'
];

export async function fetchResearchItems(): Promise<ResearchItem[]> {
  const results: ResearchItem[] = [];

  await Promise.all(
    SOURCES.map(async (src) => {
      try {
        const feed = await parser.parseURL(src.url);
        for (const item of feed.items || []) {
          const title = normalizeWhitespace(item.title || '');
          const summary = normalizeWhitespace(item.contentSnippet || item['content:encodedSnippet'] || item.content || '');
          const link = item.link || '';
          const publishedAt = item.isoDate || item.pubDate;
          const text = `${title} ${summary}`.toLowerCase();
          const hasKeyword = KEYWORDS.some((kw) => text.includes(kw));
          if (!title || !link || !hasKeyword) continue;
          results.push({ title, link, source: src.name, publishedAt, excerpt: summary });
        }
      } catch {
        // ignore source errors to be resilient
      }
    })
  );

  const unique = dedupeBy(results, (r) => r.link);
  // Prefer newer items if available (isoDate sorts lexicographically fine for ISO; fallback to original order)
  unique.sort((a, b) => (b.publishedAt || '').localeCompare(a.publishedAt || ''));
  return unique.slice(0, 20);
}
