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
import { ALL_HISTORY } from '../data/history';
import { FeedItem, itemKey, NewsStory } from '../types';

type Filter = 'For You' | 'Conflicts' | 'Politics' | 'Fun' | 'History';
const FILTERS: Filter[] = ['For You', 'Conflicts', 'Politics', 'Fun', 'History'];

function shuffle<T>(items: T[]): T[] {
  const a = [...items];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/** Two news stories, then one history story, and so on. */
function mix(news: FeedItem[], history: FeedItem[]): FeedItem[] {
  const out: FeedItem[] = [];
  let n = 0;
  let h = 0;
  while (n < news.length || h < history.length) {
    for (let k = 0; k < 2 && n < news.length; k++) out.push(news[n++]);
    if (h < history.length) out.push(history[h++]);
  }
  return out;
}

type Props = {
  stories: NewsStory[];
  newsLoading: boolean;
  newsError: boolean;
  onRefresh: () => void;
  isSaved: (item: FeedItem) => boolean;
  onToggleSave: (item: FeedItem) => void;
  onOpen: (item: FeedItem) => void;
};

export function FeedScreen(props: Props) {
  const insets = useSafeAreaInsets();
  const [height, setHeight] = useState(0);
  const [filter, setFilter] = useState<Filter>('For You');
  const listRef = useRef<FlatList<FeedItem>>(null);

  // Deep dives come first (shuffled), then the quick facts (shuffled).
  const history = useMemo<FeedItem[]>(() => {
    const deep = ALL_HISTORY.filter((f) => f.talkingPoint);
    const quick = ALL_HISTORY.filter((f) => !f.talkingPoint);
    return [...shuffle(deep), ...shuffle(quick)].map((fact) => ({ kind: 'history', fact }));
  }, []);

  const data = useMemo<FeedItem[]>(() => {
    const news = (cat?: NewsStory['category']) =>
      props.stories
        .filter((s) => !cat || s.category === cat)
        .map((story) => ({ kind: 'news' as const, story }));
    switch (filter) {
      case 'Conflicts':
        return news('conflict');
      case 'Politics':
        return news('politics');
      case 'Fun':
        return news('fun');
      case 'History':
        return history;
      default:
        return mix(news(), history);
    }
  }, [filter, props.stories, history]);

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
                {props.newsLoading ? 'Loading the news…' : 'No stories here yet'}
              </Text>
              {!props.newsLoading && (
                <>
                  <Text style={styles.emptyText}>
                    {props.newsError
                      ? "Couldn't reach the news. Check your connection."
                      : 'Fresh news arrives a couple of times a day.'}
                  </Text>
                  <Pressable onPress={props.onRefresh} style={styles.retry}>
                    <Text style={styles.retryText}>Try again</Text>
                  </Pressable>
                </>
              )}
            </View>
          }
          refreshControl={
            <RefreshControl
              refreshing={false}
              onRefresh={props.onRefresh}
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
