import {
  Confirmation,
  Review,
  Toilet,
  ToiletFormInput,
  ToiletWithTrust,
  User,
} from '../types';
import { calculateToiletTrust } from '../utils/trust';
import {
  DEFAULT_CURRENT_USER_ID,
  SEED_CONFIRMATIONS,
  SEED_REVIEWS,
  SEED_TOILETS,
  SEED_USERS,
} from './seed';
import {
  IBB_OFFICIAL_USER,
  IBB_OFFICIAL_USER_ID,
  IBB_SEED_TOILETS,
} from './ibbSeed';

const STORAGE_KEY = 'tuvalet_bul_web_v1';

interface WebDbState {
  users: User[];
  toilets: Toilet[];
  reviews: Review[];
  confirmations: Confirmation[];
  settings: Record<string, string>;
}

let memoryState: WebDbState | null = null;

function createEmptyState(): WebDbState {
  return {
    users: [],
    toilets: [],
    reviews: [],
    confirmations: [],
    settings: {},
  };
}

function readState(): WebDbState {
  if (typeof window !== 'undefined' && window.localStorage) {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as Partial<WebDbState>;
        return {
          users: Array.isArray(parsed.users) ? parsed.users : [],
          toilets: Array.isArray(parsed.toilets) ? parsed.toilets : [],
          reviews: Array.isArray(parsed.reviews) ? parsed.reviews : [],
          confirmations: Array.isArray(parsed.confirmations)
            ? parsed.confirmations
            : [],
          settings:
            parsed.settings && typeof parsed.settings === 'object'
              ? parsed.settings
              : {},
        };
      }
    } catch {
      // Fall back to in-memory store if localStorage is unavailable or corrupt.
    }
  }
  return memoryState ?? createEmptyState();
}

function writeState(state: WebDbState): void {
  memoryState = state;
  if (typeof window !== 'undefined' && window.localStorage) {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors in restricted browser contexts.
    }
  }
}

function ensureSeeded(state: WebDbState): WebDbState {
  let changed = false;

  if (state.toilets.length === 0) {
    const userIds = new Set(state.users.map((u) => u.id));
    for (const user of SEED_USERS) {
      if (!userIds.has(user.id)) {
        state.users.push({ ...user });
        userIds.add(user.id);
      }
    }
    state.toilets.push(...SEED_TOILETS.map((t) => ({ ...t })));
    state.reviews.push(...SEED_REVIEWS.map((r) => ({ ...r })));
    state.confirmations.push(...SEED_CONFIRMATIONS.map((c) => ({ ...c })));
    changed = true;
  }

  const hasIbbUser = state.users.some((u) => u.id === IBB_OFFICIAL_USER.id);
  if (!hasIbbUser) {
    state.users.push({ ...IBB_OFFICIAL_USER });
    changed = true;
  }

  const existingIds = new Set(state.toilets.map((t) => t.id));
  for (const ibbToilet of IBB_SEED_TOILETS) {
    if (!existingIds.has(ibbToilet.id)) {
      state.toilets.push({ ...ibbToilet });
      existingIds.add(ibbToilet.id);
      changed = true;
    }
  }

  if (changed) {
    writeState(state);
  }
  return state;
}

function loadReadyState(): WebDbState {
  return ensureSeeded(readState());
}

/**
 * Returns the current web storage state object for compatibility with database.ts.
 */
export async function getDatabase(): Promise<WebDbState> {
  return loadReadyState();
}

/**
 * Initializes and seeds localStorage-backed data on first web launch.
 */
export async function initDatabase(): Promise<void> {
  loadReadyState();
}

export async function getAllToiletsWithTrust(): Promise<ToiletWithTrust[]> {
  const state = loadReadyState();
  const sortedToilets = [...state.toilets].sort((a, b) =>
    b.createdAt.localeCompare(a.createdAt)
  );

  return sortedToilets.map((toilet) => {
    const toiletReviews = state.reviews.filter((r) => r.toiletId === toilet.id);
    const toiletConfirmations = state.confirmations.filter(
      (c) => c.toiletId === toilet.id
    );

    return {
      ...toilet,
      trust: calculateToiletTrust(
        toiletReviews,
        toiletConfirmations,
        toilet.id.startsWith('ibb-') || toilet.createdBy === IBB_OFFICIAL_USER_ID
      ),
    };
  });
}

export async function getReviewsByToiletId(toiletId: string): Promise<Review[]> {
  const state = loadReadyState();
  return state.reviews
    .filter((r) => r.toiletId === toiletId)
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}

