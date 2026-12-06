import { FlatList, Linking, Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ERA_COLORS, FACTS, wikiUrl } from '../data/facts';

type Props = {
  savedIds: string[];
  onToggleSave: (id: string) => void;
};

export function SavedScreen({ savedIds, onToggleSave }: Props) {
  const insets = useSafeAreaInsets();
  const saved = savedIds
    .map((id) => FACTS.find((f) => f.id === id))
    .filter((f): f is (typeof FACTS)[number] => !!f);

  return (
    <View style={[styles.root, { paddingTop: insets.top }]}>
      <Text style={styles.heading}>Saved</Text>
      <FlatList
        data={saved}
        keyExtractor={(f) => f.id}
        contentContainerStyle={saved.length === 0 ? styles.emptyWrap : styles.list}
        ListEmptyComponent={
          <Text style={styles.empty}>
            Tap ♡ on any card in the feed to save it here.
          </Text>
        }
        renderItem={({ item }) => (
          <Pressable
            onPress={() => Linking.openURL(wikiUrl(item))}
            style={[styles.row, { borderLeftColor: ERA_COLORS[item.era] }]}
          >
            <View style={{ flex: 1 }}>
              <Text style={styles.meta}>
                {item.year} · {item.era}
              </Text>
              <Text style={styles.title}>{item.title}</Text>
              <Text style={styles.body} numberOfLines={2}>
                {item.body}
              </Text>
            </View>
            <Pressable
              onPress={() => onToggleSave(item.id)}
              hitSlop={12}
              accessibilityRole="button"
              accessibilityLabel={`Remove ${item.title} from saved`}
            >
              <Text style={styles.heart}>♥</Text>
            </Pressable>
          </Pressable>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: '#111' },
  heading: { color: '#fff', fontSize: 30, fontWeight: '800', paddingHorizontal: 20, paddingVertical: 12 },
  list: { paddingHorizontal: 16, paddingBottom: 24, gap: 12 },
  emptyWrap: { flexGrow: 1, justifyContent: 'center', padding: 32 },
  empty: { color: 'rgba(255,255,255,0.6)', fontSize: 16, textAlign: 'center' },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: '#1E1E1E',
    borderRadius: 12,
    borderLeftWidth: 5,
    padding: 16,
  },
  meta: { color: 'rgba(255,255,255,0.55)', fontSize: 12, fontWeight: '600' },
  title: { color: '#fff', fontSize: 17, fontWeight: '700', marginTop: 4 },
  body: { color: 'rgba(255,255,255,0.75)', fontSize: 14, marginTop: 4, lineHeight: 20 },
  heart: { color: '#FF6B81', fontSize: 26 },
});
