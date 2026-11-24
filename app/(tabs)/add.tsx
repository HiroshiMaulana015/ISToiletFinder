import React, { useCallback, useMemo, useRef, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TextInput,
  TouchableOpacity,
  Image,
  Alert,
  BackHandler,
} from 'react-native';
import MapView, { MapPressEvent, Marker } from 'react-native-maps';
import * as ImagePicker from 'expo-image-picker';
import {
  Tabs,
  useFocusEffect,
  useLocalSearchParams,
  useRouter,
} from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import {
  COLORS,
  FONT_SIZES,
  ICONS,
  RADIUS,
  SPACING,
  getIconName,
} from '../../constants/theme';
import { useAppContext } from '../../context/AppContext';
import { PaymentMethod, Toilet, ToiletFormInput, ToiletTypes } from '../../types';
import {
  ToiletFormDraft,
  ToiletValidationErrors,
  createFormDraftFromToilet,
  hasValidationErrors,
  isFormDraftModified,
  validateToiletForm,
} from '../../utils/validation';

const PAYMENT_OPTIONS: { key: PaymentMethod; label: string }[] = [
  { key: 'istanbulkart', label: 'Istanbulkart' },
  { key: 'bankcard', label: 'Bank / Credit Card' },
  { key: 'cash', label: 'Cash (TRY)' },
];

const TYPE_OPTIONS: { key: keyof ToiletTypes; label: string }[] = [
  { key: 'sit', label: 'Western (Sit)' },
  { key: 'squat', label: 'Alaturka (Squat)' },
  { key: 'urinal', label: 'Urinal' },
  { key: 'accessible', label: 'Wheelchair Accessible' },
];

