import React, { useMemo } from 'react';
import { FlatList, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { NativeStackScreenProps } from '@react-navigation/native-stack';

import { RootStackParamList } from '../types';
import { useMenu } from '../context/MenuContext';
import MenuItemCard from '../components/MenuItemCard';
import EmptyState from '../components/EmptyState';
import AppButton from '../components/AppButton';
import { colors, fontSize, spacing } from '../theme';

type Props = NativeStackScreenProps<RootStackParamList, 'Course'>;

export default function CourseScreen({ navigation, route }: Props) {
  const { course } = route.params;
  const { items } = useMenu();

  // Derived from context, so the list refreshes automatically when an item is added.
  const visibleItems = useMemo(
    () => (course === 'All' ? items : items.filter((i) => i.course === course)),
    [items, course],
  );

  const goToAdd = () => navigation.navigate('AddItem', course === 'All' ? undefined : { course });

  return (
    <SafeAreaView style={styles.safe} edges={['left', 'right', 'bottom']}>
      <FlatList
        data={visibleItems}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        ListHeaderComponent={
          <View style={styles.headerRow}>
            <Text style={styles.count}>
              {visibleItems.length} {visibleItems.length === 1 ? 'item' : 'items'}
            </Text>
            <AppButton title="+ Add" onPress={goToAdd} style={styles.addButton} accessibilityLabel="Add menu item" />
          </View>
        }
        ListEmptyComponent={
          <EmptyState
            title={course === 'All' ? 'No menu items yet' : `No ${course} yet`}
            message="Tap below to add your first dish to the menu."
            actionLabel="Add a menu item"
            onAction={goToAdd}
          />
        }
        renderItem={({ item }) => (
          <MenuItemCard
            item={item}
            showCourse={course === 'All'}
            onPress={() => navigation.navigate('ItemView', { itemId: item.id })}
          />
        )}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.background },
  list: { padding: spacing.md, flexGrow: 1 },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: spacing.md,
  },
  count: { fontSize: fontSize.body, color: colors.textMuted, fontWeight: '600' },
  addButton: { minHeight: 40, paddingHorizontal: spacing.md },
});
