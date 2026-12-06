import { Pressable, Share, StyleSheet, Text, View } from 'react-native';
import { present } from '../present';
import type { FeedItem } from '../types';

type Props = {
  item: FeedItem;
  height: number;
  topInset: number;
  saved: boolean;
  onToggleSave: () => void;
  onOpen: () => void;
};

/** One full-screen card in the feed (news or history). */
export function FactCard({ item, height, topInset, saved, onToggleSave, onOpen }: Props) {
  const p = present(item);
  const share = () => Share.share({ message: p.shareText }).catch(() => {});

  return (
    <View style={[styles.card, { height, backgroundColor: p.color }]}>
      <View style={[styles.content, { paddingTop: topInset + 56 }]}>
        <Text style={styles.tag}>{p.tag}</Text>
        <Text style={styles.meta}>{p.meta}</Text>
        <Text style={styles.title}>{p.title}</Text>
        <Text style={styles.body} numberOfLines={7}>
          {p.body}
        </Text>

        {p.talkingPoint && (
          <View style={styles.talk}>
            <Text style={styles.talkLabel}>💬 TALK ABOUT IT</Text>
            <Text style={styles.talkText}>{p.talkingPoint}</Text>
          </View>
        )}

        <Pressable onPress={onOpen} hitSlop={8} accessibilityRole="button">
          <Text style={styles.more}>Explain more ›</Text>
        </Pressable>
      </View>

      <View style={styles.actions}>
        <ActionButton
          icon={saved ? '♥' : '♡'}
          label={saved ? 'Saved' : 'Save'}
          onPress={onToggleSave}
          accessibilityLabel={saved ? 'Remove from saved' : 'Save this'}
        />
        <ActionButton icon="↗" label="Share" onPress={share} accessibilityLabel="Share" />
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
  content: { paddingHorizontal: 24, paddingRight: 80 },
  tag: { color: 'rgba(255,255,255,0.7)', fontSize: 12, fontWeight: '700', letterSpacing: 1.5 },
  meta: { color: '#fff', fontSize: 22, fontWeight: '800', marginTop: 6 },
  title: { color: '#fff', fontSize: 27, fontWeight: '800', marginTop: 8, lineHeight: 33 },
  body: { color: 'rgba(255,255,255,0.92)', fontSize: 17, lineHeight: 25, marginTop: 14 },
  talk: {
    marginTop: 18,
    padding: 14,
    borderRadius: 12,
    backgroundColor: 'rgba(0,0,0,0.22)',
  },
  talkLabel: { color: '#FFD98A', fontSize: 11, fontWeight: '800', letterSpacing: 1.2 },
  talkText: { color: '#fff', fontSize: 16, lineHeight: 22, marginTop: 4, fontWeight: '600' },
  more: { color: '#FFD98A', fontSize: 16, fontWeight: '700', marginTop: 18 },
  actions: { position: 'absolute', right: 14, bottom: 40, alignItems: 'center', gap: 24 },
  action: { alignItems: 'center' },
  actionIcon: { color: '#fff', fontSize: 34 },
  actionLabel: { color: '#fff', fontSize: 12, fontWeight: '600', marginTop: 2 },
});