export async function getConfirmationsByToiletId(
  toiletId: string
): Promise<Confirmation[]> {
  const state = loadReadyState();
  return state.confirmations
    .filter((c) => c.toiletId === toiletId)
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}

export async function insertToilet(
  input: ToiletFormInput,
  createdBy: string
): Promise<string> {
  const state = loadReadyState();
  const id = `toilet-${Date.now()}`;
  const now = new Date().toISOString();

  state.toilets.push({
    id,
    name: input.name.trim(),
    latitude: input.latitude,
    longitude: input.longitude,
    address: input.address?.trim() || undefined,
    isFree: input.isFree,
    price: input.isFree ? undefined : input.price,
    paymentMethods: [...input.paymentMethods],
    openingHours: { ...input.openingHours },
    types: { ...input.types },
    description: input.description?.trim() || undefined,
    photoUri: input.photoUri || undefined,
    directionClicks: 0,
    createdBy,
    createdAt: now,
    updatedAt: now,
  });

  writeState(state);
  return id;
}

export async function incrementToiletDirectionClicks(
  toiletId: string
): Promise<void> {
  const state = loadReadyState();
  const target = state.toilets.find((t) => t.id === toiletId);
  if (target) {
    target.directionClicks = (target.directionClicks ?? 0) + 1;
    writeState(state);
  }
}

export async function updateToilet(
  id: string,
  input: ToiletFormInput
): Promise<void> {
  const state = loadReadyState();
  const target = state.toilets.find((t) => t.id === id);
  if (!target) return;

  target.name = input.name.trim();
  target.latitude = input.latitude;
  target.longitude = input.longitude;
  target.address = input.address?.trim() || undefined;
  target.isFree = input.isFree;
  target.price = input.isFree ? undefined : input.price;
  target.paymentMethods = [...input.paymentMethods];
  target.openingHours = { ...input.openingHours };
  target.types = { ...input.types };
  target.description = input.description?.trim() || undefined;
  target.photoUri = input.photoUri || undefined;
  target.updatedAt = new Date().toISOString();

  writeState(state);
}

export async function upsertReview(
  toiletId: string,
  userId: string,
  rating: number,
  comment?: string
): Promise<void> {
  const state = loadReadyState();
  const now = new Date().toISOString();
  const existing = state.reviews.find(
    (r) => r.toiletId === toiletId && r.userId === userId
  );

  if (existing) {
    existing.rating = rating;
    existing.comment = comment?.trim() || undefined;
    existing.createdAt = now;
  } else {
    state.reviews.push({
      id: `rev-${Date.now()}`,
      toiletId,
      userId,
      rating,
      comment: comment?.trim() || undefined,
      createdAt: now,
    });
  }

  writeState(state);
}

export async function addConfirmation(
  toiletId: string,
  userId: string
): Promise<void> {
  const state = loadReadyState();
  const alreadyConfirmed = state.confirmations.some(
    (c) => c.toiletId === toiletId && c.userId === userId
  );
  if (alreadyConfirmed) return;

  state.confirmations.push({
    id: `conf-${Date.now()}`,
    toiletId,
    userId,
    createdAt: new Date().toISOString(),
  });
  writeState(state);
}

export async function getCurrentUser(): Promise<User> {
  const state = loadReadyState();
  const user = state.users.find((u) => u.id === DEFAULT_CURRENT_USER_ID);
  return user ?? { id: DEFAULT_CURRENT_USER_ID, displayName: 'Istanbul Explorer' };
}

export async function getAllUsers(): Promise<User[]> {
  const state = loadReadyState();
  return [...state.users];
}

export async function updateUserDisplayName(
  userId: string,
  displayName: string
): Promise<void> {
  const state = loadReadyState();
  const user = state.users.find((u) => u.id === userId);
  if (user) {
    user.displayName = displayName.trim();
    writeState(state);
  }
}

export async function getAllReviews(): Promise<Review[]> {
  const state = loadReadyState();
  return [...state.reviews].sort((a, b) =>
    b.createdAt.localeCompare(a.createdAt)
  );
}

export async function getAllConfirmations(): Promise<Confirmation[]> {
  const state = loadReadyState();
  return [...state.confirmations].sort((a, b) =>
    b.createdAt.localeCompare(a.createdAt)
  );
}

export async function getSavedLanguage(): Promise<'en' | 'tr'> {
  const state = loadReadyState();
  return state.settings.language === 'tr' ? 'tr' : 'en';
}

export async function saveLanguageSetting(lang: 'en' | 'tr'): Promise<void> {
  const state = loadReadyState();
  state.settings.language = lang;
  writeState(state);
}
