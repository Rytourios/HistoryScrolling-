import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaProvider, useSafeAreaInsets } from 'react-native-safe-area-context';
import { DetailSheet } from './src/components/DetailSheet';
import { FeedScreen } from './src/screens/FeedScreen';
import { SavedScreen } from './src/screens/SavedScreen';
import type { FeedItem } from './src/types';
import { useFavorites } from './src/useFavorites';
import { useOnThisDay } from './src/useOnThisDay';

type Tab = 'feed' | 'saved';

export default function App() {
  return (
    <SafeAreaProvider>
      <StatusBar style="light" />
      <Main />
    </SafeAreaProvider>
  );
}

function Main() {
  const [tab, setTab] = useState<Tab>('feed');
  const favorites = useFavorites();
  const onThisDay = useOnThisDay();
  const [open, setOpen] = useState<FeedItem | null>(null);
  const insets = useSafeAreaInsets();

  return (
    <View style={styles.root}>
      <View style={styles.screen}>
        {/* Keep the feed mounted so your scroll position survives tab switches. */}
        <View style={[styles.fill, tab !== 'feed' && styles.hidden]}>
          <FeedScreen
            today={onThisDay.events}
            todayLoading={onThisDay.loading && onThisDay.events.length === 0}
            todayError={onThisDay.error}
            onReloadToday={onThisDay.reload}
            isSaved={favorites.has}
            onToggleSave={favorites.toggle}
            onOpen={setOpen}
          />
        </View>
        {tab === 'saved' && (
          <View style={styles.fill}>
            <SavedScreen
              items={favorites.items}
              onToggleSave={favorites.toggle}
              onOpen={setOpen}
            />
          </View>
        )}
      </View>

      <View style={[styles.tabBar, { paddingBottom: Math.max(insets.bottom, 10) }]}>
        <TabButton label="Feed" icon="⌂" active={tab === 'feed'} onPress={() => setTab('feed')} />
        <TabButton
          label={favorites.items.length ? `Saved (${favorites.items.length})` : 'Saved'}
          icon="♥"
          active={tab === 'saved'}
          onPress={() => setTab('saved')}
        />
      </View>

      <DetailSheet item={open} onClose={() => setOpen(null)} />
    </View>
  );
}

function TabButton(props: { label: string; icon: string; active: boolean; onPress: () => void }) {
  const color = props.active ? '#fff' : 'rgba(255,255,255,0.45)';
  return (
    <Pressable
      onPress={props.onPress}
      style={styles.tab}
      accessibilityRole="tab"
      accessibilityState={{ selected: props.active }}
    >
      <Text style={[styles.tabIcon, { color }]}>{props.icon}</Text>
      <Text style={[styles.tabLabel, { color }]}>{props.label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: '#111' },
  screen: { flex: 1 },
  fill: StyleSheet.absoluteFill,
  hidden: { opacity: 0, pointerEvents: 'none' },
  tabBar: {
    flexDirection: 'row',
    backgroundColor: '#0A0A0A',
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: 'rgba(255,255,255,0.15)',
    paddingTop: 8,
  },
  tab: { flex: 1, alignItems: 'center' },
  tabIcon: { fontSize: 22 },
  tabLabel: { fontSize: 12, fontWeight: '600', marginTop: 2 },
});
