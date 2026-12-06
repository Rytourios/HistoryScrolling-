import type { HistoryFact } from './data/facts';

/** An event from Wikipedia's free "On this day" feed. */
export type DayEvent = {
  id: string;
  /** Month and day it happened, e.g. "December 6". */
  date: string;
  year: number;
  text: string;
  /** The main Wikipedia article about the event, if any. */
  article?: { title: string; extract: string; url: string };
};

export type FeedItem =
  | { kind: 'history'; fact: HistoryFact }
  | { kind: 'today'; event: DayEvent };

export function itemKey(item: FeedItem): string {
  return item.kind === 'history' ? `history:${item.fact.id}` : `today:${item.event.id}`;
}
