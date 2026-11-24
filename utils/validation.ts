import { PaymentMethod, ToiletTypes } from '../types';

export interface ToiletFormDraft {
  name: string;
  address: string;
  description: string;
  isFree: boolean;
  priceText: string;
  paymentMethods: PaymentMethod[];
  is24Hours: boolean;
  openTime: string;
  closeTime: string;
  types: ToiletTypes;
  latitude: number | null;
  longitude: number | null;
  photoUri?: string;
}

export interface ToiletValidationErrors {
  name?: string;
  price?: string;
  paymentMethods?: string;
  openingHours?: string;
  types?: string;
  location?: string;
}

const TIME_24H_REGEX = /^([01]\d|2[0-3]):([0-5]\d)$/;

// Validates all form fields and returns an object with field-specific error messages.
export function validateToiletForm(
  draft: ToiletFormDraft
): ToiletValidationErrors {
  const errors: ToiletValidationErrors = {};

  if (!draft.name || draft.name.trim().length < 3) {
    errors.name = 'Please enter a toilet name (at least 3 characters).';
  }

  if (!draft.isFree) {
    const parsedPrice = Number(draft.priceText.replace(',', '.'));
    if (
      !draft.priceText.trim() ||
      Number.isNaN(parsedPrice) ||
      parsedPrice <= 0 ||
      parsedPrice > 500
    ) {
      errors.price =
        'Please enter a valid price in TRY (for example, 5 or 10).';
    }

    if (draft.paymentMethods.length === 0) {
      errors.paymentMethods =
        'Please select at least one payment method for a paid toilet.';
    }
  }

  if (!draft.is24Hours) {
    const isOpenValid = TIME_24H_REGEX.test(draft.openTime.trim());
    const isCloseValid = TIME_24H_REGEX.test(draft.closeTime.trim());
    if (!isOpenValid || !isCloseValid) {
      errors.openingHours =
        'Please enter valid 24-hour times in HH:MM format (e.g. 07:00 and 22:00).';
    }
  }

  const hasAnyType =
    draft.types.sit ||
    draft.types.squat ||
    draft.types.urinal ||
    draft.types.accessible;
  if (!hasAnyType) {
    errors.types = 'Please select at least one available toilet type.';
  }

  if (
    draft.latitude === null ||
    draft.longitude === null ||
    Number.isNaN(draft.latitude) ||
    Number.isNaN(draft.longitude) ||
    draft.latitude < 40.7 ||
    draft.latitude > 41.5 ||
    draft.longitude < 28.3 ||
    draft.longitude > 29.7
  ) {
    errors.location =
      'Please select a valid location within Istanbul on the map or use your GPS.';
  }

  return errors;
}

export function hasValidationErrors(errors: ToiletValidationErrors): boolean {
  return Object.keys(errors).length > 0;
}
