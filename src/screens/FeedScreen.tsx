import { useMemo, useRef, useState } from 'react';
import { FlatList, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { FactCard } from '../components/FactCard';
import { ERAS, Era, FACTS, HistoryFact } from '../data/facts';

function shuffle<T>(items: T[]): T[] {
  const a = [...items];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

type Props = {
  isSaved: (id: string) => boolean;
  onToggleSave: (id: string) => void;
};

export function FeedScreen({ isSaved, onToggleSave }: Props) {
  const insets = useSafeAreaInsets();
  const [height, setHeight] = useState(0);
  const [era, setEra] = useState<Era | 'All'>('All');
  const listRef = useRef<FlatList<HistoryFact>>(null);

  // Shuffle once per launch so the feed feels fresh each time.
  const shuffled = useMemo(() => shuffle(FACTS), []);
  const data = useMemo(
    () => (era === 'All' ? shuffled : shuffled.filter((f) => f.era === era)),
    [era, shuffled],
  );

  const pickEra = (next: Era | 'All') => {
    setEra(next);
    listRef.current?.scrollToOffset({ offset: 0, animated: false });
  };

  return (
    <View style={styles.root} onLayout={(e) => setHeight(e.nativeEvent.layout.height)}>
      {height > 0 && (
        <FlatList
          ref={listRef}
          data={data}
          keyExtractor={(f) => f.id}
          renderItem={({ item }) => (
            <FactCard
              fact={item}
              height={height}
              topInset={insets.top}
              saved={isSaved(item.id)}
              onToggleSave={() => onToggleSave(item.id)}
            />
          )}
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
          {(['All', ...ERAS] as const).map((e) => (
            <Pressable
              key={e}
              onPress={() => pickEra(e)}
              style={[styles.chip, era === e && styles.chipActive]}
              accessibilityRole="button"
              accessibilityState={{ selected: era === e }}
            >
              <Text style={[styles.chipText, era === e && styles.chipTextActive]}>{e}</Text>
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
});
