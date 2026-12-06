import { XMLParser } from 'fast-xml-parser';

export type Headline = {
  source: string;
  title: string;
  summary: string;
  link: string;
  publishedAt: string;
};

export const FEEDS: { source: string; url: string }[] = [
  { source: 'BBC News', url: 'https://feeds.bbci.co.uk/news/world/rss.xml' },
  { source: 'BBC News', url: 'https://feeds.bbci.co.uk/news/science_and_environment/rss.xml' },
  { source: 'NPR', url: 'https://feeds.npr.org/1004/rss.xml' },
  { source: 'NPR', url: 'https://feeds.npr.org/1014/rss.xml' },
  { source: 'Al Jazeera', url: 'https://www.aljazeera.com/xml/rss/all.xml' },
  { source: 'The Guardian', url: 'https://www.theguardian.com/world/rss' },
  { source: 'The Guardian', url: 'https://www.theguardian.com/science/rss' },
];

const MAX_AGE_HOURS = 36;
const PER_FEED = 25;

function stripHtml(s: string): string {
  return s
    .replace(/<[^>]*>/g, ' ')
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/\s+/g, ' ')
    .trim();
}

function text(v: unknown): string {
  if (v == null) return '';
  if (typeof v === 'string' || typeof v === 'number') return String(v);
  if (typeof v === 'object' && '#text' in (v as object)) return String((v as { '#text': unknown })['#text']);
  return '';
}

/** Parse an RSS 2.0 document into headlines. Exported for tests. */
export function parseRss(xml: string, source: string, now = Date.now()): Headline[] {
  const doc = new XMLParser({ ignoreAttributes: true }).parse(xml);
  const raw = doc?.rss?.channel?.item ?? [];
  const items: unknown[] = Array.isArray(raw) ? raw : [raw];
  const cutoff = now - MAX_AGE_HOURS * 3600_000;

  return items
    .map((it) => it as Record<string, unknown>)
    .map((it) => {
      const date = new Date(text(it.pubDate));
      return {
        source,
        title: stripHtml(text(it.title)),
        summary: stripHtml(text(it.description)).slice(0, 400),
        link: text(it.link).trim(),
        publishedAt: isNaN(date.getTime()) ? new Date(now).toISOString() : date.toISOString(),
      };
    })
    .filter((h) => h.title && h.link.startsWith('https://') && Date.parse(h.publishedAt) >= cutoff)
    .slice(0, PER_FEED);
}

export async function fetchHeadlines(): Promise<Headline[]> {
  const results = await Promise.allSettled(
    FEEDS.map(async (f) => {
      const res = await fetch(f.url, {
        headers: { 'User-Agent': 'HistoryScrolling-feed/1.0' },
        signal: AbortSignal.timeout(20_000),
      });
      if (!res.ok) throw new Error(`${f.url}: HTTP ${res.status}`);
      return parseRss(await res.text(), f.source);
    }),
  );

  const all: Headline[] = [];
  const seen = new Set<string>();
  for (const r of results) {
    if (r.status === 'rejected') {
      console.warn(`Skipping feed: ${r.reason}`);
      continue;
    }
    for (const h of r.value) {
      const key = h.title.toLowerCase();
      if (!seen.has(key)) {
        seen.add(key);
        all.push(h);
      }
    }
  }
  return all.sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
}
