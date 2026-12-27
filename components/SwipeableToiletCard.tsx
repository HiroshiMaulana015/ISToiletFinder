import React, { useRef } from 'react';
import {
  Animated,
  PanResponder,
  StyleProp,
  ViewStyle,
} from 'react-native';
import { ToiletWithTrust } from '../types';
import { ToiletCard } from './ToiletCard';

interface SwipeableToiletCardProps {
  toilet: ToiletWithTrust;
  distanceKm: number;
  onPress: () => void;
  onSwipeLeftToDetail: () => void;
  onPressDirections?: () => void;
  onPressDetails?: () => void;
  style?: StyleProp<ViewStyle>;
}

export function SwipeableToiletCard({
  toilet,
  distanceKm,
  onPress,
  onSwipeLeftToDetail,
  onPressDirections,
  onPressDetails,
  style,
}: SwipeableToiletCardProps) {
  const translateX = useRef(new Animated.Value(0)).current;
  const onSwipeRef = useRef(onSwipeLeftToDetail);
  onSwipeRef.current = onSwipeLeftToDetail;

  const shouldCaptureSwipeLeft = (
    _: unknown,
    gestureState: { dx: number; dy: number }
  ) =>
    gestureState.dx < -15 &&
    Math.abs(gestureState.dx) > Math.abs(gestureState.dy) * 1.5;

  const panResponder = useRef(
    PanResponder.create({
      onMoveShouldSetPanResponder: shouldCaptureSwipeLeft,
      onMoveShouldSetPanResponderCapture: shouldCaptureSwipeLeft,
      onPanResponderMove: (_, gestureState) => {
        if (gestureState.dx < 0) {
          translateX.setValue(Math.max(gestureState.dx, -90));
        }
      },
      onPanResponderRelease: (_, gestureState) => {
        if (gestureState.dx < -55) {
          Animated.timing(translateX, {
            toValue: 0,
            duration: 150,
            useNativeDriver: true,
          }).start(() => {
            onSwipeRef.current();
          });
        } else {
          Animated.spring(translateX, {
            toValue: 0,
            useNativeDriver: true,
          }).start();
        }
      },
      onPanResponderTerminate: () => {
        Animated.spring(translateX, {
          toValue: 0,
          useNativeDriver: true,
        }).start();
      },
    })
  ).current;

  return (
    <Animated.View
      style={{ transform: [{ translateX }] }}
      {...panResponder.panHandlers}
    >
      <ToiletCard
        toilet={toilet}
        distanceKm={distanceKm}
        onPress={onPress}
        onPressDirections={onPressDirections}
        onPressDetails={onPressDetails}
        style={style}
      />
    </Animated.View>
  );
}
