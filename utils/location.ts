import { Alert, Linking, Platform } from 'react-native';
import { Language, TRANSLATIONS } from '../constants/translations';

export interface UserCoordinates {
  latitude: number;
  longitude: number;
}

const EARTH_RADIUS_KM = 6371;

function degreesToRadians(degrees: number): number {
  return (degrees * Math.PI) / 180;
}

// Calculates straight-line distance in kilometers between two GPS points using the Haversine formula.
export function calculateDistanceKm(
  fromLat: number,
  fromLon: number,
  toLat: number,
  toLon: number
): number {
  const dLat = degreesToRadians(toLat - fromLat);
  const dLon = degreesToRadians(toLon - fromLon);

  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(degreesToRadians(fromLat)) *
      Math.cos(degreesToRadians(toLat)) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);

  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return EARTH_RADIUS_KM * c;
}

// Calculates straight-line distance in meters between two GPS points.
export function calculateDistanceMeters(
  from: UserCoordinates,
  to: UserCoordinates
): number {
  return (
    calculateDistanceKm(from.latitude, from.longitude, to.latitude, to.longitude) *
    1000
  );
}

// Formats a distance in km into a readable label (e.g. "450 m" or "2.3 km").
export function formatDistance(distanceKm: number): string {
  if (distanceKm < 1) {
    const meters = Math.max(10, Math.round(distanceKm * 1000));
    return `${meters} m`;
  }
  return `${distanceKm.toFixed(1)} km`;
}

// Launches the device's native maps application pointed at the toilet's coordinates.
export async function openToiletDirections(
  latitude: number,
  longitude: number,
  name: string,
  language: Language = 'en'
): Promise<void> {
  const encodedLabel = encodeURIComponent(name);

  const nativeUrl = Platform.select({
    ios: `maps:0,0?q=${encodedLabel}@${latitude},${longitude}`,
    android: `geo:0,0?q=${latitude},${longitude}(${encodedLabel})`,
  });
  const webFallbackUrl = `https://www.google.com/maps/dir/?api=1&destination=${latitude},${longitude}`;

  try {
    if (nativeUrl && (await Linking.canOpenURL(nativeUrl))) {
      await Linking.openURL(nativeUrl);
    } else {
      await Linking.openURL(webFallbackUrl);
    }
  } catch {
    const t = TRANSLATIONS[language];
    Alert.alert(t.maps.couldNotOpenTitle, t.maps.couldNotOpenBody);
  }
}