export default function AddToiletScreen() {
  const router = useRouter();
  const { editId } = useLocalSearchParams<{ editId?: string }>();
  const {
    toilets,
    userLocation,
    requestUserLocation,
    addToilet,
    editToilet,
    setSelectedToiletId,
    showToast,
  } = useAppContext();

  const miniMapRef = useRef<MapView | null>(null);
  const scrollViewRef = useRef<React.ComponentRef<typeof ScrollView> | null>(
    null
  );

  const editingToilet = useMemo(
    () => (editId ? toilets.find((t) => t.id === editId) ?? null : null),
    [editId, toilets]
  );

  // Baseline snapshot for the current session (clean defaults for Add, or current DB values for Edit)
  const baselineDraft = useMemo(
    () => createFormDraftFromToilet(editingToilet),
    [editingToilet]
  );

  const [draft, setDraft] = useState<ToiletFormDraft>(() =>
    createFormDraftFromToilet(editingToilet)
  );
  const [usedGpsLocation, setUsedGpsLocation] = useState<boolean>(false);
  const [errors, setErrors] = useState<ToiletValidationErrors>({});
  const [submitError, setSubmitError] = useState<string | null>(null);

  // Single reusable reset function used on screen enter, screen exit, cancel, and save.
  const applyFormReset = useCallback((toiletSource?: Toilet | null) => {
    const cleanDraft = createFormDraftFromToilet(toiletSource);
    setDraft(cleanDraft);
    setUsedGpsLocation(false);
    setErrors({});
    setSubmitError(null);

    miniMapRef.current?.animateToRegion(
      {
        latitude: cleanDraft.latitude,
        longitude: cleanDraft.longitude,
        latitudeDelta: 0.02,
        longitudeDelta: 0.02,
      },
      300
    );
    scrollViewRef.current?.scrollTo({ y: 0, animated: false });
  }, []);

  const performCancelToList = useCallback(() => {
    applyFormReset(null);
    router.setParams({ editId: undefined });
    router.navigate('/(tabs)/list');
  }, [applyFormReset, router]);

  const handleCancelPress = useCallback(() => {
    if (isFormDraftModified(draft, baselineDraft)) {
      Alert.alert(
        'Discard changes?',
        'You have unsaved changes on this form. Do you want to discard them?',
        [
          { text: 'Keep editing', style: 'cancel' },
          {
            text: 'Discard',
            style: 'destructive',
            onPress: performCancelToList,
          },
        ]
      );
    } else {
      performCancelToList();
    }
  }, [draft, baselineDraft, performCancelToList]);

  const cancelHandlerRef = useRef(handleCancelPress);
  cancelHandlerRef.current = handleCancelPress;

  // Reload fresh values every time the screen opens, and reset when leaving the screen.
  useFocusEffect(
    useCallback(() => {
      applyFormReset(editingToilet);

      const backSubscription = BackHandler.addEventListener(
        'hardwareBackPress',
        () => {
          cancelHandlerRef.current();
          return true;
        }
      );

      return () => {
        backSubscription.remove();
        // Reset inputs and clear editId when the user leaves the tab in any way
        setDraft(createFormDraftFromToilet(null));
        setUsedGpsLocation(false);
        setErrors({});
        setSubmitError(null);
        router.setParams({ editId: undefined });
      };
    }, [editingToilet, applyFormReset, router])
  );

  const updateField = <K extends keyof ToiletFormDraft>(
    key: K,
    value: ToiletFormDraft[K]
  ) => {
    setDraft((prev) => ({ ...prev, [key]: value }));
  };

  const togglePaymentMethod = (method: PaymentMethod) => {
    setDraft((prev) => ({
      ...prev,
      paymentMethods: prev.paymentMethods.includes(method)
        ? prev.paymentMethods.filter((item) => item !== method)
        : [...prev.paymentMethods, method],
    }));
  };

  const toggleToiletType = (typeKey: keyof ToiletTypes) => {
    setDraft((prev) => ({
      ...prev,
      types: {
        ...prev.types,
        [typeKey]: !prev.types[typeKey],
      },
    }));
  };

  const handleMapPress = (event: MapPressEvent) => {
    const { coordinate } = event.nativeEvent;
    setDraft((prev) => ({
      ...prev,
      latitude: coordinate.latitude,
      longitude: coordinate.longitude,
    }));
    setUsedGpsLocation(false);
  };

  const handleUseCurrentLocation = async () => {
    const coords = userLocation ?? (await requestUserLocation());
    if (!coords) {
      Alert.alert(
        'Location Permission Denied',
        'Could not read your GPS position. You can still tap anywhere on the map below to choose the toilet location.'
      );
      return;
    }

    setDraft((prev) => ({
      ...prev,
      latitude: coords.latitude,
      longitude: coords.longitude,
    }));
    setUsedGpsLocation(true);
    miniMapRef.current?.animateToRegion(
      {
        latitude: coords.latitude,
        longitude: coords.longitude,
        latitudeDelta: 0.015,
        longitudeDelta: 0.015,
      },
      500
    );
  };

  const handlePickFromGallery = async () => {
    const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!permission.granted) {
      Alert.alert(
        'Photo Permission Denied',
        'Please allow photo library access to attach a photo from your gallery.'
      );
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],
      allowsEditing: true,
      aspect: [4, 3],
      quality: 0.7,
    });

    if (!result.canceled && result.assets.length > 0) {
      updateField('photoUri', result.assets[0].uri);
    }
  };

  const handleTakePhoto = async () => {
    const permission = await ImagePicker.requestCameraPermissionsAsync();
    if (!permission.granted) {
      Alert.alert(
        'Camera Permission Denied',
        'Please allow camera access to take a photo of the toilet.'
      );
      return;
    }

    const result = await ImagePicker.launchCameraAsync({
      allowsEditing: true,
      aspect: [4, 3],
      quality: 0.7,
    });

    if (!result.canceled && result.assets.length > 0) {
      updateField('photoUri', result.assets[0].uri);
    }
  };

  const handleSubmit = async () => {
    setSubmitError(null);
    const validationErrors = validateToiletForm(draft);

    setErrors(validationErrors);
    if (hasValidationErrors(validationErrors)) {
      setSubmitError('Please fix the highlighted fields above before saving.');
      return;
    }

    const parsedPrice = Number(draft.priceText.replace(',', '.'));
    const formInput: ToiletFormInput = {
      name: draft.name.trim(),
      address: draft.address.trim() || undefined,
      description: draft.description.trim() || undefined,
      latitude: draft.latitude,
      longitude: draft.longitude,
      isFree: draft.isFree,
      price: draft.isFree ? undefined : parsedPrice,
      paymentMethods: draft.isFree ? [] : draft.paymentMethods,
      openingHours: draft.is24Hours
        ? { is24Hours: true }
        : {
            is24Hours: false,
            openTime: draft.openTime.trim(),
            closeTime: draft.closeTime.trim(),
          },
      types: draft.types,
      photoUri: draft.photoUri,
    };

    try {
      if (editingToilet) {
        const updatedId = editingToilet.id;
        await editToilet(updatedId, formInput);
        setSelectedToiletId(updatedId);
        showToast('Update submitted. Thank you!');
        applyFormReset(null);
        router.setParams({ editId: undefined });
        router.navigate('/(tabs)');
      } else {
        const createdId = await addToilet(formInput);
        setSelectedToiletId(createdId);
        showToast('Toilet added. Thank you for contributing!');
        applyFormReset(null);
        router.navigate('/(tabs)');
      }
    } catch {
      setSubmitError(
        'Could not save the toilet to the database. Please try again.'
      );
    }
  };

  return (
    <>
      <Tabs.Screen
        options={{
          headerTitle: editingToilet
            ? 'Suggest an Update'
            : 'Add a Public Toilet',
          headerLeft: editingToilet
            ? () => (
                <TouchableOpacity
                  onPress={handleCancelPress}
                  style={styles.headerBackButton}
                  activeOpacity={0.7}
                >
                  <Ionicons
                    name={ICONS.back.outline}
                    size={22}
                    color={COLORS.onPrimary}
                  />
                  <Text style={styles.headerBackText}>Cancel</Text>
                </TouchableOpacity>
              )
            : undefined,
        }}
      />

      <ScrollView
        ref={scrollViewRef}
        style={styles.container}
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
      >
        {/* Edit Mode Banner when arrived via "Suggest an update" */}
        {editingToilet ? (
          <View style={styles.editBanner}>
            <View style={styles.editBannerTextWrapper}>
              <Text style={styles.editBannerTitle}>
                Updating: {editingToilet.name}
              </Text>
              <Text style={styles.editBannerSubtitle}>
                Modify any field below and tap &quot;Save Update&quot;, or press &quot;Cancel&quot; to return to the List.
              </Text>
            </View>
          </View>
        ) : null}

        {/* 1. Basic Information */}
        <View style={styles.card}>
          <Text style={styles.sectionTitle}>1. Basic Information</Text>

          <Text style={styles.inputLabel}>Toilet Name *</Text>
          <TextInput
            style={[styles.textInput, errors.name ? styles.inputError : null]}
            placeholder="e.g. Karaköy İskele Meydanı İBB WC"
            placeholderTextColor={COLORS.textMuted}
            value={draft.name}
            onChangeText={(text) => updateField('name', text)}
          />
          {errors.name ? (
            <Text style={styles.errorText}>{errors.name}</Text>
          ) : null}

          <Text style={styles.inputLabel}>Address / Landmark (Optional)</Text>
          <TextInput
            style={styles.textInput}
            placeholder="e.g. Near the ferry terminal entrance"
            placeholderTextColor={COLORS.textMuted}
            value={draft.address}
            onChangeText={(text) => updateField('address', text)}
          />

          <Text style={styles.inputLabel}>Description & Tips (Optional)</Text>
          <TextInput
            style={[styles.textInput, styles.multilineInput]}
            placeholder="e.g. Elevator available, turnstile accepts Istanbulkart..."
            placeholderTextColor={COLORS.textMuted}
            value={draft.description}
            onChangeText={(text) => updateField('description', text)}
            multiline
            numberOfLines={3}
          />
        </View>

        {/* 2. Price & Payment Methods */}
        <View style={styles.card}>
          <Text style={styles.sectionTitle}>2. Entry Fee & Payment</Text>

          <View style={styles.toggleRow}>
            <TouchableOpacity
              style={[
                styles.toggleOption,
                draft.isFree ? styles.optionActive : styles.optionInactive,
              ]}
              onPress={() => updateField('isFree', true)}
              activeOpacity={0.8}
            >
              <Ionicons
                name={getIconName(ICONS.free, draft.isFree)}
                size={18}
                color={draft.isFree ? COLORS.onPrimary : COLORS.inactive}
              />
              <Text
                style={[
                  styles.toggleOptionText,
                  {
                    color: draft.isFree
                      ? COLORS.onPrimary
                      : COLORS.textSecondary,
                  },
                ]}
              >
                Free
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[
                styles.toggleOption,
                !draft.isFree ? styles.optionActive : styles.optionInactive,
              ]}
              onPress={() => updateField('isFree', false)}
              activeOpacity={0.8}
            >
              <Ionicons
                name={getIconName(ICONS.free, !draft.isFree)}
                size={18}
                color={!draft.isFree ? COLORS.onPrimary : COLORS.inactive}
              />
              <Text
                style={[
                  styles.toggleOptionText,
                  {
                    color: !draft.isFree
                      ? COLORS.onPrimary
                      : COLORS.textSecondary,
                  },
                ]}
              >
                Paid (TRY)
              </Text>
            </TouchableOpacity>
          </View>

          {!draft.isFree ? (
            <>
              <Text style={styles.inputLabel}>Price in TRY *</Text>
              <TextInput
                style={[
                  styles.textInput,
                  errors.price ? styles.inputError : null,
                ]}
                placeholder="e.g. 5"
                placeholderTextColor={COLORS.textMuted}
                keyboardType="numeric"
                value={draft.priceText}
                onChangeText={(text) => updateField('priceText', text)}
              />
              {errors.price ? (
                <Text style={styles.errorText}>{errors.price}</Text>
              ) : null}

              <Text style={styles.inputLabel}>Accepted Payment Methods *</Text>
              <View style={styles.checkboxList}>
                {PAYMENT_OPTIONS.map((option) => {
                  const isSelected = draft.paymentMethods.includes(option.key);
                  return (
                    <TouchableOpacity
                      key={option.key}
                      style={[
                        styles.checkboxChip,
                        isSelected
                          ? styles.optionActive
                          : styles.optionInactive,
                      ]}
                      onPress={() => togglePaymentMethod(option.key)}
                      activeOpacity={0.8}
                    >
                      <Ionicons
                        name={getIconName(ICONS.checkbox, isSelected)}
                        size={18}
                        color={isSelected ? COLORS.onPrimary : COLORS.inactive}
                      />
                      <Text
                        style={[
                          styles.checkboxLabel,
                          {
                            color: isSelected
                              ? COLORS.onPrimary
                              : COLORS.textSecondary,
                          },
                        ]}
                      >
                        {option.label}
                      </Text>
                    </TouchableOpacity>
                  );
                })}
              </View>
              {errors.paymentMethods ? (
                <Text style={styles.errorText}>{errors.paymentMethods}</Text>
              ) : null}
            </>
          ) : null}
        </View>

        {/* 3. Opening Hours */}
        <View style={styles.card}>
          <Text style={styles.sectionTitle}>3. Opening Hours</Text>

          <TouchableOpacity
            style={[
              styles.fullWidthToggle,
              draft.is24Hours ? styles.optionActive : styles.optionInactive,
            ]}
            onPress={() => updateField('is24Hours', !draft.is24Hours)}
            activeOpacity={0.8}
          >
            <Ionicons
              name={getIconName(ICONS.openNow, draft.is24Hours)}
              size={20}
              color={draft.is24Hours ? COLORS.onPrimary : COLORS.inactive}
            />
            <Text
              style={[
                styles.toggleOptionText,
                {
                  color: draft.is24Hours
                    ? COLORS.onPrimary
                    : COLORS.textSecondary,
                },
              ]}
            >
              Open 24/7
            </Text>
          </TouchableOpacity>

          {!draft.is24Hours ? (
            <View style={styles.hoursInputsRow}>
              <View style={styles.hourColumn}>
                <Text style={styles.inputLabel}>Opens (HH:MM) *</Text>
                <TextInput
                  style={[
                    styles.textInput,
                    errors.openingHours ? styles.inputError : null,
                  ]}
                  placeholder="07:00"
                  placeholderTextColor={COLORS.textMuted}
                  value={draft.openTime}
                  onChangeText={(text) => updateField('openTime', text)}
                  maxLength={5}
                />
              </View>
              <View style={styles.hourColumn}>
                <Text style={styles.inputLabel}>Closes (HH:MM) *</Text>
                <TextInput
                  style={[
                    styles.textInput,
                    errors.openingHours ? styles.inputError : null,
                  ]}
                  placeholder="22:00"
                  placeholderTextColor={COLORS.textMuted}
                  value={draft.closeTime}
                  onChangeText={(text) => updateField('closeTime', text)}
                  maxLength={5}
                />
              </View>
            </View>
          ) : null}

          {errors.openingHours ? (
            <Text style={styles.errorText}>{errors.openingHours}</Text>
          ) : null}
        </View>

        {/* 4. Toilet Types */}
        <View style={styles.card}>
          <Text style={styles.sectionTitle}>4. Available Toilet Types *</Text>

          <View style={styles.checkboxList}>
            {TYPE_OPTIONS.map((option) => {
              const isChecked = draft.types[option.key];
              return (
                <TouchableOpacity
                  key={option.key}
                  style={[
                    styles.checkboxChip,
                    isChecked ? styles.optionActive : styles.optionInactive,
                  ]}
                  onPress={() => toggleToiletType(option.key)}
                  activeOpacity={0.8}
                >
                  <Ionicons
                    name={getIconName(ICONS.checkbox, isChecked)}
                    size={18}
                    color={isChecked ? COLORS.onPrimary : COLORS.inactive}
                  />
                  <Text
                    style={[
                      styles.checkboxLabel,
                      {
                        color: isChecked
                          ? COLORS.onPrimary
                          : COLORS.textSecondary,
                      },
                    ]}
                  >
                    {option.label}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>

          {errors.types ? (
            <Text style={styles.errorText}>{errors.types}</Text>
          ) : null}
        </View>

        {/* 5. Location Selection (GPS or Tap on Map) */}
        <View style={styles.card}>
          <Text style={styles.sectionTitle}>5. Toilet Location *</Text>
          <Text style={styles.helperText}>
            Tap the button to use your current GPS position, or tap anywhere on the map below to place the marker.
          </Text>

          <TouchableOpacity
            style={[
              styles.fullWidthToggle,
              usedGpsLocation ? styles.optionActive : styles.optionInactive,
            ]}
            onPress={handleUseCurrentLocation}
            activeOpacity={0.85}
          >
            <Ionicons
              name={getIconName(ICONS.location, usedGpsLocation)}
              size={20}
              color={usedGpsLocation ? COLORS.onPrimary : COLORS.primary}
            />
            <Text
              style={[
                styles.toggleOptionText,
                {
                  color: usedGpsLocation ? COLORS.onPrimary : COLORS.primary,
                },
              ]}
            >
              {usedGpsLocation
                ? 'Using Current GPS Location'
                : 'Use My Current Location'}
            </Text>
          </TouchableOpacity>

          <View style={styles.miniMapWrapper}>
            <MapView
              ref={miniMapRef}
              style={styles.miniMap}
              initialRegion={{
                latitude: draft.latitude,
                longitude: draft.longitude,
                latitudeDelta: 0.03,
                longitudeDelta: 0.03,
              }}
              onPress={handleMapPress}
            >
              <Marker
                coordinate={{
                  latitude: draft.latitude,
                  longitude: draft.longitude,
                }}
                draggable
                onDragEnd={(e) => {
                  setDraft((prev) => ({
                    ...prev,
                    latitude: e.nativeEvent.coordinate.latitude,
                    longitude: e.nativeEvent.coordinate.longitude,
                  }));
                  setUsedGpsLocation(false);
                }}
                pinColor={COLORS.primary}
              />
            </MapView>
          </View>

          <Text style={styles.coordsText}>
            Selected Coordinates: {draft.latitude.toFixed(5)},{' '}
            {draft.longitude.toFixed(5)}
          </Text>

          {errors.location ? (
            <Text style={styles.errorText}>{errors.location}</Text>
          ) : null}
        </View>

        {/* 6. Photo Picker */}
        <View style={styles.card}>
          <Text style={styles.sectionTitle}>6. Photo (Optional)</Text>

          <View style={styles.toggleRow}>
            <TouchableOpacity
              style={[
                styles.toggleOption,
                draft.photoUri ? styles.optionActive : styles.optionInactive,
              ]}
              onPress={handlePickFromGallery}
              activeOpacity={0.8}
            >
              <Ionicons
                name={getIconName(ICONS.image, Boolean(draft.photoUri))}
                size={18}
                color={draft.photoUri ? COLORS.onPrimary : COLORS.primary}
              />
              <Text
                style={[
                  styles.toggleOptionText,
                  { color: draft.photoUri ? COLORS.onPrimary : COLORS.primary },
                ]}
              >
                Pick Photo
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.toggleOption, styles.optionInactive]}
              onPress={handleTakePhoto}
              activeOpacity={0.8}
            >
              <Ionicons
                name={ICONS.camera.outline}
                size={18}
                color={COLORS.primary}
              />
              <Text
                style={[styles.toggleOptionText, { color: COLORS.primary }]}
              >
                Take Photo
              </Text>
            </TouchableOpacity>
          </View>

          {draft.photoUri ? (
            <View style={styles.photoPreviewBox}>
              <Image
                source={{ uri: draft.photoUri }}
                style={styles.photoPreview}
                resizeMode="cover"
              />
              <TouchableOpacity
                style={styles.removePhotoButton}
                onPress={() => updateField('photoUri', undefined)}
                activeOpacity={0.8}
              >
                <Ionicons
                  name={ICONS.close.filled}
                  size={18}
                  color={COLORS.danger}
                />
                <Text style={styles.removePhotoText}>Remove Photo</Text>
              </TouchableOpacity>
            </View>
          ) : (
            <Text style={styles.helperText}>
              No photo attached yet. Adding a photo of the entrance helps users recognize the toilet quickly.
            </Text>
          )}
        </View>

        {submitError ? (
          <View style={styles.submitErrorBanner}>
            <Ionicons
              name={ICONS.warning.outline}
              size={18}
              color={COLORS.danger}
            />
            <Text style={styles.submitErrorText}>{submitError}</Text>
          </View>
        ) : null}

        {/* Cancel and Submit Buttons Row */}
        <View style={styles.formButtonsRow}>
          <TouchableOpacity
            style={styles.cancelButton}
            onPress={handleCancelPress}
            activeOpacity={0.85}
          >
            <Ionicons
              name={ICONS.close.outline}
              size={20}
              color={COLORS.textSecondary}
            />
            <Text style={styles.cancelButtonText}>Cancel</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.submitButton}
            onPress={handleSubmit}
            activeOpacity={0.85}
          >
            <Ionicons
              name={editingToilet ? ICONS.edit.filled : ICONS.add.filled}
              size={20}
              color={COLORS.onPrimary}
            />
            <Text style={styles.submitButtonText}>
              {editingToilet ? 'Save Update' : 'Add Public Toilet'}
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  content: {
    padding: SPACING.md,
    gap: SPACING.md,
    paddingBottom: SPACING.xl,
  },
  headerBackButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.xs,
  },
  headerBackText: {
    color: COLORS.onPrimary,
    fontSize: FONT_SIZES.sm,
    fontWeight: '600',
  },
  editBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: COLORS.primaryLight,
    borderRadius: RADIUS.md,
    padding: SPACING.md,
    borderWidth: 1,
    borderColor: COLORS.primary,
    gap: SPACING.sm,
  },
  editBannerTextWrapper: {
    flex: 1,
  },
  editBannerTitle: {
    fontSize: FONT_SIZES.sm,
    fontWeight: '700',
    color: COLORS.primary,
  },
  editBannerSubtitle: {
    fontSize: FONT_SIZES.xs,
    color: COLORS.textSecondary,
    marginTop: 2,
  },
  card: {
    backgroundColor: COLORS.surface,
    borderRadius: RADIUS.lg,
    padding: SPACING.md,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  sectionTitle: {
    fontSize: FONT_SIZES.lg,
    fontWeight: '700',
    color: COLORS.text,
    marginBottom: SPACING.sm,
  },
  inputLabel: {
    fontSize: FONT_SIZES.sm,
    fontWeight: '600',
    color: COLORS.textSecondary,
    marginTop: SPACING.sm,
    marginBottom: 6,
  },
  textInput: {
    backgroundColor: COLORS.background,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: RADIUS.md,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
    minHeight: 46,
    fontSize: FONT_SIZES.md,
    color: COLORS.text,
  },
  multilineInput: {
    minHeight: 80,
    textAlignVertical: 'top',
  },
  inputError: {
    borderColor: COLORS.danger,
    backgroundColor: COLORS.dangerBg,
  },
  errorText: {
    fontSize: FONT_SIZES.xs,
    fontWeight: '600',
    color: COLORS.danger,
    marginTop: 6,
  },
  helperText: {
    fontSize: FONT_SIZES.xs,
    color: COLORS.textSecondary,
    lineHeight: 18,
    marginBottom: SPACING.sm,
  },
  toggleRow: {
    flexDirection: 'row',
    gap: SPACING.sm,
    marginBottom: SPACING.xs,
  },
  toggleOption: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    minHeight: 46,
    borderRadius: RADIUS.md,
    borderWidth: 1.5,
    paddingHorizontal: SPACING.sm,
  },
  fullWidthToggle: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    minHeight: 46,
    borderRadius: RADIUS.md,
    borderWidth: 1.5,
    paddingHorizontal: SPACING.md,
    marginBottom: SPACING.sm,
  },
  optionActive: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },
  optionInactive: {
    backgroundColor: COLORS.surface,
    borderColor: COLORS.border,
  },
  toggleOptionText: {
    fontSize: FONT_SIZES.sm,
    fontWeight: '700',
  },
  checkboxList: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: SPACING.sm,
    marginTop: 4,
  },
  checkboxChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    minHeight: 42,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.xs,
    borderRadius: RADIUS.md,
    borderWidth: 1,
  },
  checkboxLabel: {
    fontSize: FONT_SIZES.sm,
    fontWeight: '600',
  },
  hoursInputsRow: {
    flexDirection: 'row',
    gap: SPACING.sm,
  },
  hourColumn: {
    flex: 1,
  },
  miniMapWrapper: {
    height: 190,
    borderRadius: RADIUS.md,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: COLORS.border,
    marginTop: SPACING.xs,
  },
  miniMap: {
    flex: 1,
  },
  coordsText: {
    fontSize: FONT_SIZES.xs,
    fontWeight: '600',
    color: COLORS.textSecondary,
    marginTop: SPACING.xs,
    textAlign: 'center',
  },
  photoPreviewBox: {
    marginTop: SPACING.sm,
    gap: SPACING.xs,
  },
  photoPreview: {
    width: '100%',
    height: 180,
    borderRadius: RADIUS.md,
  },
  removePhotoButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
    paddingVertical: SPACING.xs,
  },
  removePhotoText: {
    fontSize: FONT_SIZES.xs,
    fontWeight: '700',
    color: COLORS.danger,
  },
  submitErrorBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm,
    backgroundColor: COLORS.dangerBg,
    borderRadius: RADIUS.md,
    padding: SPACING.md,
    borderWidth: 1,
    borderColor: COLORS.danger,
  },
  submitErrorText: {
    flex: 1,
    fontSize: FONT_SIZES.sm,
    fontWeight: '600',
    color: COLORS.danger,
  },
  formButtonsRow: {
    flexDirection: 'row',
    gap: SPACING.sm,
  },
  cancelButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    backgroundColor: COLORS.surface,
    borderWidth: 1.5,
    borderColor: COLORS.border,
    minHeight: 54,
    borderRadius: RADIUS.md,
    paddingHorizontal: SPACING.md,
  },
  cancelButtonText: {
    fontSize: FONT_SIZES.md,
    fontWeight: '700',
    color: COLORS.textSecondary,
  },
  submitButton: {
    flex: 2,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: SPACING.sm,
    backgroundColor: COLORS.primary,
    minHeight: 54,
    borderRadius: RADIUS.md,
    paddingHorizontal: SPACING.md,
  },
  submitButtonText: {
    fontSize: FONT_SIZES.md,
    fontWeight: '700',
    color: COLORS.onPrimary,
  },
});
