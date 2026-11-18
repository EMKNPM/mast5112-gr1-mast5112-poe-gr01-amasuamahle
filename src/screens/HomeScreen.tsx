import React, { useMemo, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { NativeStackScreenProps } from '@react-navigation/native-stack';

import { COURSES, COURSE_EMOJI, Course, RootStackParamList } from '../types';
import { useMenu } from '../context/MenuContext';
import AppButton from '../components/AppButton';
import MenuItemCard from '../components/MenuItemCard';
import { cardShadow, colors, fontSize, radius, spacing } from '../theme';

type Props = NativeStackScreenProps<RootStackParamList, 'Home'>;

export default function HomeScreen({ navigation }: Props) {
  const { items } = useMenu();
  const [query, setQuery] = useState('');
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);
  const [priceFilter, setPriceFilter] = useState<'All' | 'Under R100' | 'R100-R300' | 'Over R300'>('All');
  const [courseMenuOpen, setCourseMenuOpen] = useState(false);
  const [priceMenuOpen, setPriceMenuOpen] = useState(false);

  const filteredItems = useMemo(() => {
    const searchTerms = query.trim().toLowerCase().split(/\s+/).filter(Boolean);
    return items.filter((item) => {
      const searchableText = `${item.name} ${item.description} ${item.course}`.toLowerCase();
      const matchesQuery = searchTerms.every((term) => searchableText.includes(term));
      const matchesCourse = selectedCourse ? item.course === selectedCourse : true;
      const matchesPrice =
        priceFilter === 'Under R100'
          ? item.price < 100
          : priceFilter === 'R100-R300'
          ? item.price >= 100 && item.price <= 300
          : priceFilter === 'Over R300'
          ? item.price > 300
          : true;

      return matchesQuery && matchesCourse && matchesPrice;
    });
  }, [items, query, selectedCourse, priceFilter]);

  const countFor = (course: string) => items.filter((i) => i.course === course).length;

  const hasActiveFilters = query.trim().length > 0 || selectedCourse !== null || priceFilter !== 'All';

  const clearFilters = () => {
    setQuery('');
    setSelectedCourse(null);
    setPriceFilter('All');
    setCourseMenuOpen(false);
    setPriceMenuOpen(false);
  };

  return (
    <SafeAreaView style={styles.safe} edges={['top', 'left', 'right', 'bottom']}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.title} accessibilityRole="header">
          THE “MENU”
        </Text>
        <Text style={styles.subtitle}>Chef's Menu Manager</Text>

        <TextInput
          style={styles.searchInput}
          placeholder="Search menu items..."
          placeholderTextColor={colors.textMuted}
          value={query}
          onChangeText={setQuery}
        />

        <View style={styles.filtersRow}>
          <View style={styles.dropdownGroup}>
            <Text style={styles.filterLabel}>Course</Text>
            <Pressable
              style={styles.dropdownButton}
              onPress={() => {
                setCourseMenuOpen((open) => !open);
                setPriceMenuOpen(false);
              }}
              accessibilityRole="button"
              accessibilityState={{ expanded: courseMenuOpen }}
            >
              <Text style={styles.dropdownButtonText}>{selectedCourse ?? 'All courses'}</Text>
              <Text style={styles.dropdownChevron}>{courseMenuOpen ? '▲' : '▼'}</Text>
            </Pressable>
            {courseMenuOpen ? (
              <View style={styles.dropdownMenu}>
                {(['All', ...COURSES] as ('All' | Course)[]).map((course) => {
                  const active = course === 'All' ? selectedCourse === null : selectedCourse === course;
                  return (
                    <Pressable
                      key={course}
                      style={[styles.dropdownOption, active && styles.dropdownOptionActive]}
                      onPress={() => {
                        setSelectedCourse(course === 'All' ? null : course);
                        setCourseMenuOpen(false);
                      }}
                    >
                      <Text style={[styles.dropdownOptionText, active && styles.dropdownOptionTextActive]}>
                        {course === 'All' ? 'All courses' : course}
                      </Text>
                    </Pressable>
                  );
                })}
              </View>
            ) : null}
          </View>

          <View style={styles.dropdownGroup}>
            <Text style={styles.filterLabel}>Price</Text>
            <Pressable
              style={styles.dropdownButton}
              onPress={() => {
                setPriceMenuOpen((open) => !open);
                setCourseMenuOpen(false);
              }}
              accessibilityRole="button"
              accessibilityState={{ expanded: priceMenuOpen }}
            >
              <Text style={styles.dropdownButtonText}>{priceFilter === 'All' ? 'All prices' : priceFilter}</Text>
              <Text style={styles.dropdownChevron}>{priceMenuOpen ? '▲' : '▼'}</Text>
            </Pressable>
            {priceMenuOpen ? (
              <View style={styles.dropdownMenu}>
                {(['All', 'Under R100', 'R100-R300', 'Over R300'] as const).map((option) => {
                  const active = priceFilter === option;
                  return (
                    <Pressable
                      key={option}
                      style={[styles.dropdownOption, active && styles.dropdownOptionActive]}
                      onPress={() => {
                        setPriceFilter(option);
                        setPriceMenuOpen(false);
                      }}
                    >
                      <Text style={[styles.dropdownOptionText, active && styles.dropdownOptionTextActive]}>
                        {option === 'All' ? 'All prices' : option}
                      </Text>
                    </Pressable>
                  );
                })}
              </View>
            ) : null}
          </View>
        </View>

        {hasActiveFilters ? (
          <View style={styles.resultsSection}>
            <View style={styles.resultsHeader}>
              <Text style={styles.resultsTitle}>
                {filteredItems.length} {filteredItems.length === 1 ? 'match' : 'matches'}
              </Text>
              <Pressable
                onPress={clearFilters}
                accessibilityRole="button"
                accessibilityLabel="Clear search and filters"
                style={styles.clearButton}
              >
                <Text style={styles.clearButtonText}>Clear</Text>
              </Pressable>
            </View>

            {filteredItems.length > 0 ? (
              filteredItems.map((item) => (
                <MenuItemCard
                  key={item.id}
                  item={item}
                  showCourse
                  onPress={() => navigation.navigate('ItemView', { itemId: item.id })}
                />
              ))
            ) : (
              <View style={styles.noResults}>
                <Text style={styles.noResultsTitle}>No menu items found</Text>
                <Text style={styles.noResultsText}>Try different keywords or clear a filter.</Text>
              </View>
            )}
          </View>
        ) : null}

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
        <View style={styles.actionRow}>
          <AppButton
            title={`View All (${items.length})`}
            variant="secondary"
            onPress={() => navigation.navigate('Course', { course: 'All' })}
            style={styles.actionButton}
          />
          <AppButton
            title="View Statistics"
            variant="secondary"
            onPress={() => navigation.navigate('Statistics')}
            style={styles.actionButton}
          />
        </View>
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
  searchInput: {
    height: 50,
    borderColor: colors.border,
    borderWidth: 1.5,
    borderRadius: 20,
    paddingHorizontal: spacing.md,
    fontSize: fontSize.body,
    color: colors.text,
    marginBottom: spacing.md,
  },
  filtersRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: spacing.md,
  },
  dropdownGroup: {
    flex: 1,
    marginRight: spacing.md,
  },
  filterLabel: {
    fontSize: fontSize.body,
    color: colors.textMuted,
    marginBottom: 4,
  },
  dropdownButton: {
    height: 50,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderColor: colors.border,
    borderWidth: 1,
    borderRadius: 20,
    paddingHorizontal: spacing.md,
    backgroundColor: colors.surface,
  },
  dropdownButtonText: { flex: 1, color: colors.primary, fontSize: 14, fontWeight: '600' },
  dropdownChevron: { color: colors.primary, fontSize: 12, marginLeft: spacing.xs },
  dropdownMenu: {
    marginTop: spacing.xs,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
    overflow: 'hidden',
  },
  dropdownOption: { paddingHorizontal: spacing.md, paddingVertical: 12 },
  dropdownOptionActive: { backgroundColor: colors.primaryTint },
  dropdownOptionText: { color: colors.primary, fontSize: 14 },
  dropdownOptionTextActive: { color: colors.white, fontWeight: '700' },
  card: {
    height: 140,
    backgroundColor: colors.primaryTint,
    borderRadius: radius.lg,
    marginBottom: spacing.md,
    justifyContent: 'space-between',
    padding: spacing.md,
    ...cardShadow,
  },
  cardEmoji: { fontSize: 52, textAlign: 'center', marginTop: spacing.xs },
  cardLabelRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  cardLabel: { fontSize: fontSize.subtitle, fontWeight: '800', color: colors.primaryDark },
  badge: { backgroundColor: colors.primary, borderRadius: radius.lg, paddingHorizontal: spacing.md, paddingVertical: 4 },
  badgeText: { color: colors.white, fontSize: 12, fontWeight: '700' },
  addButton: { marginTop: spacing.sm },
  actionRow: { flexDirection: 'row', gap: spacing.sm, marginTop: spacing.sm + 2 },
  actionButton: { flex: 1, paddingHorizontal: spacing.sm },
  noResults: {
    fontSize: fontSize.body,
    color: colors.textMuted,
    textAlign: 'center',
    marginTop: spacing.lg,
  },
  resultsContainer: {
    marginTop: spacing.md,
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    gap: spacing.md,
  },
  clearFiltersButton: {
    marginTop: spacing.md,
    padding: spacing.sm,
    borderRadius: radius.md,
    backgroundColor: colors.primary,
    alignItems: 'center',
  },
  clearFiltersText: {
    color: colors.white,
    fontSize: fontSize.body,
    fontWeight: '500',
  },
  resultsSection: {
    marginTop: spacing.lg,
    borderTopWidth: 1,
    borderTopColor: colors.border,
    paddingTop: spacing.md,
  },
  resultsHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  resultsTitle: {
    fontSize: fontSize.subtitle,
    fontWeight: '700',
    color: colors.text,
  },
  clearButton: {
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: radius.md,
    backgroundColor: colors.primary,
  },
  clearButtonText: {
    color: colors.white,
    fontSize: fontSize.body,
    fontWeight: '500',
  },
  noResultsTitle: {
    fontSize: fontSize.body,
    fontWeight: '700',
    color: colors.textMuted,
    marginBottom: 4,
  },
  noResultsText: {
    fontSize: 14,
    color: colors.textMuted,
    textAlign: 'center',
  },
  pressed: { opacity: 0.85 },
});
