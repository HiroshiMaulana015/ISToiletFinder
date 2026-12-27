// Core data models for Toilet Finder.

export type PaymentMethod = 'istanbulkart' | 'bankcard' | 'cash';

export interface OpeningHours {
  is24Hours: boolean;
  openTime?: string;  // "HH:MM" in 24-hour format (e.g. "07:00"), used when is24Hours is false
  closeTime?: string; // "HH:MM" in 24-hour format (e.g. "23:00"), used when is24Hours is false
}

export interface ToiletTypes {
  squat: boolean;
  sit: boolean;
  urinal: boolean;
  accessible: boolean;
}

export interface Toilet {
  id: string;
  name: string;
  latitude: number;
  longitude: number;
  address?: string;
  isFree: boolean;
  price?: number; // Price in TRY, only present when isFree is false
  paymentMethods: PaymentMethod[];
  openingHours: OpeningHours;
  types: ToiletTypes;
  description?: string;
  photoUri?: string;
  directionClicks: number;
  createdBy: string;
  createdAt: string;
  updatedAt: string;
}

export interface Review {
  id: string;
  toiletId: string;
  userId: string;
  rating: number; // Integer from 1 to 5
  comment?: string;
  createdAt: string;
}

export interface Confirmation {
  id: string;
  toiletId: string;
  userId: string;
  createdAt: string;
}

export interface User {
  id: string;
  displayName: string;
}

export interface ToiletTrustInfo {
  isVerified: boolean;
  badgeLabel: 'Verified' | 'Unverified' | 'İBB';
  averageRating: number;
  ratingCount: number;
  confirmationCount: number;
}

export interface ToiletWithTrust extends Toilet {
  trust: ToiletTrustInfo;
}

export interface ToiletFormInput {
  name: string;
  latitude: number;
  longitude: number;
  address?: string;
  isFree: boolean;
  price?: number;
  paymentMethods: PaymentMethod[];
  openingHours: OpeningHours;
  types: ToiletTypes;
  description?: string;
  photoUri?: string;
}
