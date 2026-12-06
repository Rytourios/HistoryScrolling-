import { useMemo, useRef, useState } from 'react';
import {
  FlatList,
  Pressable,
  RefreshControl,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { FactCard } from '../components/FactCard';
import { Era, ERAS } from '../data/facts';
import { ALL_HISTORY } from '../data/history';
import { eraOf } from '../present';
import { DayEvent, FeedItem, itemKey } from '../types';

type Filter = 'For You' | 'On This Day' | 'Stories' | Era;
const FILTERS: Filter[] = ['For You', 'On This Day', 'Stories', ...ERAS];

function shuffle<T>(items: T[]): T[] {
  const a = [...items];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/** Take one item from each list in turn until all are used up. */
function interleave(...lists: FeedItem[][]): FeedItem[] {
  const out: FeedItem[] = [];
  const max = Math.max(0, ...lists.map((l) => l.length));
  for (let i = 0; i < max; i++) for (const l of lists) if (l[i]) out.push(l[i]);
  return out;
}

type Props = {
  today: DayEvent[];
  todayLoading: boolean;
  todayError: boolean;
  onReloadToday: () => void;
  isSaved: (item: FeedItem) => boolean;
  onToggleSave: (item: FeedItem) => void;
  onOpen: (item: FeedItem) => void;
};

export function FeedScreen(props: Props) {
  const insets = useSafeAreaInsets();
  const [height, setHeight] = useState(0);
  const [filter, setFilter] = useState<Filter>('For You');
  const listRef = useRef<FlatList<FeedItem>>(null);

  // Shuffled once per launch so the feed feels fresh.
  const { stories, quick } = useMemo(() => {
    const toItem = (fact: (typeof ALL_HISTORY)[number]): FeedItem => ({ kind: 'history', fact });
    return {
      stories: shuffle(ALL_HISTORY.filter((f) => f.talkingPoint)).map(toItem),
      quick: shuffle(ALL_HISTORY.filter((f) => !f.talkingPoint)).map(toItem),
    };
  }, []);

  // Wikipedia lists events oldest first; shuffle them too.
  const today = useMemo<FeedItem[]>(
    () => shuffle(props.today).map((event) => ({ kind: 'today', event })),
    [props.today],
  );

  const data = useMemo<FeedItem[]>(() => {
    if (filter === 'For You') return interleave(stories, today, quick);
    if (filter === 'On This Day') return today;
    if (filter === 'Stories') return stories;
    const inEra = (i: FeedItem) =>
      i.kind === 'history' ? i.fact.era === filter : eraOf(i.event.year) === filter;
    return interleave(stories.filter(inEra), quick.filter(inEra), today.filter(inEra));
  }, [filter, stories, quick, today]);

  const pick = (f: Filter) => {
    setFilter(f);
    listRef.current?.scrollToOffset({ offset: 0, animated: false });
  };

  return (
    <View style={styles.root} onLayout={(e) => setHeight(e.nativeEvent.layout.height)}>
      {height > 0 && (
        <FlatList
          ref={listRef}
          data={data}
          keyExtractor={itemKey}
          renderItem={({ item }) => (
            <FactCard
              item={item}
              height={height}
              topInset={insets.top}
              saved={props.isSaved(item)}
              onToggleSave={() => props.onToggleSave(item)}
              onOpen={() => props.onOpen(item)}
            />
          )}
          ListEmptyComponent={
            <View style={[styles.empty, { height }]}>
              <Text style={styles.emptyTitle}>
                {props.todayLoading ? 'Looking up today in history…' : 'Nothing here yet'}
              </Text>
              {!props.todayLoading && (
                <>
                  <Text style={styles.emptyText}>
                    {props.todayError
                      ? "Couldn't reach Wikipedia. Check your connection."
                      : 'Try another filter.'}
                  </Text>
                  {props.todayError && (
                    <Pressable onPress={props.onReloadToday} style={styles.retry}>
                      <Text style={styles.retryText}>Try again</Text>
                    </Pressable>
                  )}
                </>
              )}
            </View>
          }
          refreshControl={
            <RefreshControl
              refreshing={false}
              onRefresh={props.onReloadToday}
              tintColor="#fff"
              progressViewOffset={insets.top + 50}
            />
          }
          pagingEnabled
          snapToInterval={height}
          snapToAlignment="start"
          decelerationRate="fast"
          disableIntervalMomentum
          showsVerticalScrollIndicator={false}
          getItemLayout={(_, index) => ({ length: height, offset: height * index, index })}
          windowSize={5}
        />
      )}

      <View style={[styles.chipsBar, { paddingTop: insets.top + 8 }]} pointerEvents="box-none">
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.chips}
        >
          {FILTERS.map((f) => (
            <Pressable
              key={f}
              onPress={() => pick(f)}
              style={[styles.chip, filter === f && styles.chipActive]}
              accessibilityRole="button"
              accessibilityState={{ selected: filter === f }}
            >
              <Text style={[styles.chipText, filter === f && styles.chipTextActive]}>{f}</Text>
            </Pressable>
          ))}
        </ScrollView>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: '#111' },
  chipsBar: { position: 'absolute', top: 0, left: 0, right: 0 },
  chips: { paddingHorizontal: 12, gap: 8 },
  chip: {
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: 18,
    backgroundColor: 'rgba(0,0,0,0.35)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.35)',
  },
  chipActive: { backgroundColor: '#fff', borderColor: '#fff' },
  chipText: { color: '#fff', fontSize: 14, fontWeight: '600' },
  chipTextActive: { color: '#111' },
  empty: { justifyContent: 'center', alignItems: 'center', padding: 32 },
  emptyTitle: { color: '#fff', fontSize: 22, fontWeight: '800', textAlign: 'center' },
  emptyText: {
    color: 'rgba(255,255,255,0.65)',
    fontSize: 16,
    textAlign: 'center',
    marginTop: 8,
  },
  retry: {
    marginTop: 18,
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 20,
    backgroundColor: '#fff',
  },
  retryText: { color: '#111', fontWeight: '700', fontSize: 15 },
});
