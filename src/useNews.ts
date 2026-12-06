import AsyncStorage from '@react-native-async-storage/async-storage';
import { useCallback, useEffect, useState } from 'react';
import { NEWS_FEED_URL } from './config';
import type { NewsFeed } from './types';

const CACHE_KEY = 'news-cache:v1';

type State = {
  feed: NewsFeed | null;
  loading: boolean;
  error: boolean;
};

/**
 * Shows the last downloaded news straight away (so it works offline),
 * then fetches the latest in the background.
 */
export function useNews() {
  const [state, setState] = useState<State>({ feed: null, loading: true, error: false });

  const refresh = useCallback(async () => {
    setState((s) => ({ ...s, loading: true, error: false }));
    try {
      const res = await fetch(`${NEWS_FEED_URL}?t=${Date.now()}`);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const feed = (await res.json()) as NewsFeed;
      if (!Array.isArray(feed.stories)) throw new Error('Bad feed');
      setState({ feed, loading: false, error: false });
      AsyncStorage.setItem(CACHE_KEY, JSON.stringify(feed)).catch(() => {});
    } catch {
      setState((s) => ({ ...s, loading: false, error: true }));
    }
  }, []);

  useEffect(() => {
    AsyncStorage.getItem(CACHE_KEY)
      .then((raw) => {
        if (raw) setState((s) => (s.feed ? s : { ...s, feed: JSON.parse(raw) }));
      })
      .catch(() => {})
      .finally(refresh);
  }, [refresh]);

  return { ...state, refresh };
}
