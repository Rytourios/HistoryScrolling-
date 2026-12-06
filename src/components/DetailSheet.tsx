import { Linking, Modal, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { present } from '../present';
import type { FeedItem } from '../types';

type Props = { item: FeedItem | null; onClose: () => void };

/** Slide-up sheet with the full explanation of a card. */
export function DetailSheet({ item, onClose }: Props) {
  const insets = useSafeAreaInsets();
  const p = item ? present(item) : null;

  return (
    <Modal
      visible={!!item}
      animationType="slide"
      transparent
      onRequestClose={onClose}
      statusBarTranslucent
    >
      <Pressable style={styles.backdrop} onPress={onClose} accessibilityLabel="Close" />
      {p && (
        <View style={[styles.sheet, { paddingBottom: insets.bottom + 16 }]}>
          <View style={styles.handle} />
          <ScrollView contentContainerStyle={styles.scroll}>
            <Text style={[styles.tag, { color: p.color === '#3A3A3A' ? '#aaa' : lighten(p.color) }]}>
              {p.tag} · {p.meta}
            </Text>
            <Text style={styles.title}>{p.title}</Text>

            {p.sections.map((s) => (
              <View key={s.heading} style={styles.section}>
                <Text style={styles.heading}>{s.heading}</Text>
                <Text style={styles.text}>{s.text}</Text>
              </View>
            ))}

            {p.talkingPoint && (
              <View style={styles.talk}>
                <Text style={styles.talkLabel}>💬 TALK ABOUT IT</Text>
                <Text style={styles.talkText}>{p.talkingPoint}</Text>
              </View>
            )}

            {p.links.map((l) => (
              <Pressable key={l.url} onPress={() => Linking.openURL(l.url)} hitSlop={6}>
                <Text style={styles.link}>{l.label} ›</Text>
              </Pressable>
            ))}
          </ScrollView>
          <Pressable onPress={onClose} style={styles.close} accessibilityRole="button">
            <Text style={styles.closeText}>Close</Text>
          </Pressable>
        </View>
      )}
    </Modal>
  );
}

/** Mix a dark card color with white so it reads on the dark sheet. */
function lighten(hex: string): string {
  const n = parseInt(hex.slice(1), 16);
  const mix = (c: number) => Math.round(c + (255 - c) * 0.55);
  const r = mix(n >> 16), g = mix((n >> 8) & 255), b = mix(n & 255);
  return `rgb(${r},${g},${b})`;
}

const styles = StyleSheet.create({
  backdrop: { flex: 1, backgroundColor: 'rgba(0,0,0,0.5)' },
  sheet: {
    maxHeight: '85%',
    backgroundColor: '#1A1A1A',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    paddingTop: 8,
  },
  handle: {
    alignSelf: 'center',
    width: 40,
    height: 5,
    borderRadius: 3,
    backgroundColor: 'rgba(255,255,255,0.25)',
    marginBottom: 8,
  },
  scroll: { paddingHorizontal: 22, paddingBottom: 12 },
  tag: { fontSize: 12, fontWeight: '700', letterSpacing: 1.2 },
  title: { color: '#fff', fontSize: 24, fontWeight: '800', marginTop: 6, lineHeight: 30 },
  section: { marginTop: 18 },
  heading: { color: '#FFD98A', fontSize: 14, fontWeight: '800', marginBottom: 4 },
  text: { color: 'rgba(255,255,255,0.9)', fontSize: 17, lineHeight: 26 },
  talk: { marginTop: 20, padding: 14, borderRadius: 12, backgroundColor: '#262626' },
  talkLabel: { color: '#FFD98A', fontSize: 11, fontWeight: '800', letterSpacing: 1.2 },
  talkText: { color: '#fff', fontSize: 16, lineHeight: 22, marginTop: 4, fontWeight: '600' },
  link: { color: '#8AB4FF', fontSize: 16, fontWeight: '600', marginTop: 16 },
  close: {
    marginHorizontal: 22,
    marginTop: 8,
    paddingVertical: 14,
    borderRadius: 12,
    backgroundColor: '#2C2C2C',
    alignItems: 'center',
  },
  closeText: { color: '#fff', fontSize: 16, fontWeight: '700' },
});
