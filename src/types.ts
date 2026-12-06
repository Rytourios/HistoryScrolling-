import type { HistoryFact } from './data/facts';

export type NewsCategory = 'conflict' | 'politics' | 'fun' | 'world';

/** One story from feed/news.json (written by pipeline/src/build-feed.ts). */
export type NewsStory = {
  id: string;
  category: NewsCategory;
  headline: string;
  simple: string;
  background: string;
  whyItMatters: string;
  talkingPoint: string;
  sources: { name: string; url: string }[];
  publishedAt: string;
};

export type NewsFeed = { generatedAt: string | null; stories: NewsStory[] };

export type FeedItem =
  | { kind: 'news'; story: NewsStory }
  | { kind: 'history'; fact: HistoryFact };

export function itemKey(item: FeedItem): string {
  return item.kind === 'news' ? `news:${item.story.id}` : `history:${item.fact.id}`;
}
