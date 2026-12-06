import { Era, ERA_COLORS, wikiUrl } from './data/facts';
import type { FeedItem } from './types';

export type Presented = {
  color: string;
  tag: string;
  meta: string;
  title: string;
  body: string;
  talkingPoint?: string;
  /** Sections shown in the "Explain more" sheet. */
  sections: { heading: string; text: string }[];
  links: { label: string; url: string }[];
  shareText: string;
};

/** Which era a year belongs to (negative years are BC). */
export function eraOf(year: number): Era {
  if (year < 500) return 'Ancient';
  if (year < 1450) return 'Medieval';
  if (year < 1600) return 'Renaissance';
  if (year < 1815) return 'Early Modern';
  if (year < 1945) return 'Modern';
  return 'Contemporary';
}

export function formatYear(year: number): string {
  return year < 0 ? `${-year} BC` : String(year);
}

export function present(item: FeedItem): Presented {
  if (item.kind === 'today') {
    const e = item.event;
    const era = eraOf(e.year);
    const yearsAgo = new Date().getFullYear() - e.year;
    return {
      color: ERA_COLORS[era],
      tag: `ON THIS DAY · ${e.date}`.toUpperCase(),
      meta: `${formatYear(e.year)} · ${yearsAgo} years ago`,
      title: e.article?.title || e.text,
      // Without an article title, the event text is already the title.
      body: e.article?.title ? e.text : '',
      sections: [
        { heading: 'What happened', text: e.text },
        ...(e.article ? [{ heading: `About ${e.article.title}`, text: e.article.extract }] : []),
      ],
      links: e.article ? [{ label: 'Read more on Wikipedia', url: e.article.url }] : [],
      shareText: `On this day in ${formatYear(e.year)}: ${e.text}${e.article ? `\n\n${e.article.url}` : ''}`,
    };
  }
  const f = item.fact;
  return {
    color: ERA_COLORS[f.era],
    tag: `HISTORY · ${f.era}`.toUpperCase(),
    meta: f.year,
    title: f.title,
    body: f.body,
    talkingPoint: f.talkingPoint,
    sections: [
      { heading: 'The story', text: f.body },
      ...(f.more ? [{ heading: 'Explain more', text: f.more }] : []),
    ],
    links: [{ label: 'Read more on Wikipedia', url: wikiUrl(f) }],
    shareText: `${f.year}: ${f.title}\n\n${f.body}\n\n${wikiUrl(f)}`,
  };
}
