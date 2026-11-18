import React, { useLayoutEffect, useState } from 'react';
import {Alert, Image, KeyboardAvoidingView, Platform, Pressable, ScrollView, StyleSheet, Text, View} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import * as ImagePicker from 'expo-image-picker';

import { COURSES, Course, RootStackParamList } from '../types';
import { useMenu } from '../context/MenuContext';
import AppButton from '../components/AppButton';
import FormField from '../components/FormField';
import { colors, fontSize, radius, spacing } from '../theme';
import { parsePrice } from '../utils';

type Props = NativeStackScreenProps<RootStackParamList, 'AddItem'>;
type FieldName = 'name' | 'description' | 'course' | 'price';
type Errors = Partial<Record<FieldName, string>>;

const MAX_PRICE = 10000;

export default function AddItemScreen({ navigation, route }: Props) {
  const { addItem, updateItem, getItemById } = useMenu();

  const editingItem = route.params?.itemId
    ? getItemById(route.params.itemId)
    : undefined;

  const [imageUri, setImageUri] = useState<string | undefined>(editingItem?.imageUri);
  const [name, setName] = useState(editingItem?.name ?? '');
  const [description, setDescription] = useState(editingItem?.description ?? '');
  const [course, setCourse] = useState<Course | null>(editingItem?.course ?? route.params?.course ?? null);
  const [price, setPrice] = useState(editingItem ? editingItem.price.toFixed(2) : '');
  const [errors, setErrors] = useState<Errors>({});

  useLayoutEffect(() => {
    navigation.setOptions({ title: editingItem ? 'Edit Menu Item' : 'Add Menu Item' });
  }, [navigation, editingItem]);

  useLayoutEffect(() => {
    if (editingItem) {
      setImageUri(editingItem.imageUri);
      setName(editingItem.name);
      setDescription(editingItem.description);
      setCourse(editingItem.course);
      setPrice(editingItem.price.toString());
    }
  }, [editingItem]);

  const clearError = (field: FieldName) =>
    setErrors((prev) => (prev[field] ? { ...prev, [field]: undefined } : prev));

  const validate = (): { errors: Errors; priceValue: number | null } => {
    const found: Errors = {};

    const trimmedName = name.trim();
    if (!trimmedName) found.name = 'Dish name is required.';
    else if (trimmedName.length < 2) found.name = 'Dish name must be at least 2 characters.';
    else if (trimmedName.length > 60) found.name = 'Dish name must be 60 characters or fewer.';

    const trimmedDescription = description.trim();
    if (!trimmedDescription) found.description = 'Description is required.';
    else if (trimmedDescription.length < 10) found.description = 'Please describe the dish in at least 10 characters.';
    else if (trimmedDescription.length > 300) found.description = 'Description must be 300 characters or fewer.';

    if (!course) found.course = 'Please select a course.';

    let priceValue: number | null = null;
    if (!price.trim()) {
      found.price = 'Price is required.';
    } else {
      priceValue = parsePrice(price);
      if (priceValue === null) found.price = 'Enter a valid price, e.g. 85 or 85.50.';
      else if (priceValue <= 0) found.price = 'Price must be greater than R 0.00.';
      else if (priceValue > MAX_PRICE) found.price = `Price cannot be more than R ${MAX_PRICE}.`;
    }

    return { errors: found, priceValue };
  };

  const resetForm = () => {
    setImageUri(undefined);
    setName('');
    setDescription('');
    setCourse(route.params?.course ?? null);
    setPrice('');
    setErrors({});
  };

  const pickImage = async () => {
    try {
      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ['images'],
        allowsEditing: true,
        aspect: [4, 3],
        quality: 0.7,
      });
      if (!result.canceled && result.assets.length > 0) {
        setImageUri(result.assets[0].uri);
      }
    } catch {
      Alert.alert('Image error', 'Sorry, we could not open your photos. You can still save the item without an image.');
    }
  };

  const handleSave = () => {
    const { errors: found, priceValue } = validate();
    setErrors(found);
    if (Object.keys(found).length > 0 || priceValue === null || course === null) return;

    if (editingItem && route.params?.itemId) {
      updateItem(route.params.itemId, {
        name: name.trim(),
        description: description.trim(),
        course,
        price: priceValue,
        imageUri,
      });
      Alert.alert('Menu item updated', 'Your changes have been saved.', [
        { text: 'Done', style: 'cancel', onPress: () => navigation.goBack() },
      ]);
      return;
    }

    const saved = addItem({
      name: name.trim(),
      description: description.trim(),
      course,
      price: priceValue,
      imageUri,
    });

    Alert.alert('Menu item added', `"${saved.name}" has been added to ${saved.course}.`, [
      { text: 'Add another', onPress: resetForm },
      { text: 'Done', style: 'cancel', onPress: () => navigation.goBack() },
    ]);
  };

  const hasErrors = Object.values(errors).some(Boolean);

  return (
    <SafeAreaView style={styles.safe} edges={['left', 'right', 'bottom']}>
      <KeyboardAvoidingView style={styles.flex} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
          {hasErrors ? (
            <View style={styles.banner} accessibilityLiveRegion="polite">
              <Text style={styles.bannerText}>Please fix the highlighted fields before saving.</Text>
            </View>
          ) : null}

          <Pressable
            onPress={pickImage}
            style={styles.imageBox}
            accessibilityRole="button"
            accessibilityLabel="Tap to add image (optional)"
          >
            {imageUri ? (
              <Image source={{ uri: imageUri }} style={StyleSheet.absoluteFill} resizeMode="cover" />
            ) : (
              <>
                <Text style={styles.imageText}>TAP TO ADD IMAGE</Text>
              </>
            )}
          </Pressable>

          <FormField
            label="Dish Name *"
            placeholder="e.g. Grilled Peri-Peri Chicken"
            value={name}
            onChangeText={(t) => {
              setName(t);
              clearError('name');
            }}
            error={errors.name}
            maxLength={60}
            returnKeyType="next"
          />

          <FormField
            label="Description *"
            placeholder="Describe the dish, key flavours and ingredients"
            value={description}
            onChangeText={(t) => {
              setDescription(t);
              clearError('description');
            }}
            error={errors.description}
            multiline
            numberOfLines={4}
            textAlignVertical="top"
            maxLength={300}
            style={styles.multiline}
          />

          <View style={styles.courseBlock}>
            <Text style={styles.label}>Course *</Text>
            <View style={styles.courseRow}>
              {COURSES.map((c) => {
                const selected = course === c;
                return (
                  <Pressable
                    key={c}
                    onPress={() => {
                      setCourse(c);
                      clearError('course');
                    }}
                    accessibilityRole="radio"
                    accessibilityState={{ selected }}
                    accessibilityLabel={c}
                    style={[styles.courseChip, selected && styles.courseChipSelected]}
                  >
                    <Text style={[styles.courseChipText, selected && styles.courseChipTextSelected]}>{c}</Text>
                  </Pressable>
                );
              })}
            </View>
            {errors.course ? <Text style={styles.errorText}>{errors.course}</Text> : null}
          </View>

          <FormField
            label="Price *"
            prefix="R"
            placeholder="0.00"
            value={price}
            onChangeText={(t) => {
              setPrice(t);
              clearError('price');
            }}
            error={errors.price}
            keyboardType="decimal-pad"
            maxLength={9}
          />

          <AppButton title={editingItem ? 'Save Changes' : 'Save Menu Item'} onPress={handleSave} style={styles.save} />
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  safe: { flex: 1, backgroundColor: colors.background },
  content: { padding: spacing.md, paddingBottom: spacing.xl },
  banner: {
    backgroundColor: colors.dangerTint,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.danger,
    padding: spacing.md,
    marginBottom: spacing.md,
  },
  bannerText: { color: colors.danger, fontSize: fontSize.small, fontWeight: '600' },
  imageBox: {
    height: 180,
    borderRadius: radius.lg,
    backgroundColor: colors.primaryTint,
    borderWidth: 1.5,
    borderStyle: 'dashed',
    borderColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
    marginBottom: spacing.md,
  },
  imageText: { fontSize: fontSize.small, fontWeight: '700', color: colors.primaryDark, marginTop: spacing.sm, letterSpacing: 1 },
  imageHint: { fontSize: 12, color: colors.textMuted },
  multiline: { minHeight: 96 },
  courseBlock: { marginBottom: spacing.md },
  label: { fontSize: fontSize.small, fontWeight: '700', color: colors.text, marginBottom: spacing.xs },
  courseRow: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm },
  courseChip: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm + 2,
    borderRadius: radius.lg,
    borderWidth: 1.5,
    borderColor: colors.border,
    backgroundColor: colors.surface,
  },
  courseChipSelected: { backgroundColor: colors.primary, borderColor: colors.primary },
  courseChipText: { fontSize: fontSize.body, color: colors.text, fontWeight: '600' },
  courseChipTextSelected: { color: colors.white },
  errorText: { color: colors.danger, fontSize: fontSize.small, marginTop: spacing.xs },
  save: { marginTop: spacing.sm },
});
