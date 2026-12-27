import React, { useEffect, useRef, useState } from 'react';
import {
  Modal,
  NativeScrollEvent,
  NativeSyntheticEvent,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import {
  COLORS,
  CORNER_CURVE,
  FONTS,
  FONT_SIZES,
  FONT_WEIGHTS,
  RADIUS,
  SIZES,
  SPACING,
} from '../constants/theme';
import { useAppContext } from '../context/AppContext';

interface RollingTimePickerModalProps {
  visible: boolean;
  title: string;
  value: string; // "HH:MM"
  onClose: () => void;
  onConfirm: (newTime: string) => void;
}

const HOURS = Array.from({ length: 24 }, (_, i) => String(i).padStart(2, '0'));
const MINUTES = Array.from({ length: 60 }, (_, i) =>
  String(i).padStart(2, '0')
);

const ITEM_HEIGHT = SIZES.wheelItemHeight;
const VISIBLE_ROWS = 5;
const WHEEL_HEIGHT = ITEM_HEIGHT * VISIBLE_ROWS;
const VERTICAL_PADDING = ITEM_HEIGHT * 2;

function parseTimeParts(value: string): { hourIndex: number; minuteIndex: number } {
  const parts = value.split(':');
  const parsedHour = Number(parts[0]);
  const parsedMinute = Number(parts[1]);

  const hourIndex =
    !Number.isNaN(parsedHour) && parsedHour >= 0 && parsedHour <= 23
      ? parsedHour
      : 7;
  const minuteIndex =
    !Number.isNaN(parsedMinute) && parsedMinute >= 0 && parsedMinute <= 59
      ? parsedMinute
      : 0;

  return { hourIndex, minuteIndex };
}

export function RollingTimePickerModal({
  visible,
  title,
  value,
  onClose,
  onConfirm,
}: RollingTimePickerModalProps) {
  const { t } = useAppContext();
  const hourScrollRef = useRef<React.ComponentRef<typeof ScrollView> | null>(
    null
  );
  const minuteScrollRef = useRef<React.ComponentRef<typeof ScrollView> | null>(
    null
  );

  const [hourIndex, setHourIndex] = useState<number>(7);
  const [minuteIndex, setMinuteIndex] = useState<number>(0);

  // Sync wheels to the current "HH:MM" value whenever the modal opens
  useEffect(() => {
    if (visible) {
      const initial = parseTimeParts(value);
      setHourIndex(initial.hourIndex);
      setMinuteIndex(initial.minuteIndex);

      const timer = setTimeout(() => {
        hourScrollRef.current?.scrollTo({
          y: initial.hourIndex * ITEM_HEIGHT,
          animated: false,
        });
        minuteScrollRef.current?.scrollTo({
          y: initial.minuteIndex * ITEM_HEIGHT,
          animated: false,
        });
      }, 40);

      return () => clearTimeout(timer);
    }
  }, [visible, value]);

  const handleHourScrollEnd = (
    event: NativeSyntheticEvent<NativeScrollEvent>
  ) => {
    const offsetY = event.nativeEvent.contentOffset.y;
    const clampedIndex = Math.max(
      0,
      Math.min(HOURS.length - 1, Math.round(offsetY / ITEM_HEIGHT))
    );
    setHourIndex(clampedIndex);
  };

  const handleMinuteScrollEnd = (
    event: NativeSyntheticEvent<NativeScrollEvent>
  ) => {
    const offsetY = event.nativeEvent.contentOffset.y;
    const clampedIndex = Math.max(
      0,
      Math.min(MINUTES.length - 1, Math.round(offsetY / ITEM_HEIGHT))
    );
    setMinuteIndex(clampedIndex);
  };

  const selectHourByTap = (index: number) => {
    setHourIndex(index);
    hourScrollRef.current?.scrollTo({
      y: index * ITEM_HEIGHT,
      animated: true,
    });
  };

  const selectMinuteByTap = (index: number) => {
    setMinuteIndex(index);
    minuteScrollRef.current?.scrollTo({
      y: index * ITEM_HEIGHT,
      animated: true,
    });
  };

  const handleConfirmPress = () => {
    const formatted = `${HOURS[hourIndex]}:${MINUTES[minuteIndex]}`;
    onConfirm(formatted);
    onClose();
  };

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onClose}
    >
      <View style={styles.backdrop}>
        <View style={styles.sheet}>
          <View style={styles.grabber} />
          <Text style={styles.title}>{title}</Text>
          <Text style={styles.subtitle}>{t.timePicker.subtitle}</Text>

          <View style={styles.wheelsWrapper}>
            {/* Center Selection Highlight Bar */}
            <View style={styles.selectionHighlight} pointerEvents="none" />

            {/* Hours Drum Wheel */}
            <View style={styles.wheelColumn}>
              <ScrollView
                ref={hourScrollRef}
                showsVerticalScrollIndicator={false}
                snapToInterval={ITEM_HEIGHT}
                decelerationRate="fast"
                contentContainerStyle={styles.wheelContent}
                onMomentumScrollEnd={handleHourScrollEnd}
                onScrollEndDrag={handleHourScrollEnd}
              >
                {HOURS.map((hour, index) => {
                  const isSelected = index === hourIndex;
                  return (
                    <TouchableOpacity
                      key={hour}
                      style={styles.wheelItem}
                      onPress={() => selectHourByTap(index)}
                      activeOpacity={0.7}
                    >
                      <Text
                        style={[
                          styles.wheelItemText,
                          isSelected
                            ? styles.wheelItemTextSelected
                            : styles.wheelItemTextMuted,
                        ]}
                      >
                        {hour}
                      </Text>
                    </TouchableOpacity>
                  );
                })}
              </ScrollView>
            </View>

            <Text style={styles.colonSeparator}>:</Text>

            {/* Minutes Drum Wheel */}
            <View style={styles.wheelColumn}>
              <ScrollView
                ref={minuteScrollRef}
                showsVerticalScrollIndicator={false}
                snapToInterval={ITEM_HEIGHT}
                decelerationRate="fast"
                contentContainerStyle={styles.wheelContent}
                onMomentumScrollEnd={handleMinuteScrollEnd}
                onScrollEndDrag={handleMinuteScrollEnd}
              >
                {MINUTES.map((minute, index) => {
                  const isSelected = index === minuteIndex;
                  return (
                    <TouchableOpacity
                      key={minute}
                      style={styles.wheelItem}
                      onPress={() => selectMinuteByTap(index)}
                      activeOpacity={0.7}
                    >
                      <Text
                        style={[
                          styles.wheelItemText,
                          isSelected
                            ? styles.wheelItemTextSelected
                            : styles.wheelItemTextMuted,
                        ]}
                      >
                        {minute}
                      </Text>
                    </TouchableOpacity>
                  );
                })}
              </ScrollView>
            </View>
          </View>

          <View style={styles.buttonsRow}>
            <Pressable
              style={({ pressed }) => [
                styles.cancelButton,
                pressed ? styles.cancelButtonPressed : null,
              ]}
              onPress={onClose}
            >
              <Text style={styles.cancelButtonText}>{t.common.cancel}</Text>
            </Pressable>

            <Pressable
              style={({ pressed }) => [
                styles.doneButton,
                pressed ? styles.doneButtonPressed : null,
              ]}
              onPress={handleConfirmPress}
            >
              <Text style={styles.doneButtonText}>{t.common.done}</Text>
            </Pressable>
          </View>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: COLORS.overlayBackdrop,
    justifyContent: 'flex-end',
  },
  sheet: {
    backgroundColor: COLORS.surface,
    borderTopLeftRadius: RADIUS.sheet,
    borderTopRightRadius: RADIUS.sheet,
    borderCurve: CORNER_CURVE,
    paddingTop: SPACING.sm + 2,
    paddingHorizontal: SPACING.lg,
    paddingBottom: SPACING.lg,
  },
  grabber: {
    width: SIZES.sheetGrabberWidth,
    height: SIZES.sheetGrabberHeight,
    borderRadius: RADIUS.full,
    backgroundColor: COLORS.iosGrabber,
    alignSelf: 'center',
    marginBottom: SPACING.md,
  },
  title: {
    fontFamily: FONTS.display,
    fontSize: FONT_SIZES.lg,
    fontWeight: FONT_WEIGHTS.bold,
    color: COLORS.text,
    textAlign: 'center',
  },
  subtitle: {
    fontFamily: FONTS.body,
    fontSize: FONT_SIZES.xs,
    color: COLORS.textSecondary,
    textAlign: 'center',
    marginTop: SPACING.xs,
    marginBottom: SPACING.md,
  },
  wheelsWrapper: {
    height: WHEEL_HEIGHT,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
    marginBottom: SPACING.lg,
  },
  selectionHighlight: {
    position: 'absolute',
    left: SPACING.lg,
    right: SPACING.lg,
    top: VERTICAL_PADDING,
    height: ITEM_HEIGHT,
    backgroundColor: COLORS.iosSecondaryFill,
    borderRadius: RADIUS.sm,
    borderCurve: CORNER_CURVE,
  },
  wheelColumn: {
    width: SIZES.miniMapSize,
    height: WHEEL_HEIGHT,
  },
  wheelContent: {
    paddingVertical: VERTICAL_PADDING,
  },
  wheelItem: {
    height: ITEM_HEIGHT,
    justifyContent: 'center',
    alignItems: 'center',
  },
  wheelItemText: {
    fontFamily: FONTS.display,
    fontSize: FONT_SIZES.xl,
  },
  wheelItemTextSelected: {
    color: COLORS.primary,
    fontWeight: FONT_WEIGHTS.bold,
  },
  wheelItemTextMuted: {
    color: COLORS.textMuted,
    fontWeight: FONT_WEIGHTS.medium,
  },
  colonSeparator: {
    fontFamily: FONTS.display,
    fontSize: FONT_SIZES.xl,
    fontWeight: FONT_WEIGHTS.bold,
    color: COLORS.primary,
    marginHorizontal: SPACING.sm,
  },
  buttonsRow: {
    flexDirection: 'row',
    gap: SPACING.sm,
  },
  cancelButton: {
    flex: 1,
    height: SIZES.appleButtonLg,
    borderRadius: RADIUS.buttonLg,
    borderCurve: CORNER_CURVE,
    backgroundColor: COLORS.iosSecondaryFill,
    justifyContent: 'center',
    alignItems: 'center',
  },
  cancelButtonPressed: {
    backgroundColor: COLORS.iosSecondaryFillPressed,
  },
  cancelButtonText: {
    fontFamily: FONTS.body,
    fontSize: FONT_SIZES.md,
    fontWeight: FONT_WEIGHTS.bold,
    color: COLORS.text,
  },
  doneButton: {
    flex: 1,
    height: SIZES.appleButtonLg,
    borderRadius: RADIUS.buttonLg,
    borderCurve: CORNER_CURVE,
    backgroundColor: COLORS.primary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  doneButtonPressed: {
    backgroundColor: COLORS.primaryDark,
  },
  doneButtonText: {
    fontFamily: FONTS.body,
    fontSize: FONT_SIZES.md,
    fontWeight: FONT_WEIGHTS.bold,
    color: COLORS.onPrimary,
  },
});
