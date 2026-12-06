import AsyncStorage from '@react-native-async-storage/async-storage';
import { useCallback, useEffect, useState } from 'react';
import type { DayEvent } from './types';

const CACHE_KEY = 'on-this-day:v1';
const MONTHS = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
];

/** Wikipedia's free "On this day" feed. No key or account needed. */
function feedUrl(d: Date) {
  const mm = String(d.getMonth() + 1).padStart(2, '0');
  const dd = String(d.getDate()).padStart(2, '0');
  return `https://en.wikipedia.org/api/rest_v1/feed/onthisday/events/${mm}/${dd}`;
}

function dayKey(d: Date) {
  return `${d.getMonth() + 1}-${d.getDate()}`;
}

type RawPage = {
  title?: string;
  titles?: { normalized?: string };
  extract?: string;
  content_urls?: { mobile?: { page?: string }; desktop?: { page?: string } };
};
type RawEvent = { text?: string; year?: number; pages?: RawPage[] };

/** Turn the API response into events. Skips anything that looks malformed. */
export function parseEvents(json: unknown, d: Date): DayEvent[] {
  const events = (json as { events?: RawEvent[] })?.events;
  if (!Array.isArray(events)) return [];
  const date = `${MONTHS[d.getMonth()]} ${d.getDate()}`;

  return events
    .filter((e) => typeof e.text === 'string' && typeof e.year === 'number')
    .map((e, i) => {
      const page = e.pages?.find((p) => p.extract);
      const url = page?.content_urls?.mobile?.page ?? page?.content_urls?.desktop?.page;
      return {
        id: `${dayKey(d)}-${e.year}-${i}`,
        date,
        year: e.year!,
        text: e.text!,
        article:
          page && url
            ? { title: page.titles?.normalized ?? page.title ?? '', extract: page.extract!, url }
            : undefined,
      };
    });
}

type Cache = { day: string; events: DayEvent[] };

/**
 * Today's events. Shows the cached copy straight away if it's from today,
 * then downloads a fresh one.
 */
export function useOnThisDay() {
  const [events, setEvents] = useState<DayEvent[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  const load = useCallback(async () => {
    const today = new Date();
    setLoading(true);
    setError(false);
    try {
      const res = await fetch(feedUrl(today), { headers: { Accept: 'application/json' } });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const parsed = parseEvents(await res.json(), today);
      if (parsed.length === 0) throw new Error('No events');
      setEvents(parsed);
      const cache: Cache = { day: dayKey(today), events: parsed };
      AsyncStorage.setItem(CACHE_KEY, JSON.stringify(cache)).catch(() => {});
    } catch {
      setError(true);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    AsyncStorage.getItem(CACHE_KEY)
      .then((raw) => {
        const cache: Cache | null = raw ? JSON.parse(raw) : null;
        if (cache && cache.day === dayKey(new Date())) setEvents(cache.events);
      })
      .catch(() => {})
      .finally(load);
  }, [load]);

  return { events, loading, error, reload: load };
}
