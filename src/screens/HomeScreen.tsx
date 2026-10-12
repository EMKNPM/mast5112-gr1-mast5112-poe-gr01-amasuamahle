import React from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { NativeStackScreenProps } from '@react-navigation/native-stack';

import { COURSES, COURSE_EMOJI, RootStackParamList } from '../types';
import { useMenu } from '../context/MenuContext';
import AppButton from '../components/AppButton';
import { cardShadow, colors, fontSize, radius, spacing } from '../theme';

type Props = NativeStackScreenProps<RootStackParamList, 'Home'>;

export default function HomeScreen({ navigation }: Props) {
  const { items } = useMenu();

  const countFor = (course: string) => items.filter((i) => i.course === course).length;

  return (
    <SafeAreaView style={styles.safe} edges={['top', 'left', 'right', 'bottom']}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.title} accessibilityRole="header">
          THE “MENU”
        </Text>
        <Text style={styles.subtitle}>Chef's Menu Manager</Text>

        {COURSES.map((course) => {
          const count = countFor(course);
          return (
            <Pressable
              key={course}
              onPress={() => navigation.navigate('Course', { course })}
              accessibilityRole="button"
              accessibilityLabel={`${course}, ${count} ${count === 1 ? 'item' : 'items'}`}
              style={({ pressed }) => [styles.card, pressed && styles.pressed]}
            >
              <Text style={styles.cardEmoji}>{COURSE_EMOJI[course]}</Text>
              <View style={styles.cardLabelRow}>
                <Text style={styles.cardLabel}>{course}</Text>
                <View style={styles.badge}>
                  <Text style={styles.badgeText}>
                    {count} {count === 1 ? 'item' : 'items'}
                  </Text>
                </View>
              </View>
            </Pressable>
          );
        })}

        <AppButton title="+ Add New Item" onPress={() => navigation.navigate('AddItem')} style={styles.addButton} />
        <AppButton
          title={`View All Items (${items.length})`}
          variant="secondary"
          onPress={() => navigation.navigate('Course', { course: 'All' })}
          style={styles.allButton}
        />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.background },
  content: { padding: spacing.lg, paddingBottom: spacing.xl },
  title: {
    fontSize: fontSize.hero,
    fontWeight: '800',
    color: colors.primaryDark,
    textAlign: 'center',
    marginTop: spacing.lg,
    letterSpacing: 1,
  },
  subtitle: {
    fontSize: fontSize.body,
    color: colors.textMuted,
    textAlign: 'center',
    marginTop: spacing.xs,
    marginBottom: spacing.lg,
  },
  card: {
    height: 140,
    backgroundColor: colors.primaryTint,
    borderRadius: radius.lg,
    marginBottom: spacing.md,
    justifyContent: 'space-between',
    padding: spacing.md,
    ...cardShadow,
  },
  pressed: { opacity: 0.85 },
  cardEmoji: { fontSize: 52, textAlign: 'center', marginTop: spacing.xs },
  cardLabelRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  cardLabel: { fontSize: fontSize.subtitle, fontWeight: '800', color: colors.primaryDark },
  badge: { backgroundColor: colors.primary, borderRadius: radius.lg, paddingHorizontal: spacing.md, paddingVertical: 4 },
  badgeText: { color: colors.white, fontSize: 12, fontWeight: '700' },
  addButton: { marginTop: spacing.sm },
  allButton: { marginTop: spacing.sm + 2 },
});
