import { Language, TRANSLATIONS } from '../constants/translations';
import { OpeningHours } from '../types';

function parseTimeToMinutes(timeStr?: string): number | null {
  if (!timeStr) return null;
  const parts = timeStr.split(':');
  if (parts.length !== 2) return null;

  const hours = Number(parts[0]);
  const minutes = Number(parts[1]);
  if (
    Number.isNaN(hours) ||
    Number.isNaN(minutes) ||
    hours < 0 ||
    hours > 23 ||
    minutes < 0 ||
    minutes > 59
  ) {
    return null;
  }

  return hours * 60 + minutes;
}

// Checks if a toilet is open right now based on its openingHours object.
export function isToiletOpenNow(
  openingHours: OpeningHours,
  now: Date = new Date()
): boolean {
  if (openingHours.is24Hours) {
    return true;
  }

  const openMinutes = parseTimeToMinutes(openingHours.openTime);
  const closeMinutes = parseTimeToMinutes(openingHours.closeTime);
  if (openMinutes === null || closeMinutes === null) {
    return false;
  }

  const currentMinutes = now.getHours() * 60 + now.getMinutes();

  // Standard daytime schedule (e.g. 07:00 to 23:00)
  if (closeMinutes >= openMinutes) {
    return currentMinutes >= openMinutes && currentMinutes <= closeMinutes;
  }

  // Overnight schedule crossing midnight (e.g. 08:00 to 01:00)
  return currentMinutes >= openMinutes || currentMinutes <= closeMinutes;
}

export function formatOpeningHours(
  openingHours: OpeningHours,
  language: Language = 'en'
): string {
  const t = TRANSLATIONS[language];
  if (openingHours.is24Hours) {
    return t.hours.label247;
  }
  if (openingHours.openTime && openingHours.closeTime) {
    return `${openingHours.openTime} - ${openingHours.closeTime}`;
  }
  return t.hours.notSpecified;
}
