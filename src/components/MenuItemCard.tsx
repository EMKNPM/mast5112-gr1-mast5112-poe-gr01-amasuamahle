import React from 'react';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { COURSE_EMOJI, MenuItem } from '../types';
import { cardShadow, colors, fontSize, radius, spacing } from '../theme';
import { formatPrice } from '../utils';

interface Props {
  item: MenuItem;
  onPress: () => void;
  showCourse?: boolean;
}

export default function MenuItemCard({ item, onPress, showCourse = false }: Props) {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={`${item.name}, ${formatPrice(item.price)}. View details`}
      style={({ pressed }) => [styles.card, pressed && styles.pressed]}
    >
      {item.imageUri ? (
        <Image source={{ uri: item.imageUri }} style={styles.thumb} />
      ) : (
        <View style={[styles.thumb, styles.thumbPlaceholder]}>
          <Text style={styles.thumbEmoji}>{COURSE_EMOJI[item.course]}</Text>
        </View>
      )}
      <View style={styles.body}>
        <View style={styles.titleRow}>
          <Text style={styles.name} numberOfLines={1}>
            {item.name}
          </Text>
          <Text style={styles.price}>{formatPrice(item.price)}</Text>
        </View>
        {showCourse ? (
          <View style={styles.chip}>
            <Text style={styles.chipText}>{item.course}</Text>
          </View>
        ) : null}
        <Text style={styles.description} numberOfLines={2}>
          {item.description}
        </Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    padding: spacing.sm + 2,
    marginBottom: spacing.md,
    ...cardShadow,
  },
  pressed: { opacity: 0.85 },
  thumb: { width: 76, height: 76, borderRadius: radius.sm },
  thumbPlaceholder: { backgroundColor: colors.primaryTint, alignItems: 'center', justifyContent: 'center' },
  thumbEmoji: { fontSize: 32 },
  body: { flex: 1, marginLeft: spacing.md, justifyContent: 'center' },
  titleRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  name: { flex: 1, fontSize: fontSize.subtitle, fontWeight: '700', color: colors.text, marginRight: spacing.sm },
  price: { fontSize: fontSize.body, fontWeight: '700', color: colors.primary },
  chip: {
    alignSelf: 'flex-start',
    backgroundColor: colors.primaryTint,
    borderRadius: radius.lg,
    paddingHorizontal: spacing.sm + 2,
    paddingVertical: 2,
    marginTop: spacing.xs,
  },
  chipText: { fontSize: 12, fontWeight: '600', color: colors.primaryDark },
  description: { fontSize: fontSize.small, color: colors.textMuted, marginTop: spacing.xs },
});
