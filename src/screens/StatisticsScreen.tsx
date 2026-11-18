import React, { useMemo } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';

import { COURSES, COURSE_EMOJI } from '../types';
import { useMenu } from '../context/MenuContext';
import { cardShadow, colors, fontSize, radius, spacing } from '../theme';

export default function StatisticsScreen() {
  const { items } = useMenu();

  const stats = useMemo(() => {
    const total = items.length;
    const average = total === 0 ? 0 : items.reduce((sum, i) => sum + i.price, 0) / total;
    const perCourse = COURSES.map((course) => ({
      course,
      count: items.filter((i) => i.course === course).length,
    }));
    return { total, average, perCourse };
  }, [items]);

  return (
    <ScrollView contentContainerStyle={styles.content}>
      <View style={styles.card}>
        <Text style={styles.label}>Total menu items</Text>
        <Text style={styles.value}>{stats.total}</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.label}>Average price</Text>
        <Text style={styles.value}>
          {stats.total === 0 ? '—' : `R ${stats.average.toFixed(2)}`}
        </Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.label}>Items per course</Text>
        {stats.perCourse.map(({ course, count }) => (
          <View key={course} style={styles.row}>
            <Text style={styles.rowText}>
              {COURSE_EMOJI[course]} {course}
            </Text>
            <Text style={styles.rowValue}>{count}</Text>
          </View>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: { padding: spacing.lg },
  card: {
    backgroundColor: colors.primaryTint,
    borderRadius: radius.lg,
    padding: spacing.md,
    marginBottom: spacing.md,
    ...cardShadow,
  },
  label: { fontSize: fontSize.body, color: colors.textMuted, marginBottom: spacing.xs },
  value: { fontSize: fontSize.hero, fontWeight: '800', color: colors.primaryDark },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: spacing.xs,
  },
  rowText: { fontSize: fontSize.subtitle, color: colors.primaryDark, fontWeight: '600' },
  rowValue: { fontSize: fontSize.subtitle, fontWeight: '800', color: colors.primaryDark },
});