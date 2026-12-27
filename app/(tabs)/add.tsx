import React, { useCallback, useMemo, useRef, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TextInput,
  TouchableOpacity,
  Pressable,
  Image,
  Alert,
  BackHandler,
  Modal,
} from 'react-native';
import MapView, { MapPressEvent, Marker } from 'react-native-maps';
import * as ImagePicker from 'expo-image-picker';
import {
  Tabs,
  useFocusEffect,
  useLocalSearchParams,
  useRouter,
} from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { FontAwesome, Ionicons } from '@expo/vector-icons';
import {
  APPLE_SHADOWS,
  COLORS,
  CORNER_CURVE,
  FONTS,
  FONT_SIZES,
  FONT_WEIGHTS,
  ICONS,
  RADIUS,
  SIZES,
  SPACING,
  WHEELCHAIR_ICON,
  getIconName,
} from '../../constants/theme';
import { useAppContext } from '../../context/AppContext';
import { RollingTimePickerModal } from '../../components/RollingTimePickerModal';
import {
  PaymentMethod,
  Toilet,
  ToiletFormInput,
  ToiletTypes,
} from '../../types';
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
  { key: 'bankcard', label: 'Card' },
  { key: 'cash', label: 'Cash' },
];

const TYPE_OPTIONS: {
  key: keyof ToiletTypes;
  label: string;
  showWheelchair?: boolean;
}[] = [
  { key: 'sit', label: 'Sit' },
  { key: 'squat', label: 'Squat' },
  { key: 'urinal', label: 'Urinal' },
  { key: 'accessible', label: 'Accessible', showWheelchair: true },
];

