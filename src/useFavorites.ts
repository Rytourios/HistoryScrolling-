import AsyncStorage from '@react-native-async-storage/async-storage';
import { useCallback, useEffect, useState } from 'react';
import { ALL_HISTORY } from './data/history';
import { FeedItem, itemKey } from './types';

const KEY = 'saved:v2';
const OLD_KEY = 'favorites:v1';

/**
 * Saved cards, kept on the device. Whole items are stored (not just ids)
 * because news stories disappear from the feed after a day or two.
 */
export function useFavorites() {
  const [items, setItems] = useState<FeedItem[]>([]);

  useEffect(() => {
    (async () => {
      const raw = await AsyncStorage.getItem(KEY);
      if (raw) return setItems(JSON.parse(raw));
      // Move favorites saved by the first version of the app.
      const old = await AsyncStorage.getItem(OLD_KEY);
      if (old) {
        const ids: string[] = JSON.parse(old);
        const migrated: FeedItem[] = ids.flatMap((id) => {
          const fact = ALL_HISTORY.find((f) => f.id === id);
          return fact ? [{ kind: 'history' as const, fact }] : [];
        });
        setItems(migrated);
        await AsyncStorage.setItem(KEY, JSON.stringify(migrated));
      }
    })().catch(() => {});
  }, []);

  const toggle = useCallback((item: FeedItem) => {
    setItems((prev) => {
      const key = itemKey(item);
      const next = prev.some((i) => itemKey(i) === key)
        ? prev.filter((i) => itemKey(i) !== key)
        : [item, ...prev];
      AsyncStorage.setItem(KEY, JSON.stringify(next)).catch(() => {});
      return next;
    });
  }, []);

  const has = useCallback(
    (item: FeedItem) => items.some((i) => itemKey(i) === itemKey(item)),
    [items],
  );

  return { items, toggle, has };
}
