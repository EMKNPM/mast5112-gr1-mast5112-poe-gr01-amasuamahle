import React, { useLayoutEffect } from 'react';
import { Alert, Image, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { NativeStackScreenProps } from '@react-navigation/native-stack';

import { COURSE_EMOJI, RootStackParamList } from '../types';
import { useMenu } from '../context/MenuContext';
import EmptyState from '../components/EmptyState';
import AppButton from '../components/AppButton';
import { cardShadow, colors, fontSize, radius, spacing } from '../theme';
import { formatPrice } from '../utils';

type Props = NativeStackScreenProps<RootStackParamList, 'ItemView'>;

export default function ItemViewScreen({ navigation, route }: Props) {
  const { getItemById, deleteItem } = useMenu();
  const item = getItemById(route.params.itemId);

  useLayoutEffect(() => {
    navigation.setOptions({ title: item?.name ?? 'Item' });
  }, [navigation, item?.name]);

  const handleDelete = () => {
    if (!item) return;

    Alert.alert(
      'Delete menu item?',
      `Are you sure you want to delete "${item.name}"?`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: () => {
            deleteItem(item.id);
            navigation.goBack();
          },
        },
      ],
    );
  };

  if (!item) {
    return (
      <SafeAreaView style={styles.safe}>
        <EmptyState title="Item not found" message="This menu item could not be found." />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safe} edges={['left', 'right', 'bottom']}>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.hero}>
          {item.imageUri ? (
            <Image source={{ uri: item.imageUri }} style={StyleSheet.absoluteFill} resizeMode="cover" />
          ) : (
            <Text style={styles.heroEmoji}>{COURSE_EMOJI[item.course]}</Text>
          )}
          <View style={styles.priceTag}>
            <Text style={styles.priceText}>{formatPrice(item.price)}</Text>
          </View>
        </View>

        <View style={styles.chip}>
          <Text style={styles.chipText}>{item.course}</Text>
        </View>
        <Text style={styles.name} accessibilityRole="header">
          {item.name}
        </Text>

        <View style={styles.descriptionCard}>
          <Text style={styles.sectionLabel}>Description</Text>
          <Text style={styles.description}>{item.description}</Text>
        </View>

        <View style={styles.actions}>
          <AppButton
            title="Edit Item"
            onPress={() => navigation.navigate('AddItem', { itemId: item.id })}
            style={styles.actionButton}
          />
          <AppButton
            title="Delete Item"
            variant="secondary"
            onPress={handleDelete}
            style={styles.actionButton}
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.background },
  content: { padding: spacing.md },
  hero: {
    height: 220,
    borderRadius: radius.lg,
    backgroundColor: colors.primaryTint,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  heroEmoji: { fontSize: 84 },
  priceTag: {
    position: 'absolute',
    left: spacing.md,
    bottom: spacing.md,
    backgroundColor: colors.primary,
    borderRadius: radius.md,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
  },
  priceText: { color: colors.white, fontSize: fontSize.subtitle, fontWeight: '800' },
  chip: {
    alignSelf: 'flex-start',
    backgroundColor: colors.primaryTint,
    borderRadius: radius.lg,
    paddingHorizontal: spacing.md,
    paddingVertical: 4,
    marginTop: spacing.md,
  },
  chipText: { fontSize: fontSize.small, fontWeight: '700', color: colors.primaryDark },
  name: { fontSize: fontSize.title, fontWeight: '800', color: colors.text, marginTop: spacing.sm },
  descriptionCard: {
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    padding: spacing.md,
    marginTop: spacing.md,
    ...cardShadow,
  },
  sectionLabel: { fontSize: fontSize.small, fontWeight: '700', color: colors.textMuted, marginBottom: spacing.sm },
  description: { fontSize: fontSize.body, color: colors.text, lineHeight: 24 },
  actions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: spacing.md,
  },
  actionButton: {
    flex: 1,
    marginHorizontal: spacing.xs,
  },
});
