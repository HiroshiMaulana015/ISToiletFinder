import * as SQLite from 'expo-sqlite';
import {
  Confirmation,
  OpeningHours,
  PaymentMethod,
  Review,
  Toilet,
  ToiletFormInput,
  ToiletTypes,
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

const DATABASE_NAME = 'tuvalet_bul.db';

interface ToiletRow {
  id: string;
  name: string;
  latitude: number;
  longitude: number;
  address: string | null;
  isFree: number;
  price: number | null;
  paymentMethods: string;
  openingHours: string;
  types: string;
  description: string | null;
  photoUri: string | null;
  directionClicks: number | null;
  createdBy: string;
  createdAt: string;
  updatedAt: string;
}

interface ReviewRow {
  id: string;
  toiletId: string;
  userId: string;
  rating: number;
  comment: string | null;
  createdAt: string;
}

let dbInstance: SQLite.SQLiteDatabase | null = null;

export async function getDatabase(): Promise<SQLite.SQLiteDatabase> {
  if (!dbInstance) {
    dbInstance = await SQLite.openDatabaseAsync(DATABASE_NAME);
  }
  return dbInstance;
}

// Creates all tables and seeds initial Istanbul toilets on first app launch.
export async function initDatabase(): Promise<void> {
  const db = await getDatabase();

  await db.execAsync(`
    PRAGMA journal_mode = WAL;

    CREATE TABLE IF NOT EXISTS users (
      id TEXT PRIMARY KEY NOT NULL,
      displayName TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS toilets (
      id TEXT PRIMARY KEY NOT NULL,
      name TEXT NOT NULL,
      latitude REAL NOT NULL,
      longitude REAL NOT NULL,
      address TEXT,
      isFree INTEGER NOT NULL,
      price REAL,
      paymentMethods TEXT NOT NULL,
      openingHours TEXT NOT NULL,
      types TEXT NOT NULL,
      description TEXT,
      photoUri TEXT,
      directionClicks INTEGER NOT NULL DEFAULT 0,
      createdBy TEXT NOT NULL,
      createdAt TEXT NOT NULL,
      updatedAt TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS reviews (
      id TEXT PRIMARY KEY NOT NULL,
      toiletId TEXT NOT NULL,
      userId TEXT NOT NULL,
      rating INTEGER NOT NULL,
      comment TEXT,
      createdAt TEXT NOT NULL,
      UNIQUE(toiletId, userId)
    );

    CREATE TABLE IF NOT EXISTS confirmations (
      id TEXT PRIMARY KEY NOT NULL,
      toiletId TEXT NOT NULL,
      userId TEXT NOT NULL,
      createdAt TEXT NOT NULL,
      UNIQUE(toiletId, userId)
    );

    CREATE TABLE IF NOT EXISTS app_settings (
      key TEXT PRIMARY KEY NOT NULL,
      value TEXT NOT NULL
    );
  `);

  const columns = await db.getAllAsync<{ name: string }>(
    'PRAGMA table_info(toilets)'
  );
  const hasDirectionClicks = columns.some(
    (col) => col.name === 'directionClicks'
  );
  if (!hasDirectionClicks) {
    await db.execAsync(
      'ALTER TABLE toilets ADD COLUMN directionClicks INTEGER NOT NULL DEFAULT 0'
    );
    for (const seedToilet of SEED_TOILETS) {
      await db.runAsync(
        'UPDATE toilets SET directionClicks = ? WHERE id = ?',
        seedToilet.directionClicks,
        seedToilet.id
      );
    }
  }

  const countRow = await db.getFirstAsync<{ count: number }>(
    'SELECT COUNT(*) as count FROM toilets'
  );

  if (!countRow || countRow.count === 0) {
    await seedInitialData(db);
  }

  const ibbCountRow = await db.getFirstAsync<{ count: number }>(
    "SELECT COUNT(*) as count FROM toilets WHERE id LIKE 'ibb-%'"
  );

  if (!ibbCountRow || ibbCountRow.count < IBB_SEED_TOILETS.length) {
    await seedIbbData(db);
  }
}

async function seedInitialData(db: SQLite.SQLiteDatabase): Promise<void> {
  for (const user of SEED_USERS) {
    await db.runAsync(
      'INSERT OR IGNORE INTO users (id, displayName) VALUES (?, ?)',
      user.id,
      user.displayName
    );
  }

  for (const toilet of SEED_TOILETS) {
    await db.runAsync(
      `INSERT OR IGNORE INTO toilets (
        id, name, latitude, longitude, address, isFree, price,
        paymentMethods, openingHours, types, description, photoUri,
        directionClicks, createdBy, createdAt, updatedAt
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      toilet.id,
      toilet.name,
      toilet.latitude,
      toilet.longitude,
      toilet.address ?? null,
      toilet.isFree ? 1 : 0,
      toilet.price ?? null,
      JSON.stringify(toilet.paymentMethods),
      JSON.stringify(toilet.openingHours),
      JSON.stringify(toilet.types),
      toilet.description ?? null,
      toilet.photoUri ?? null,
      toilet.directionClicks,
      toilet.createdBy,
      toilet.createdAt,
      toilet.updatedAt
    );
  }

  for (const review of SEED_REVIEWS) {
    await db.runAsync(
      `INSERT OR IGNORE INTO reviews (id, toiletId, userId, rating, comment, createdAt)
       VALUES (?, ?, ?, ?, ?, ?)`,
      review.id,
      review.toiletId,
      review.userId,
      review.rating,
      review.comment ?? null,
      review.createdAt
    );
  }

  for (const confirmation of SEED_CONFIRMATIONS) {
    await db.runAsync(
      `INSERT OR IGNORE INTO confirmations (id, toiletId, userId, createdAt)
       VALUES (?, ?, ?, ?)`,
      confirmation.id,
      confirmation.toiletId,
      confirmation.userId,
      confirmation.createdAt
    );
  }
}

async function seedIbbData(db: SQLite.SQLiteDatabase): Promise<void> {
  await db.withTransactionAsync(async () => {
    await db.runAsync(
      'INSERT OR IGNORE INTO users (id, displayName) VALUES (?, ?)',
      IBB_OFFICIAL_USER.id,
      IBB_OFFICIAL_USER.displayName
    );

    for (const toilet of IBB_SEED_TOILETS) {
      await db.runAsync(
        `INSERT OR IGNORE INTO toilets (
          id, name, latitude, longitude, address, isFree, price,
          paymentMethods, openingHours, types, description, photoUri,
          directionClicks, createdBy, createdAt, updatedAt
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        toilet.id,
        toilet.name,
        toilet.latitude,
        toilet.longitude,
        toilet.address ?? null,
        toilet.isFree ? 1 : 0,
        toilet.price ?? null,
        JSON.stringify(toilet.paymentMethods),
        JSON.stringify(toilet.openingHours),
        JSON.stringify(toilet.types),
        toilet.description ?? null,
        toilet.photoUri ?? null,
        toilet.directionClicks,
        toilet.createdBy,
        toilet.createdAt,
        toilet.updatedAt
      );
    }
  });
}