export default function AddToiletScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { editId } = useLocalSearchParams<{ editId?: string }>();
  const {
    toilets,
    userLocation,
    language,
    t,
    requestUserLocation,
    addToilet,
    editToilet,
    setSelectedToiletId,
    showToast,
  } = useAppContext();

  const paymentOptions: { key: PaymentMethod; label: string }[] = [
    { key: 'istanbulkart', label: t.payments.istanbulkart },
    { key: 'bankcard', label: t.payments.bankcard },
    { key: 'cash', label: t.payments.cash },
  ];

  const typeOptions: {
    key: keyof ToiletTypes;
    label: string;
    showWheelchair?: boolean;
  }[] = [
    { key: 'sit', label: t.types.sit },
    { key: 'squat', label: t.types.squat },
    { key: 'urinal', label: t.types.urinal },
    { key: 'accessible', label: t.types.accessible, showWheelchair: true },
  ];

  const miniMapRef = useRef<MapView | null>(null);
  const fullMapRef = useRef<MapView | null>(null);
  const scrollViewRef = useRef<React.ComponentRef<typeof ScrollView> | null>(
    null
  );

  const editingToilet = useMemo(
    () => (editId ? toilets.find((t) => t.id === editId) ?? null : null),
    [editId, toilets]
  );

  const baselineDraft = useMemo(
    () => createFormDraftFromToilet(editingToilet),
    [editingToilet]
  );

  const [draft, setDraft] = useState<ToiletFormDraft>(() =>
    createFormDraftFromToilet(editingToilet)
  );
  const [usedGpsLocation, setUsedGpsLocation] = useState<boolean>(false);
  const [isMoreDetailsOpen, setIsMoreDetailsOpen] = useState<boolean>(false);
  const [isFullMapVisible, setIsFullMapVisible] = useState<boolean>(false);
  const [activeTimePicker, setActiveTimePicker] = useState<
    'openTime' | 'closeTime' | null
  >(null);
  const [errors, setErrors] = useState<ToiletValidationErrors>({});
  const [submitError, setSubmitError] = useState<string | null>(null);

  // Single reusable reset function used on screen enter, screen exit, cancel, and save.
  const applyFormReset = useCallback((toiletSource?: Toilet | null) => {
    const cleanDraft = createFormDraftFromToilet(toiletSource);
    setDraft(cleanDraft);
    setUsedGpsLocation(false);
    setIsMoreDetailsOpen(false);
    setIsFullMapVisible(false);
    setActiveTimePicker(null);
    setErrors({});
    setSubmitError(null);

    miniMapRef.current?.animateToRegion(
      {
        latitude: cleanDraft.latitude,
        longitude: cleanDraft.longitude,
        latitudeDelta: 0.015,
        longitudeDelta: 0.015,
      },
      300
    );
    scrollViewRef.current?.scrollTo({ y: 0, animated: false });
  }, []);

  const performCancelToList = useCallback(() => {
    applyFormReset(null);
    router.setParams({ editId: undefined });
    if (router.canGoBack()) {
      router.back();
    } else {
      router.navigate('/(tabs)/map');
    }
  }, [applyFormReset, router]);

  const handleCancelPress = useCallback(() => {
    if (isFormDraftModified(draft, baselineDraft)) {
      Alert.alert(
        t.add.discardTitle,
        t.add.discardBody,
        [
          { text: t.add.keepEditing, style: 'cancel' },
          {
            text: t.add.discard,
            style: 'destructive',
            onPress: performCancelToList,
          },
        ]
      );
    } else {
      performCancelToList();
    }
  }, [draft, baselineDraft, performCancelToList, t]);

  const cancelHandlerRef = useRef(handleCancelPress);
  cancelHandlerRef.current = handleCancelPress;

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
        setDraft(createFormDraftFromToilet(null));
        setUsedGpsLocation(false);
        setIsMoreDetailsOpen(false);
        setIsFullMapVisible(false);
        setActiveTimePicker(null);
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

  const syncMapsToCoordinates = (latitude: number, longitude: number) => {
    const region = {
      latitude,
      longitude,
      latitudeDelta: 0.015,
      longitudeDelta: 0.015,
    };
    miniMapRef.current?.animateToRegion(region, 400);
    fullMapRef.current?.animateToRegion(region, 400);
  };

  const handleMapPress = (event: MapPressEvent) => {
    const { coordinate } = event.nativeEvent;
    setDraft((prev) => ({
      ...prev,
      latitude: coordinate.latitude,
      longitude: coordinate.longitude,
    }));
    setUsedGpsLocation(false);
    miniMapRef.current?.animateToRegion(
      {
        latitude: coordinate.latitude,
        longitude: coordinate.longitude,
        latitudeDelta: 0.015,
        longitudeDelta: 0.015,
      },
      300
    );
  };

  const handleUseCurrentLocation = async () => {
    const coords = userLocation ?? (await requestUserLocation());
    if (!coords) {
      Alert.alert(t.add.gpsDeniedTitle, t.add.gpsDeniedBody);
      return;
    }

    setDraft((prev) => ({
      ...prev,
      latitude: coords.latitude,
      longitude: coords.longitude,
    }));
    setUsedGpsLocation(true);
    syncMapsToCoordinates(coords.latitude, coords.longitude);
  };

  const handlePickFromGallery = async () => {
    const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!permission.granted) {
      Alert.alert(t.add.photoDeniedTitle, t.add.photoDeniedBody);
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
      Alert.alert(t.add.cameraDeniedTitle, t.add.cameraDeniedBody);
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
    const validationErrors = validateToiletForm(draft, language);

    setErrors(validationErrors);
    if (hasValidationErrors(validationErrors)) {
      setSubmitError(t.add.checkFieldsError);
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
        showToast(t.add.updateToast);
        applyFormReset(null);
        router.setParams({ editId: undefined });
        router.navigate('/(tabs)/map');
      } else {
        const createdId = await addToilet(formInput);
        setSelectedToiletId(createdId);
        showToast(t.add.addToast);
        applyFormReset(null);
        router.navigate('/(tabs)/map');
      }
    } catch {
      setSubmitError(t.add.saveDbError);
    }
  };

  return (
    <View style={styles.screenContainer}>
      <Tabs.Screen
        options={{
          headerShown: true,
          tabBarStyle: { display: 'none' },
          headerTitle: editingToilet
            ? t.tabs.suggestHeader
            : t.tabs.addHeader,
          headerLeft: () => (
            <TouchableOpacity
              onPress={handleCancelPress}
              style={styles.headerBackButton}
              activeOpacity={0.7}
            >
              <Ionicons
                name={ICONS.back.outline}
                size={SIZES.mapButtonIcon + 4}
                color={COLORS.onPrimary}
              />
            </TouchableOpacity>
          ),
        }}
      />

      <ScrollView
        ref={scrollViewRef}
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
      >
        {/* PART 1: Toilet Details Card */}
        <View style={styles.card}>
          <Text style={styles.cardGroupTitle}>
            {t.add.toiletDetailsHeading}
          </Text>

          {/* 1. Toilet Name */}
          <View style={styles.sectionBlock}>
            <Text style={styles.fieldLabel}>{t.add.nameLabel}</Text>
            <TextInput
              style={[styles.textInput, errors.name ? styles.inputError : null]}
              placeholder={t.add.namePlaceholder}
              placeholderTextColor={COLORS.textMuted}
              value={draft.name}
              onChangeText={(text) => updateField('name', text)}
            />
            {errors.name ? (
              <Text style={styles.errorText}>{errors.name}</Text>
            ) : null}

            {/* 2. Address */}
            <Text style={[styles.fieldLabel, styles.fieldSpacingTop]}>
              {t.add.addressLabel}
            </Text>
            <TextInput
              style={styles.textInput}
              placeholder={t.add.addressPlaceholder}
              placeholderTextColor={COLORS.textMuted}
              value={draft.address}
              onChangeText={(text) => updateField('address', text)}
            />
          </View>

          <View style={styles.sectionDivider} />

          {/* 3. Map Point */}
          <View style={styles.sectionBlock}>
            <View style={styles.rowBetween}>
              <Text style={styles.fieldLabelNoMargin}>
                {t.add.mapPointLabel}
              </Text>

              <Pressable
                style={({ pressed }) => [
                  styles.gpsButton,
                  usedGpsLocation
                    ? pressed
                      ? styles.segmentBtnActivePressed
                      : styles.segmentBtnActive
                    : pressed
                      ? styles.gpsButtonTintedPressed
                      : styles.gpsButtonTinted,
                ]}
                onPress={handleUseCurrentLocation}
              >
                <Ionicons
                  name={getIconName(ICONS.myLocation, usedGpsLocation)}
                  size={SIZES.filterChipIcon}
                  color={usedGpsLocation ? COLORS.onPrimary : COLORS.primary}
                />
                <Text
                  style={[
                    styles.gpsButtonText,
                    {
                      color: usedGpsLocation
                        ? COLORS.onPrimary
                        : COLORS.primary,
                    },
                  ]}
                >
                  {t.add.useMyLocation}
                </Text>
              </Pressable>
            </View>

            <View style={styles.miniMapWrapper}>
              <MapView
                ref={miniMapRef}
                style={styles.miniMap}
                initialRegion={{
                  latitude: draft.latitude,
                  longitude: draft.longitude,
                  latitudeDelta: 0.015,
                  longitudeDelta: 0.015,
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

              {/* Full Screen Map Expand Button */}
              <Pressable
                style={({ pressed }) => [
                  styles.expandMapButton,
                  pressed ? styles.expandMapButtonPressed : null,
                ]}
                onPress={() => setIsFullMapVisible(true)}
                accessibilityLabel="Open full screen map"
              >
                <Ionicons
                  name={ICONS.expand.outline}
                  size={SIZES.detailIcon}
                  color={COLORS.text}
                />
              </Pressable>
            </View>

            <Text style={styles.mapHintText}>
              {t.add.mapHint(
                draft.latitude.toFixed(4),
                draft.longitude.toFixed(4)
              )}
            </Text>

            {errors.location ? (
              <Text style={styles.errorText}>{errors.location}</Text>
            ) : null}
          </View>

          <View style={styles.sectionDivider} />

          {/* 4. Entry Fee (Paid on left, Free on right; fee input box under Price text) */}
          <View style={styles.sectionBlock}>
            <Text style={styles.fieldLabel}>{t.add.entryFeeLabel}</Text>

            <View style={styles.segmentedRow}>
              <Pressable
                style={({ pressed }) => [
                  styles.segmentBtn,
                  !draft.isFree
                    ? pressed
                      ? styles.segmentBtnActivePressed
                      : styles.segmentBtnActive
                    : styles.segmentBtnInactive,
                ]}
                onPress={() => updateField('isFree', false)}
              >
                <Text
                  style={[
                    styles.segmentBtnText,
                    {
                      color: !draft.isFree
                        ? COLORS.onPrimary
                        : COLORS.text,
                    },
                  ]}
                >
                  {t.common.paid}
                </Text>
              </Pressable>

              <Pressable
                style={({ pressed }) => [
                  styles.segmentBtn,
                  draft.isFree
                    ? pressed
                      ? styles.segmentBtnActivePressed
                      : styles.segmentBtnActive
                    : styles.segmentBtnInactive,
                ]}
                onPress={() => updateField('isFree', true)}
              >
                <Text
                  style={[
                    styles.segmentBtnText,
                    {
                      color: draft.isFree
                        ? COLORS.onPrimary
                        : COLORS.text,
                    },
                  ]}
                >
                  {t.common.free}
                </Text>
              </Pressable>
            </View>

            {!draft.isFree ? (
              <View style={styles.paidDetailsBlock}>
                <Text style={styles.subFieldLabel}>{t.add.priceLabel}</Text>
                <View
                  style={[
                    styles.priceInputBoxUnderText,
                    errors.price ? styles.inputError : null,
                  ]}
                >
                  <Text style={styles.currencySymbol}>₺</Text>
                  <TextInput
                    style={styles.priceInput}
                    value={draft.priceText}
                    onChangeText={(text) => updateField('priceText', text)}
                    keyboardType="numeric"
                    placeholder="10"
                    placeholderTextColor={COLORS.textMuted}
                    maxLength={5}
                  />
                </View>
                {errors.price ? (
                  <Text style={styles.errorText}>{errors.price}</Text>
                ) : null}

                <Text style={[styles.subFieldLabel, styles.fieldSpacingTop]}>
                  {t.add.paymentMethodsLabel}
                </Text>
                <View style={styles.checkboxGrid}>
                  {paymentOptions.map((option) => {
                    const isSelected = draft.paymentMethods.includes(
                      option.key
                    );
                    return (
                      <Pressable
                        key={option.key}
                        style={({ pressed }) => [
                          styles.checkboxOption,
                          isSelected
                            ? pressed
                              ? styles.checkboxOptionSelectedPressed
                              : styles.checkboxOptionSelected
                            : pressed
                              ? styles.checkboxOptionUnselectedPressed
                              : styles.checkboxOptionUnselected,
                        ]}
                        onPress={() => togglePaymentMethod(option.key)}
                      >
                        <Ionicons
                          name={getIconName(ICONS.checkbox, isSelected)}
                          size={SIZES.detailIcon}
                          color={
                            isSelected ? COLORS.primary : COLORS.inactive
                          }
                        />
                        <Text
                          style={[
                            styles.checkboxLabel,
                            {
                              color: isSelected
                                ? COLORS.primary
                                : COLORS.text,
                            },
                          ]}
                        >
                          {option.label}
                        </Text>
                      </Pressable>
                    );
                  })}
                </View>
                {errors.paymentMethods ? (
                  <Text style={styles.errorText}>{errors.paymentMethods}</Text>
                ) : null}
              </View>
            ) : null}
          </View>

          <View style={styles.sectionDivider} />

          {/* 5. Opening Hours (Rolling Wheel Picker instead of keyboard typing) */}
          <View style={styles.sectionBlock}>
            <View style={styles.rowBetween}>
              <Text style={styles.fieldLabelNoMargin}>
                {t.add.openingHoursLabel}
              </Text>

              <Pressable
                style={({ pressed }) => [
                  styles.checkboxOption,
                  draft.is24Hours
                    ? pressed
                      ? styles.checkboxOptionSelectedPressed
                      : styles.checkboxOptionSelected
                    : pressed
                      ? styles.checkboxOptionUnselectedPressed
                      : styles.checkboxOptionUnselected,
                ]}
                onPress={() => updateField('is24Hours', !draft.is24Hours)}
              >
                <Ionicons
                  name={getIconName(ICONS.checkbox, draft.is24Hours)}
                  size={SIZES.detailIcon}
                  color={draft.is24Hours ? COLORS.primary : COLORS.inactive}
                />
                <Text
                  style={[
                    styles.checkboxLabel,
                    {
                      color: draft.is24Hours ? COLORS.primary : COLORS.text,
                    },
                  ]}
                >
                  {t.hours.open247}
                </Text>
              </Pressable>
            </View>

            {!draft.is24Hours ? (
              <View style={styles.hoursInputRow}>
                <View style={styles.hourInputGroup}>
                  <Text style={styles.subFieldLabel}>{t.add.opensLabel}</Text>
                  <Pressable
                    style={({ pressed }) => [
                      styles.rollingTimeSelector,
                      pressed ? styles.rollingTimeSelectorPressed : null,
                      errors.openingHours ? styles.inputError : null,
                    ]}
                    onPress={() => setActiveTimePicker('openTime')}
                  >
                    <Ionicons
                      name={ICONS.openNow.outline}
                      size={SIZES.detailIcon}
                      color={COLORS.primary}
                    />
                    <Text style={styles.rollingTimeText}>
                      {draft.openTime}
                    </Text>
                  </Pressable>
                </View>

                <Text style={styles.timeDash}>–</Text>

                <View style={styles.hourInputGroup}>
                  <Text style={styles.subFieldLabel}>{t.add.closesLabel}</Text>
                  <Pressable
                    style={({ pressed }) => [
                      styles.rollingTimeSelector,
                      pressed ? styles.rollingTimeSelectorPressed : null,
                      errors.openingHours ? styles.inputError : null,
                    ]}
                    onPress={() => setActiveTimePicker('closeTime')}
                  >
                    <Ionicons
                      name={ICONS.openNow.outline}
                      size={SIZES.detailIcon}
                      color={COLORS.primary}
                    />
                    <Text style={styles.rollingTimeText}>
                      {draft.closeTime}
                    </Text>
                  </Pressable>
                </View>
              </View>
            ) : null}

            {errors.openingHours ? (
              <Text style={styles.errorText}>{errors.openingHours}</Text>
            ) : null}
          </View>

          <View style={styles.sectionDivider} />

          {/* 6. Toilet Types */}
          <View style={styles.sectionBlock}>
            <Text style={styles.fieldLabel}>{t.add.toiletTypesLabel}</Text>

            <View style={styles.typesTwoColGrid}>
              {typeOptions.map((option) => {
                const isChecked = draft.types[option.key];
                return (
                  <Pressable
                    key={option.key}
                    style={({ pressed }) => [
                      styles.typeGridOption,
                      isChecked
                        ? pressed
                          ? styles.checkboxOptionSelectedPressed
                          : styles.checkboxOptionSelected
                        : pressed
                          ? styles.checkboxOptionUnselectedPressed
                          : styles.checkboxOptionUnselected,
                    ]}
                    onPress={() => toggleToiletType(option.key)}
                  >
                    <Ionicons
                      name={getIconName(ICONS.checkbox, isChecked)}
                      size={SIZES.detailIcon}
                      color={isChecked ? COLORS.primary : COLORS.inactive}
                    />
                    <Text
                      style={[
                        styles.checkboxLabel,
                        { color: isChecked ? COLORS.primary : COLORS.text },
                      ]}
                    >
                      {option.label}
                    </Text>
                    {option.showWheelchair ? (
                      <FontAwesome
                        name={WHEELCHAIR_ICON}
                        size={SIZES.compactIcon}
                        color={
                          isChecked ? COLORS.primary : COLORS.textSecondary
                        }
                      />
                    ) : null}
                  </Pressable>
                );
              })}
            </View>

            {errors.types ? (
              <Text style={styles.errorText}>{errors.types}</Text>
            ) : null}
          </View>
        </View>

        {/* PART 2: Collapsible "More details" Card (Photo & Description) */}
        <View style={styles.card}>
          <TouchableOpacity
            style={styles.moreDetailsHeader}
            onPress={() => setIsMoreDetailsOpen((prev) => !prev)}
            activeOpacity={0.75}
          >
            <Text style={styles.cardGroupTitleNoMargin}>
              {t.add.moreDetailsHeading}
            </Text>
            <Ionicons
              name={
                isMoreDetailsOpen
                  ? ICONS.chevronRight.outline
                  : ICONS.chevronDown.outline
              }
              size={SIZES.cardTrustIcon}
              color={COLORS.textSecondary}
            />
          </TouchableOpacity>

          {isMoreDetailsOpen ? (
            <View style={styles.moreDetailsBody}>
              <View style={styles.sectionDividerTop} />

              {/* Photo */}
              <Text style={styles.fieldLabel}>{t.add.photoLabel}</Text>
              {draft.photoUri ? (
                <View style={styles.photoPreviewContainer}>
                  <Image
                    source={{ uri: draft.photoUri }}
                    style={styles.photoPreview}
                    resizeMode="cover"
                  />
                  <TouchableOpacity
                    style={styles.removePhotoBadge}
                    onPress={() => updateField('photoUri', undefined)}
                    accessibilityLabel="Remove photo"
                    activeOpacity={0.85}
                  >
                    <Ionicons
                      name={ICONS.close.filled}
                      size={SIZES.cardTrustIcon}
                      color={COLORS.danger}
                    />
                  </TouchableOpacity>
                </View>
              ) : (
                <View style={styles.photoEmptyBox}>
                  <Ionicons
                    name={ICONS.image.outline}
                    size={SIZES.mapCircleButton}
                    color={COLORS.inactive}
                  />
                  <Text style={styles.photoEmptyText}>
                    {t.add.noPhotoSelected}
                  </Text>
                </View>
              )}

              <View style={styles.photoButtonsRow}>
                <Pressable
                  style={({ pressed }) => [
                    styles.photoActionBtn,
                    pressed ? styles.photoActionBtnPressed : null,
                  ]}
                  onPress={handlePickFromGallery}
                >
                  <Ionicons
                    name={getIconName(ICONS.image, Boolean(draft.photoUri))}
                    size={SIZES.detailIcon}
                    color={COLORS.primary}
                  />
                  <Text style={styles.photoActionBtnText}>{t.add.gallery}</Text>
                </Pressable>

                <Pressable
                  style={({ pressed }) => [
                    styles.photoActionBtn,
                    pressed ? styles.photoActionBtnPressed : null,
                  ]}
                  onPress={handleTakePhoto}
                >
                  <Ionicons
                    name={ICONS.camera.outline}
                    size={SIZES.detailIcon}
                    color={COLORS.primary}
                  />
                  <Text style={styles.photoActionBtnText}>{t.add.camera}</Text>
                </Pressable>
              </View>

              <View style={styles.sectionDivider} />

              {/* Description */}
              <Text style={styles.fieldLabel}>{t.add.descriptionLabel}</Text>
              <TextInput
                style={[styles.textInput, styles.multilineInput]}
                placeholder={t.add.descriptionPlaceholder}
                placeholderTextColor={COLORS.textMuted}
                value={draft.description}
                onChangeText={(text) => updateField('description', text)}
                multiline
                numberOfLines={3}
              />
            </View>
          ) : null}
        </View>

        {submitError ? (
          <View style={styles.submitErrorBanner}>
            <Ionicons
              name={ICONS.warning.outline}
              size={SIZES.detailIcon}
              color={COLORS.danger}
            />
            <Text style={styles.submitErrorText}>{submitError}</Text>
          </View>
        ) : null}
      </ScrollView>

      {/* Clean Fixed Bottom Bar (Apple Gray Cancel, Apple Filled Save) */}
      <View
        style={[
          styles.bottomBar,
          { paddingBottom: Math.max(insets.bottom, SPACING.sm) },
        ]}
      >
        <Pressable
          style={({ pressed }) => [
            styles.cancelBottomButton,
            pressed ? styles.cancelBottomButtonPressed : null,
          ]}
          onPress={handleCancelPress}
        >
          <Text style={styles.cancelBottomButtonText}>{t.common.cancel}</Text>
        </Pressable>

        <Pressable
          style={({ pressed }) => [
            styles.saveBottomButton,
            pressed ? styles.saveBottomButtonPressed : null,
          ]}
          onPress={handleSubmit}
        >
          <Text style={styles.saveBottomButtonText}>
            {editingToilet ? t.add.saveUpdateBtn : t.add.addToiletBtn}
          </Text>
        </Pressable>
      </View>

      {/* Rolling Wheel Time Picker Modal */}
      <RollingTimePickerModal
        visible={activeTimePicker !== null}
        title={
          activeTimePicker === 'openTime'
            ? t.add.selectOpenTitle
            : t.add.selectCloseTitle
        }
        value={
          activeTimePicker === 'openTime' ? draft.openTime : draft.closeTime
        }
        onClose={() => setActiveTimePicker(null)}
        onConfirm={(selectedTime) => {
          if (activeTimePicker) {
            updateField(activeTimePicker, selectedTime);
          }
        }}
      />

      {/* Full Screen Map Modal for Precise Location Picking */}
      <Modal
        visible={isFullMapVisible}
        animationType="slide"
        onRequestClose={() => setIsFullMapVisible(false)}
      >
        <View style={styles.fullMapContainer}>
          <MapView
            ref={fullMapRef}
            style={styles.fullMap}
            initialRegion={{
              latitude: draft.latitude,
              longitude: draft.longitude,
              latitudeDelta: 0.015,
              longitudeDelta: 0.015,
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
                const { latitude, longitude } = e.nativeEvent.coordinate;
                setDraft((prev) => ({ ...prev, latitude, longitude }));
                setUsedGpsLocation(false);
                miniMapRef.current?.animateToRegion(
                  {
                    latitude,
                    longitude,
                    latitudeDelta: 0.015,
                    longitudeDelta: 0.015,
                  },
                  300
                );
              }}
              pinColor={COLORS.primary}
            />
          </MapView>

          {/* Top Floating Close Button */}
          <View
            style={[
              styles.fullMapTopBar,
              { top: Math.max(insets.top, SPACING.md) },
            ]}
          >
            <Pressable
              style={({ pressed }) => [
                styles.fullMapCircleBtn,
                pressed ? styles.expandMapButtonPressed : null,
              ]}
              onPress={() => setIsFullMapVisible(false)}
              accessibilityLabel="Close full screen map"
            >
              <Ionicons
                name={ICONS.back.outline}
                size={SIZES.cardTrustIcon}
                color={COLORS.text}
              />
            </Pressable>

            <View style={styles.fullMapHintPill}>
              <Text style={styles.fullMapHintText}>
                {t.add.fullMapHint}
              </Text>
            </View>
          </View>

          {/* Floating My-Location Circle Button */}
          <Pressable
            onPress={handleUseCurrentLocation}
            accessibilityLabel={t.add.useMyLocation}
            style={({ pressed }) => [
              styles.fullMapMyLocationBtn,
              { bottom: Math.max(insets.bottom, SPACING.md) + SIZES.appleButtonLg + SPACING.md },
              pressed ? styles.fullMapMyLocationActive : styles.fullMapMyLocationIdle,
            ]}
          >
            {({ pressed }) => (
              <Ionicons
                name={getIconName(ICONS.myLocation, pressed)}
                size={SIZES.mapButtonIcon}
                color={pressed ? COLORS.onPrimary : COLORS.primary}
              />
            )}
          </Pressable>

          {/* Bottom Confirm Bar */}
          <View
            style={[
              styles.fullMapBottomBar,
              { paddingBottom: Math.max(insets.bottom, SPACING.md) },
            ]}
          >
            <Pressable
              style={({ pressed }) => [
                styles.saveBottomButton,
                pressed ? styles.saveBottomButtonPressed : null,
              ]}
              onPress={() => setIsFullMapVisible(false)}
            >
              <Text style={styles.saveBottomButtonText}>
                {t.add.confirmLocationBtn}
              </Text>
            </Pressable>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  screenContainer: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  headerBackButton: {
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.xs,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: SPACING.md,
    gap: SPACING.md,
    paddingBottom: SPACING.lg,
  },
  card: {
    backgroundColor: COLORS.surface,
    borderRadius: RADIUS.card,
    borderCurve: CORNER_CURVE,
    padding: SPACING.md,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: COLORS.border,
    ...APPLE_SHADOWS.card,
  },
  cardGroupTitle: {
    fontFamily: FONTS.display,
    fontSize: FONT_SIZES.lg,
    fontWeight: FONT_WEIGHTS.bold,
    color: COLORS.text,
    marginBottom: SPACING.md,
  },
  cardGroupTitleNoMargin: {
    fontFamily: FONTS.display,
    fontSize: FONT_SIZES.lg,
    fontWeight: FONT_WEIGHTS.bold,
    color: COLORS.text,
  },
  moreDetailsHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 2,
  },
  moreDetailsBody: {
    width: '100%',
  },
  sectionBlock: {
    width: '100%',
  },
  sectionDivider: {
    height: 1,
    backgroundColor: COLORS.border,
    marginVertical: SPACING.md,
  },
  sectionDividerTop: {
    height: 1,
    backgroundColor: COLORS.border,
    marginTop: SPACING.md,
    marginBottom: SPACING.md,
  },
  fieldLabel: {
    fontFamily: FONTS.body,
    fontSize: FONT_SIZES.sm,
    fontWeight: FONT_WEIGHTS.bold,
    color: COLORS.text,
    marginBottom: SPACING.xs + 2,
  },
  fieldLabelNoMargin: {
    fontFamily: FONTS.body,
    fontSize: FONT_SIZES.sm,
    fontWeight: FONT_WEIGHTS.bold,
    color: COLORS.text,
  },
  subFieldLabel: {
    fontFamily: FONTS.body,
    fontSize: FONT_SIZES.xs,
    fontWeight: FONT_WEIGHTS.detail,
    color: COLORS.textSecondary,
    marginBottom: SPACING.xs,
  },
  fieldSpacingTop: {
    marginTop: SPACING.sm + 2,
  },
  textInput: {
    fontFamily: FONTS.body,
    backgroundColor: COLORS.iosSecondaryFill,
    borderWidth: 1,
    borderColor: COLORS.transparent,
    borderRadius: RADIUS.md,
    borderCurve: CORNER_CURVE,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
    minHeight: SIZES.appleButtonMd,
    fontSize: FONT_SIZES.sm,
    color: COLORS.text,
  },
  multilineInput: {
    minHeight: SIZES.miniMapSize,
    textAlignVertical: 'top',
  },
  segmentedRow: {
    flexDirection: 'row',
    backgroundColor: COLORS.iosSecondaryFill,
    borderRadius: RADIUS.sm,
    borderCurve: CORNER_CURVE,
    padding: SIZES.segmentedTrackPadding,
    height: SIZES.segmentedControlHeight,
    gap: SPACING.xs,
  },
  segmentBtn: {
    flex: 1,
    borderRadius: RADIUS.xs,
    borderCurve: CORNER_CURVE,
    justifyContent: 'center',
    alignItems: 'center',
  },
  segmentBtnActive: {
    backgroundColor: COLORS.primary,
    ...APPLE_SHADOWS.segmentThumb,
  },
  segmentBtnActivePressed: {
    backgroundColor: COLORS.primaryDark,
  },
  segmentBtnInactive: {
    backgroundColor: COLORS.transparent,
  },
  segmentBtnText: {
    fontFamily: FONTS.body,
    fontSize: FONT_SIZES.sm,
    fontWeight: FONT_WEIGHTS.bold,
  },
  paidDetailsBlock: {
    marginTop: SPACING.sm + 2,
  },
  priceInputBoxUnderText: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.iosSecondaryFill,
    borderWidth: 1,
    borderColor: COLORS.transparent,
    borderRadius: RADIUS.md,
    borderCurve: CORNER_CURVE,
    paddingHorizontal: SPACING.md,
    height: SIZES.appleButtonMd,
    width: '100%',
  },
  currencySymbol: {
    fontFamily: FONTS.body,
    fontSize: FONT_SIZES.md,
    fontWeight: FONT_WEIGHTS.bold,
    color: COLORS.primary,
    marginRight: SPACING.xs,
  },
  priceInput: {
    flex: 1,
    fontFamily: FONTS.body,
    fontSize: FONT_SIZES.md,
    fontWeight: FONT_WEIGHTS.bold,
    color: COLORS.text,
    paddingVertical: 0,
  },
  checkboxGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: SPACING.xs + 2,
  },
  checkboxOption: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.xs,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
    borderRadius: RADIUS.md,
    borderCurve: CORNER_CURVE,
    borderWidth: 1,
  },
  checkboxOptionSelected: {
    backgroundColor: COLORS.iosTintedBg,
    borderColor: COLORS.primary,
  },
  checkboxOptionSelectedPressed: {
    backgroundColor: COLORS.iosTintedPressed,
    borderColor: COLORS.primary,
  },
  checkboxOptionUnselected: {
    backgroundColor: COLORS.iosSecondaryFill,
    borderColor: COLORS.transparent,
  },
  checkboxOptionUnselectedPressed: {
    backgroundColor: COLORS.iosSecondaryFillPressed,
    borderColor: COLORS.transparent,
  },
  checkboxLabel: {
    fontFamily: FONTS.body,
    fontSize: FONT_SIZES.xs,
    fontWeight: FONT_WEIGHTS.detail,
  },
  rowBetween: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  hoursInputRow: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    gap: SPACING.sm,
    marginTop: SPACING.sm,
  },
  hourInputGroup: {
    flex: 1,
  },
  rollingTimeSelector: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: SPACING.xs,
    backgroundColor: COLORS.iosSecondaryFill,
    borderWidth: 1,
    borderColor: COLORS.transparent,
    borderRadius: RADIUS.md,
    borderCurve: CORNER_CURVE,
    height: SIZES.appleButtonMd,
    paddingHorizontal: SPACING.sm,
  },
  rollingTimeSelectorPressed: {
    backgroundColor: COLORS.iosSecondaryFillPressed,
  },
  rollingTimeText: {
    fontFamily: FONTS.body,
    fontSize: FONT_SIZES.md,
    fontWeight: FONT_WEIGHTS.bold,
    color: COLORS.text,
  },
  timeDash: {
    fontFamily: FONTS.body,
    fontSize: FONT_SIZES.lg,
    fontWeight: FONT_WEIGHTS.bold,
    color: COLORS.textSecondary,
    paddingBottom: SPACING.sm,
  },
  typesTwoColGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: SPACING.sm,
  },
  typeGridOption: {
    width: '48%',
    flexGrow: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.xs,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm + 2,
    borderRadius: RADIUS.md,
    borderCurve: CORNER_CURVE,
    borderWidth: 1,
  },
  gpsButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.xs,
    height: SIZES.appleButtonSm,
    paddingHorizontal: SPACING.md,
    borderRadius: RADIUS.full,
  },
  gpsButtonTinted: {
    backgroundColor: COLORS.iosTintedBg,
  },
  gpsButtonTintedPressed: {
    backgroundColor: COLORS.iosTintedPressed,
  },
  gpsButtonText: {
    fontFamily: FONTS.body,
    fontSize: FONT_SIZES.xs,
    fontWeight: FONT_WEIGHTS.bold,
  },
  miniMapWrapper: {
    width: '100%',
    height: 155,
    borderRadius: RADIUS.lg,
    borderCurve: CORNER_CURVE,
    overflow: 'hidden',
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: COLORS.border,
    marginTop: SPACING.sm,
    position: 'relative',
  },
  miniMap: {
    flex: 1,
  },
  expandMapButton: {
    position: 'absolute',
    top: SPACING.sm,
    right: SPACING.sm,
    width: SIZES.appleButtonSm,
    height: SIZES.appleButtonSm,
    borderRadius: RADIUS.sm,
    borderCurve: CORNER_CURVE,
    backgroundColor: COLORS.surface,
    justifyContent: 'center',
    alignItems: 'center',
    ...APPLE_SHADOWS.floating,
  },
  expandMapButtonPressed: {
    backgroundColor: COLORS.iosSecondaryFill,
  },
  mapHintText: {
    fontFamily: FONTS.body,
    fontSize: FONT_SIZES.xs,
    color: COLORS.textSecondary,
    marginTop: SPACING.xs,
  },
  photoPreviewContainer: {
    width: '100%',
    height: 150,
    borderRadius: RADIUS.lg,
    borderCurve: CORNER_CURVE,
    overflow: 'hidden',
    position: 'relative',
    marginBottom: SPACING.sm,
  },
  photoPreview: {
    width: '100%',
    height: '100%',
  },
  removePhotoBadge: {
    position: 'absolute',
    top: SPACING.sm,
    right: SPACING.sm,
    backgroundColor: COLORS.surface,
    borderRadius: RADIUS.full,
    padding: 2,
  },
  photoEmptyBox: {
    width: '100%',
    height: 92,
    borderRadius: RADIUS.lg,
    borderCurve: CORNER_CURVE,
    backgroundColor: COLORS.iosSecondaryFill,
    borderWidth: 1,
    borderStyle: 'dashed',
    borderColor: COLORS.borderStrong,
    justifyContent: 'center',
    alignItems: 'center',
    gap: SPACING.xs,
    marginBottom: SPACING.sm,
  },
  photoEmptyText: {
    fontFamily: FONTS.body,
    fontSize: FONT_SIZES.xs,
    fontWeight: FONT_WEIGHTS.medium,
    color: COLORS.textSecondary,
  },
  photoButtonsRow: {
    flexDirection: 'row',
    gap: SPACING.sm,
  },
  photoActionBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: SPACING.xs,
    height: SIZES.appleButtonMd,
    borderRadius: RADIUS.md,
    borderCurve: CORNER_CURVE,
    backgroundColor: COLORS.iosTintedBg,
  },
  photoActionBtnPressed: {
    backgroundColor: COLORS.iosTintedPressed,
  },
  photoActionBtnText: {
    fontFamily: FONTS.body,
    fontSize: FONT_SIZES.sm,
    fontWeight: FONT_WEIGHTS.bold,
    color: COLORS.primary,
  },
  inputError: {
    borderWidth: 1,
    borderColor: COLORS.danger,
    backgroundColor: COLORS.dangerBg,
  },
  errorText: {
    fontFamily: FONTS.body,
    fontSize: FONT_SIZES.xs,
    fontWeight: FONT_WEIGHTS.detail,
    color: COLORS.danger,
    marginTop: SPACING.xs,
  },
  submitErrorBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm,
    backgroundColor: COLORS.dangerBg,
    borderRadius: RADIUS.lg,
    borderCurve: CORNER_CURVE,
    padding: SPACING.md,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: COLORS.danger,
  },
  submitErrorText: {
    flex: 1,
    fontFamily: FONTS.body,
    fontSize: FONT_SIZES.sm,
    fontWeight: FONT_WEIGHTS.detail,
    color: COLORS.danger,
  },
  bottomBar: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm,
    paddingHorizontal: SPACING.md,
    paddingTop: SPACING.sm,
    backgroundColor: COLORS.surface,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: COLORS.border,
  },
  cancelBottomButton: {
    flex: 1,
    height: SIZES.appleButtonLg,
    borderRadius: RADIUS.buttonLg,
    borderCurve: CORNER_CURVE,
    backgroundColor: COLORS.iosSecondaryFill,
    justifyContent: 'center',
    alignItems: 'center',
  },
  cancelBottomButtonPressed: {
    backgroundColor: COLORS.iosSecondaryFillPressed,
  },
  cancelBottomButtonText: {
    fontFamily: FONTS.body,
    fontSize: FONT_SIZES.md,
    fontWeight: FONT_WEIGHTS.bold,
    color: COLORS.text,
  },
  saveBottomButton: {
    flex: 1,
    height: SIZES.appleButtonLg,
    borderRadius: RADIUS.buttonLg,
    borderCurve: CORNER_CURVE,
    backgroundColor: COLORS.primary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  saveBottomButtonPressed: {
    backgroundColor: COLORS.primaryDark,
  },
  saveBottomButtonText: {
    fontFamily: FONTS.body,
    fontSize: FONT_SIZES.md,
    fontWeight: FONT_WEIGHTS.bold,
    color: COLORS.onPrimary,
  },
  fullMapContainer: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  fullMap: {
    flex: 1,
  },
  fullMapTopBar: {
    position: 'absolute',
    left: SPACING.md,
    right: SPACING.md,
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm,
  },
  fullMapCircleBtn: {
    width: SIZES.headerCircleButton,
    height: SIZES.headerCircleButton,
    borderRadius: RADIUS.full,
    backgroundColor: COLORS.surface,
    justifyContent: 'center',
    alignItems: 'center',
    ...APPLE_SHADOWS.floating,
  },
  fullMapHintPill: {
    backgroundColor: COLORS.surface,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
    borderRadius: RADIUS.full,
    ...APPLE_SHADOWS.floating,
  },
  fullMapHintText: {
    fontFamily: FONTS.body,
    fontSize: FONT_SIZES.xs,
    fontWeight: FONT_WEIGHTS.detail,
    color: COLORS.text,
  },
  fullMapMyLocationBtn: {
    position: 'absolute',
    right: SPACING.md,
    width: SIZES.headerCircleButton,
    height: SIZES.headerCircleButton,
    borderRadius: RADIUS.full,
    justifyContent: 'center',
    alignItems: 'center',
    ...APPLE_SHADOWS.floating,
  },
  fullMapMyLocationIdle: {
    backgroundColor: COLORS.surface,
  },
  fullMapMyLocationActive: {
    backgroundColor: COLORS.primary,
  },
  fullMapBottomBar: {
    paddingHorizontal: SPACING.md,
    paddingTop: SPACING.sm,
    backgroundColor: COLORS.surface,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: COLORS.border,
  },
});
