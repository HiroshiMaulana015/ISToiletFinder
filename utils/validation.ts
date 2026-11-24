import { ISTANBUL_INITIAL_REGION } from '../constants/theme';
import { PaymentMethod, Toilet, ToiletTypes } from '../types';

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
  latitude: number;
  longitude: number;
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

export const INITIAL_TOILET_FORM_DRAFT: ToiletFormDraft = {
  name: '',
  address: '',
  description: '',
  isFree: false,
  priceText: '5',
  paymentMethods: ['istanbulkart'],
  is24Hours: false,
  openTime: '07:00',
  closeTime: '22:00',
  types: {
    sit: true,
    squat: false,
    urinal: false,
    accessible: false,
  },
  latitude: ISTANBUL_INITIAL_REGION.latitude,
  longitude: ISTANBUL_INITIAL_REGION.longitude,
  photoUri: undefined,
};

// Centralized factory that builds a clean initial form state (either blank defaults or a toilet's current values).
export function createFormDraftFromToilet(
  toilet?: Toilet | null
): ToiletFormDraft {
  if (!toilet) {
    return {
      ...INITIAL_TOILET_FORM_DRAFT,
      paymentMethods: [...INITIAL_TOILET_FORM_DRAFT.paymentMethods],
      types: { ...INITIAL_TOILET_FORM_DRAFT.types },
    };
  }

  return {
    name: toilet.name,
    address: toilet.address ?? '',
    description: toilet.description ?? '',
    isFree: toilet.isFree,
    priceText: toilet.price !== undefined ? String(toilet.price) : '5',
    paymentMethods: [...toilet.paymentMethods],
    is24Hours: toilet.openingHours.is24Hours,
    openTime: toilet.openingHours.openTime ?? '07:00',
    closeTime: toilet.openingHours.closeTime ?? '22:00',
    types: { ...toilet.types },
    latitude: toilet.latitude,
    longitude: toilet.longitude,
    photoUri: toilet.photoUri,
  };
}

// Checks whether the user has modified any field compared to the form's starting state.
export function isFormDraftModified(
  current: ToiletFormDraft,
  baseline: ToiletFormDraft
): boolean {
  if (
    current.name !== baseline.name ||
    current.address !== baseline.address ||
    current.description !== baseline.description ||
    current.isFree !== baseline.isFree ||
    current.priceText !== baseline.priceText ||
    current.is24Hours !== baseline.is24Hours ||
    current.openTime !== baseline.openTime ||
    current.closeTime !== baseline.closeTime ||
    current.photoUri !== baseline.photoUri ||
    Math.abs(current.latitude - baseline.latitude) > 0.00001 ||
    Math.abs(current.longitude - baseline.longitude) > 0.00001
  ) {
    return true;
  }

  if (
    current.types.sit !== baseline.types.sit ||
    current.types.squat !== baseline.types.squat ||
    current.types.urinal !== baseline.types.urinal ||
    current.types.accessible !== baseline.types.accessible
  ) {
    return true;
  }

  if (current.paymentMethods.length !== baseline.paymentMethods.length) {
    return true;
  }
  const sortedCurrentMethods = [...current.paymentMethods].sort().join(',');
  const sortedBaselineMethods = [...baseline.paymentMethods].sort().join(',');
  return sortedCurrentMethods !== sortedBaselineMethods;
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
