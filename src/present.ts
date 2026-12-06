import { ERA_COLORS, wikiUrl } from './data/facts';
import type { FeedItem, NewsCategory } from './types';

export const NEWS_LABELS: Record<NewsCategory, string> = {
  conflict: 'Conflict',
  politics: 'Politics',
  fun: 'Fun & interesting',
  world: 'Headline',
};

export const NEWS_COLORS: Record<NewsCategory, string> = {
  conflict: '#7A2E2E',
  politics: '#3B3F8C',
  fun: '#2E6B4E',
  world: '#3A3A3A',
};

export type Presented = {
  color: string;
  tag: string;
  meta: string;
  title: string;
  body: string;
  talkingPoint?: string;
  /** Extra sections shown in the "Explain more" sheet. */
  sections: { heading: string; text: string }[];
  links: { label: string; url: string }[];
  shareText: string;
};

export function timeAgo(iso: string, now = Date.now()): string {
  const mins = Math.max(0, Math.round((now - Date.parse(iso)) / 60000));
  if (mins < 60) return `${mins || 1} min ago`;
  const hours = Math.round(mins / 60);
  if (hours < 24) return `${hours} h ago`;
  const days = Math.round(hours / 24);
  return days === 1 ? 'yesterday' : `${days} days ago`;
}

export function present(item: FeedItem): Presented {
  if (item.kind === 'news') {
    const s = item.story;
    const links = s.sources.map((src) => ({ label: `Read on ${src.name}`, url: src.url }));
    return {
      color: NEWS_COLORS[s.category] ?? NEWS_COLORS.world,
      tag: `NEWS · ${NEWS_LABELS[s.category] ?? 'Headline'}`.toUpperCase(),
      meta: timeAgo(s.publishedAt),
      title: s.headline,
      body: s.simple,
      talkingPoint: s.talkingPoint || undefined,
      sections: [
        { heading: 'What happened', text: s.simple },
        { heading: 'The backstory', text: s.background },
        { heading: 'Why it matters', text: s.whyItMatters },
      ].filter((x) => x.text),
      links,
      shareText: `${s.headline}\n\n${s.simple}${links[0] ? `\n\n${links[0].url}` : ''}`,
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
