import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Marker } from 'react-native-maps';
import { COLORS, RADIUS, SIZES } from '../constants/theme';
import { ToiletWithTrust } from '../types';
import { isToiletOpenNow } from '../utils/openingHours';

interface ToiletMapMarkerProps {
  toilet: ToiletWithTrust;
  isSelected: boolean;
  onPress: () => void;
}

export function ToiletMapMarker({
  toilet,
  isSelected,
  onPress,
}: ToiletMapMarkerProps) {
  const isOpen = isToiletOpenNow(toilet.openingHours);
  const markerColor = isOpen ? COLORS.verified : COLORS.danger;

  const pinSize = isSelected ? SIZES.teardropSelected : SIZES.teardropIdle;
  const dotSize = isSelected
    ? SIZES.teardropSelectedDot
    : SIZES.teardropIdleDot;
  const halfPin = pinSize / 2;

  return (
    <Marker
      key={`${toilet.id}-${isSelected ? 'selected' : 'idle'}-${
        isOpen ? 'open' : 'closed'
      }`}
      coordinate={{
        latitude: toilet.latitude,
        longitude: toilet.longitude,
      }}
      anchor={{ x: 0.5, y: 0.88 }}
      onPress={onPress}
    >
      <View
        collapsable={false}
        style={isSelected ? styles.selectedCanvas : styles.idleCanvas}
      >
        <View
          style={[
            styles.teardropBody,
            {
              width: pinSize,
              height: pinSize,
              borderTopLeftRadius: halfPin,
              borderTopRightRadius: halfPin,
              borderBottomLeftRadius: halfPin,
              backgroundColor: markerColor,
            },
          ]}
        >
          <View
            style={[
              styles.innerDot,
              {
                width: dotSize,
                height: dotSize,
              },
            ]}
          />
        </View>
      </View>
    </Marker>
  );
}

const styles = StyleSheet.create({
  idleCanvas: {
    width: SIZES.teardropIdleCanvas,
    height: SIZES.teardropIdleCanvas,
    justifyContent: 'center',
    alignItems: 'center',
  },
  selectedCanvas: {
    width: SIZES.teardropSelectedCanvas,
    height: SIZES.teardropSelectedCanvas,
    justifyContent: 'center',
    alignItems: 'center',
  },
  teardropBody: {
    borderBottomRightRadius: 2,
    transform: [{ rotate: '45deg' }],
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1.5,
    borderColor: COLORS.surface,
  },
  innerDot: {
    borderRadius: RADIUS.full,
    backgroundColor: COLORS.pinInnerDot,
  },
});