function mapRowToToilet(row: ToiletRow): Toilet {
  return {
    id: row.id,
    name: row.name,
    latitude: row.latitude,
    longitude: row.longitude,
    address: row.address ?? undefined,
    isFree: row.isFree === 1,
    price: row.price ?? undefined,
    paymentMethods: JSON.parse(row.paymentMethods) as PaymentMethod[],
    openingHours: JSON.parse(row.openingHours) as OpeningHours,
    types: JSON.parse(row.types) as ToiletTypes,
    description: row.description ?? undefined,
    photoUri: row.photoUri ?? undefined,
    directionClicks: row.directionClicks ?? 0,
    createdBy: row.createdBy,
    createdAt: row.createdAt,
    updatedAt: row.updatedAt,
  };
}

function mapRowToReview(row: ReviewRow): Review {
  return {
    id: row.id,
    toiletId: row.toiletId,
    userId: row.userId,
    rating: row.rating,
    comment: row.comment ?? undefined,
    createdAt: row.createdAt,
  };
}

export async function getAllToiletsWithTrust(): Promise<ToiletWithTrust[]> {
  const db = await getDatabase();

  const toiletRows = await db.getAllAsync<ToiletRow>(
    'SELECT * FROM toilets ORDER BY createdAt DESC'
  );
  const reviewRows = await db.getAllAsync<ReviewRow>(
    'SELECT * FROM reviews ORDER BY createdAt DESC'
  );
  const confirmationRows = await db.getAllAsync<Confirmation>(
    'SELECT * FROM confirmations ORDER BY createdAt DESC'
  );

  const reviews = reviewRows.map(mapRowToReview);

  return toiletRows.map((row) => {
    const toilet = mapRowToToilet(row);
    const toiletReviews = reviews.filter((r) => r.toiletId === toilet.id);
    const toiletConfirmations = confirmationRows.filter(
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
  const db = await getDatabase();
  const rows = await db.getAllAsync<ReviewRow>(
    'SELECT * FROM reviews WHERE toiletId = ? ORDER BY createdAt DESC',
    toiletId
  );
  return rows.map(mapRowToReview);
}

export async function getConfirmationsByToiletId(
  toiletId: string
): Promise<Confirmation[]> {
  const db = await getDatabase();
  return db.getAllAsync<Confirmation>(
    'SELECT * FROM confirmations WHERE toiletId = ? ORDER BY createdAt DESC',
    toiletId
  );
}

export async function insertToilet(
  input: ToiletFormInput,
  createdBy: string
): Promise<string> {
  const db = await getDatabase();
  const id = `toilet-${Date.now()}`;
  const now = new Date().toISOString();

  await db.runAsync(
    `INSERT INTO toilets (
      id, name, latitude, longitude, address, isFree, price,
      paymentMethods, openingHours, types, description, photoUri,
      directionClicks, createdBy, createdAt, updatedAt
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    id,
    input.name.trim(),
    input.latitude,
    input.longitude,
    input.address?.trim() || null,
    input.isFree ? 1 : 0,
    input.isFree ? null : (input.price ?? null),
    JSON.stringify(input.paymentMethods),
    JSON.stringify(input.openingHours),
    JSON.stringify(input.types),
    input.description?.trim() || null,
    input.photoUri || null,
    0,
    createdBy,
    now,
    now
  );

  return id;
}

export async function incrementToiletDirectionClicks(
  toiletId: string
): Promise<void> {
  const db = await getDatabase();
  await db.runAsync(
    'UPDATE toilets SET directionClicks = COALESCE(directionClicks, 0) + 1 WHERE id = ?',
    toiletId
  );
}

export async function updateToilet(
  id: string,
  input: ToiletFormInput
): Promise<void> {
  const db = await getDatabase();
  const now = new Date().toISOString();

  await db.runAsync(
    `UPDATE toilets SET
      name = ?,
      latitude = ?,
      longitude = ?,
      address = ?,
      isFree = ?,
      price = ?,
      paymentMethods = ?,
      openingHours = ?,
      types = ?,
      description = ?,
      photoUri = ?,
      updatedAt = ?
    WHERE id = ?`,
    input.name.trim(),
    input.latitude,
    input.longitude,
    input.address?.trim() || null,
    input.isFree ? 1 : 0,
    input.isFree ? null : (input.price ?? null),
    JSON.stringify(input.paymentMethods),
    JSON.stringify(input.openingHours),
    JSON.stringify(input.types),
    input.description?.trim() || null,
    input.photoUri || null,
    now,
    id
  );
}

// Inserts a new rating or updates the user's existing rating for this toilet.
export async function upsertReview(
  toiletId: string,
  userId: string,
  rating: number,
  comment?: string
): Promise<void> {
  const db = await getDatabase();
  const now = new Date().toISOString();

  const existing = await db.getFirstAsync<{ id: string }>(
    'SELECT id FROM reviews WHERE toiletId = ? AND userId = ?',
    toiletId,
    userId
  );

  if (existing) {
    await db.runAsync(
      'UPDATE reviews SET rating = ?, comment = ?, createdAt = ? WHERE id = ?',
      rating,
      comment?.trim() || null,
      now,
      existing.id
    );
  } else {
    const id = `rev-${Date.now()}`;
    await db.runAsync(
      `INSERT INTO reviews (id, toiletId, userId, rating, comment, createdAt)
       VALUES (?, ?, ?, ?, ?, ?)`,
      id,
      toiletId,
      userId,
      rating,
      comment?.trim() || null,
      now
    );
  }
}

// Records that a user confirmed this toilet exists (only once per user per toilet).
export async function addConfirmation(
  toiletId: string,
  userId: string
): Promise<void> {
  const db = await getDatabase();
  const id = `conf-${Date.now()}`;
  const now = new Date().toISOString();

  await db.runAsync(
    `INSERT OR IGNORE INTO confirmations (id, toiletId, userId, createdAt)
     VALUES (?, ?, ?, ?)`,
    id,
    toiletId,
    userId,
    now
  );
}

export async function getCurrentUser(): Promise<User> {
  const db = await getDatabase();
  const user = await db.getFirstAsync<User>(
    'SELECT * FROM users WHERE id = ?',
    DEFAULT_CURRENT_USER_ID
  );
  return user ?? { id: DEFAULT_CURRENT_USER_ID, displayName: 'Istanbul Explorer' };
}

export async function getAllUsers(): Promise<User[]> {
  const db = await getDatabase();
  return db.getAllAsync<User>('SELECT * FROM users');
}

export async function updateUserDisplayName(
  userId: string,
  displayName: string
): Promise<void> {
  const db = await getDatabase();
  await db.runAsync(
    'UPDATE users SET displayName = ? WHERE id = ?',
    displayName.trim(),
    userId
  );
}

export async function getAllReviews(): Promise<Review[]> {
  const db = await getDatabase();
  const rows = await db.getAllAsync<ReviewRow>(
    'SELECT * FROM reviews ORDER BY createdAt DESC'
  );
  return rows.map(mapRowToReview);
}

export async function getAllConfirmations(): Promise<Confirmation[]> {
  const db = await getDatabase();
  return db.getAllAsync<Confirmation>(
    'SELECT * FROM confirmations ORDER BY createdAt DESC'
  );
}

export async function getSavedLanguage(): Promise<'en' | 'tr'> {
  const db = await getDatabase();
  const row = await db.getFirstAsync<{ value: string }>(
    'SELECT value FROM app_settings WHERE key = ?',
    'language'
  );
  return row?.value === 'tr' ? 'tr' : 'en';
}

export async function saveLanguageSetting(lang: 'en' | 'tr'): Promise<void> {
  const db = await getDatabase();
  await db.runAsync(
    'INSERT OR REPLACE INTO app_settings (key, value) VALUES (?, ?)',
    'language',
    lang
  );
}
