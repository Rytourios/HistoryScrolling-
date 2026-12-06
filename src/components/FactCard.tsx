import { Linking, Pressable, Share, StyleSheet, Text, View } from 'react-native';
import { ERA_COLORS, HistoryFact, wikiUrl } from '../data/facts';

type Props = {
  fact: HistoryFact;
  height: number;
  saved: boolean;
  onToggleSave: () => void;
  topInset: number;
};

export function FactCard({ fact, height, saved, onToggleSave, topInset }: Props) {
  const share = () =>
    Share.share({
      message: `${fact.year}: ${fact.title}\n\n${fact.body}\n\n${wikiUrl(fact)}`,
    }).catch(() => {});

  return (
    <View style={[styles.card, { height, backgroundColor: ERA_COLORS[fact.era] }]}>
      <View style={[styles.content, { paddingTop: topInset + 56 }]}>
        <Text style={styles.era}>{fact.era.toUpperCase()}</Text>
        <Text style={styles.year} adjustsFontSizeToFit numberOfLines={1}>
          {fact.year}
        </Text>
        <Text style={styles.title}>{fact.title}</Text>
        <Text style={styles.body}>{fact.body}</Text>
        <Pressable onPress={() => Linking.openURL(wikiUrl(fact))} hitSlop={8}>
          <Text style={styles.more}>Read more on Wikipedia ›</Text>
        </Pressable>
      </View>

      <View style={styles.actions}>
        <ActionButton
          icon={saved ? '♥' : '♡'}
          label={saved ? 'Saved' : 'Save'}
          onPress={onToggleSave}
          accessibilityLabel={saved ? 'Remove from saved' : 'Save this fact'}
        />
        <ActionButton icon="↗" label="Share" onPress={share} accessibilityLabel="Share this fact" />
      </View>
    </View>
  );
}

function ActionButton(props: {
  icon: string;
  label: string;
  onPress: () => void;
  accessibilityLabel: string;
}) {
  return (
    <Pressable
      onPress={props.onPress}
      style={({ pressed }) => [styles.action, pressed && { opacity: 0.6 }]}
      accessibilityRole="button"
      accessibilityLabel={props.accessibilityLabel}
      hitSlop={10}
    >
      <Text style={styles.actionIcon}>{props.icon}</Text>
      <Text style={styles.actionLabel}>{props.label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: { width: '100%', justifyContent: 'center' },
  content: { paddingHorizontal: 28, paddingRight: 84 },
  era: { color: 'rgba(255,255,255,0.7)', fontSize: 13, fontWeight: '700', letterSpacing: 2 },
  year: { color: '#fff', fontSize: 56, fontWeight: '800', marginTop: 4 },
  title: { color: '#fff', fontSize: 26, fontWeight: '700', marginTop: 12, lineHeight: 32 },
  body: { color: 'rgba(255,255,255,0.92)', fontSize: 18, lineHeight: 27, marginTop: 16 },
  more: { color: '#FFD98A', fontSize: 16, fontWeight: '600', marginTop: 24 },
  actions: { position: 'absolute', right: 16, bottom: 40, alignItems: 'center', gap: 24 },
  action: { alignItems: 'center' },
  actionIcon: { color: '#fff', fontSize: 34 },
  actionLabel: { color: '#fff', fontSize: 12, fontWeight: '600', marginTop: 2 },
});
