/**
 * Official Istanbul Metropolitan Municipality (İBB) Public Toilets Dataset
 * Source: İBB Open Data Portal (İBB Açık Veri Portalı) — Şehir Tuvaletleri Veri Seti
 * URL: https://data.ibb.gov.tr/
 *
 * Kept separate from db/seed.ts so official municipal records can be demonstrated
 * and seeded independently without mixing with community-curated entries.
 *
 * Generalized defaults for İBB municipal facilities:
 * - Price: 10 TL (turnstile gate)
 * - Payment: İstanbulkart / Credit Card
 * - Opening Hours: 09:00 – 21:00 (station operating hours for HIZMET_YERI = Ulaşım)
 * - Toilet Type: All
 * - Verified Badge: "İBB"
 */

import { Toilet, User } from '../types';

export const IBB_OFFICIAL_USER_ID = 'ibb-official';

export const IBB_OFFICIAL_USER: User = {
  id: IBB_OFFICIAL_USER_ID,
  displayName: 'İBB Açık Veri',
};

export const IBB_SEED_TOILETS: Toilet[] = [
  {
    "id": "ibb-1",
    "name": "Burgazada",
    "latitude": 40.879399,
    "longitude": 29.070714,
    "address": "Adalar, İstanbul (Yeşil Alanlar)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Modüler tuvalet (Yeşil Alanlar) • Bebek bakım odası: Var • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-2",
    "name": "M4 Yenisahra",
    "latitude": 40.98467,
    "longitude": 29.090065,
    "address": "Ataşehir, İstanbul (Ulaşım)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Sabit tuvalet (Ulaşım) • Bebek bakım odası: Var • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL) • İstasyon çalışma saatleri geçerlidir (09:00–21:00)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-3",
    "name": "Deprem Parkı",
    "latitude": 40.999623,
    "longitude": 29.094938,
    "address": "Ataşehir, İstanbul (Yeşil Alanlar)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Modüler tuvalet (Yeşil Alanlar) • Bebek bakım odası: Yok • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-4",
    "name": "M8 Küçükbakkalköy",
    "latitude": 40.979026,
    "longitude": 29.1119,
    "address": "Ataşehir, İstanbul (Ulaşım)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Sabit tuvalet (Ulaşım) • Bebek bakım odası: Var • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL) • İstasyon çalışma saatleri geçerlidir (09:00–21:00)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-5",
    "name": "M8 Kayışdağı",
    "latitude": 40.985127,
    "longitude": 29.137998,
    "address": "Ataşehir, İstanbul (Ulaşım)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Sabit tuvalet (Ulaşım) • Bebek bakım odası: Var • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL) • İstasyon çalışma saatleri geçerlidir (09:00–21:00)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-6",
    "name": "M8 Mevlana",
    "latitude": 40.992374,
    "longitude": 29.153333,
    "address": "Ataşehir, İstanbul (Ulaşım)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Sabit tuvalet (Ulaşım) • Bebek bakım odası: Var • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL) • İstasyon çalışma saatleri geçerlidir (09:00–21:00)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-7",
    "name": "Dedeoğlu Parkı",
    "latitude": 41.107006,
    "longitude": 29.08759,
    "address": "Beykoz, İstanbul (Yeşil Alanlar)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Modüler tuvalet (Yeşil Alanlar) • Bebek bakım odası: Var • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-8",
    "name": "Küçüksu Çayırı",
    "latitude": 41.079499,
    "longitude": 29.068616,
    "address": "Beykoz, İstanbul (Yeşil Alanlar)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Modüler tuvalet (Yeşil Alanlar) • Bebek bakım odası: Var • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-9",
    "name": "Muhtar Hayrullah Ersayın Parkı",
    "latitude": 41.089101,
    "longitude": 29.078062,
    "address": "Beykoz, İstanbul (Yeşil Alanlar)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Modüler tuvalet (Yeşil Alanlar) • Bebek bakım odası: Var • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-10",
    "name": "Burunbahçe Mesire Alanı - 1",
    "latitude": 41.114273,
    "longitude": 29.087381,
    "address": "Beykoz, İstanbul (Yeşil Alanlar)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Konteyner tuvalet (Yeşil Alanlar) • Bebek bakım odası: Yok • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-11",
    "name": "Beykoz Korusu",
    "latitude": 41.133293,
    "longitude": 29.097078,
    "address": "Beykoz, İstanbul (Yeşil Alanlar)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Modüler tuvalet (Yeşil Alanlar) • Bebek bakım odası: Var • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-12",
    "name": "Hidiv Korusu",
    "latitude": 41.103619,
    "longitude": 29.076299,
    "address": "Beykoz, İstanbul (Yeşil Alanlar)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Modüler tuvalet (Yeşil Alanlar) • Bebek bakım odası: Var • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-13",
    "name": "Beykoz Çayırı Millet Bahçesi",
    "latitude": 41.141634,
    "longitude": 29.085354,
    "address": "Beykoz, İstanbul (Yeşil Alanlar)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Modüler tuvalet (Yeşil Alanlar) • Bebek bakım odası: Yok • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-15",
    "name": "M4 Ayrılık Çeşmesi",
    "latitude": 41.000424,
    "longitude": 29.030039,
    "address": "Kadıköy, İstanbul (Ulaşım)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Sabit tuvalet (Ulaşım) • Bebek bakım odası: Var • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL) • İstasyon çalışma saatleri geçerlidir (09:00–21:00)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-16",
    "name": "Bağdat Caddesi Yan Refüj",
    "latitude": 40.962502,
    "longitude": 29.076702,
    "address": "Kadıköy, İstanbul (Ulaşım)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Sabit tuvalet (Ulaşım) • Bebek bakım odası: Yok • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL) • İstasyon çalışma saatleri geçerlidir (09:00–21:00)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-18",
    "name": "Şehit Kadir Yıldırım Parkı (caddebostan Kara Ve Sahil Parkı)",
    "latitude": 40.955188,
    "longitude": 29.086653,
    "address": "Kadıköy, İstanbul (Yeşil Alanlar)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Modüler tuvalet (Yeşil Alanlar) • Bebek bakım odası: Var • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-19",
    "name": "Şehit Kadir Yıldırım Parkı (caddebostan Kara Ve Sahil Parkı)",
    "latitude": 40.955239,
    "longitude": 29.079921,
    "address": "Kadıköy, İstanbul (Yeşil Alanlar)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Modüler tuvalet (Yeşil Alanlar) • Bebek bakım odası: Var • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-20",
    "name": "Dalyan Parkı",
    "latitude": 40.963894,
    "longitude": 29.058975,
    "address": "Kadıköy, İstanbul (Yeşil Alanlar)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Modüler tuvalet (Yeşil Alanlar) • Bebek bakım odası: Var • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-21",
    "name": "Dalyan Parkı",
    "latitude": 40.968674,
    "longitude": 29.051108,
    "address": "Kadıköy, İstanbul (Yeşil Alanlar)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Modüler tuvalet (Yeşil Alanlar) • Bebek bakım odası: Var • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-22",
    "name": "M4 Acıbadem",
    "latitude": 41.001601,
    "longitude": 29.045687,
    "address": "Kadıköy, İstanbul (Ulaşım)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Sabit tuvalet (Ulaşım) • Bebek bakım odası: Var • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL) • İstasyon çalışma saatleri geçerlidir (09:00–21:00)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-23",
    "name": "M4 Kadıköy",
    "latitude": 40.99111,
    "longitude": 29.02093,
    "address": "Kadıköy, İstanbul (Ulaşım)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Sabit tuvalet (Ulaşım) • Bebek bakım odası: Var • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL) • İstasyon çalışma saatleri geçerlidir (09:00–21:00)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-24",
    "name": "Kadıköy Meydanı",
    "latitude": 40.993657,
    "longitude": 29.024511,
    "address": "Kadıköy, İstanbul (Meydan)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Modüler tuvalet (Meydan) • Bebek bakım odası: Var • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-25",
    "name": "M4 Kozyatağı",
    "latitude": 40.975499,
    "longitude": 29.099572,
    "address": "Kadıköy, İstanbul (Ulaşım)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Sabit tuvalet (Ulaşım) • Bebek bakım odası: Var • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL) • İstasyon çalışma saatleri geçerlidir (09:00–21:00)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-26",
    "name": "Kurbağalıdere Parkı",
    "latitude": 40.97983,
    "longitude": 29.027925,
    "address": "Kadıköy, İstanbul (Yeşil Alanlar)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Sabit tuvalet (Yeşil Alanlar) • Bebek bakım odası: Var • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-27",
    "name": "Moda İnciburnu Parkı",
    "latitude": 40.990987,
    "longitude": 29.018105,
    "address": "Kadıköy, İstanbul (Yeşil Alanlar)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Sabit tuvalet (Yeşil Alanlar) • Bebek bakım odası: Var • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-28",
    "name": "Salı Pazarı Meydanı",
    "latitude": 40.996656,
    "longitude": 29.048889,
    "address": "Kadıköy, İstanbul (Alışveriş)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Sabit tuvalet (Alışveriş) • Bebek bakım odası: Yok • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-29",
    "name": "Salı Pazarı Meydanı",
    "latitude": 40.998311,
    "longitude": 29.050633,
    "address": "Kadıköy, İstanbul (Alışveriş)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Sabit tuvalet (Alışveriş) • Bebek bakım odası: Var • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-30",
    "name": "Salı Pazarı Meydanı",
    "latitude": 40.998245,
    "longitude": 29.051386,
    "address": "Kadıköy, İstanbul (Alışveriş)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Sabit tuvalet (Alışveriş) • Bebek bakım odası: Yok • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-31",
    "name": "Salı Pazarı Meydanı",
    "latitude": 40.997768,
    "longitude": 29.051344,
    "address": "Kadıköy, İstanbul (Alışveriş)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Sabit tuvalet (Alışveriş) • Bebek bakım odası: Yok • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-32",
    "name": "Uzunçayır Kavşağı",
    "latitude": 40.998489,
    "longitude": 29.055347,
    "address": "Kadıköy, İstanbul (Ulaşım)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Modüler tuvalet (Ulaşım) • Bebek bakım odası: Var • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL) • İstasyon çalışma saatleri geçerlidir (09:00–21:00)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-33",
    "name": "M8 Emin Ali Paşa",
    "latitude": 40.960556,
    "longitude": 29.093471,
    "address": "Kadıköy, İstanbul (Ulaşım)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Sabit tuvalet (Ulaşım) • Bebek bakım odası: Var • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL) • İstasyon çalışma saatleri geçerlidir (09:00–21:00)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-34",
    "name": "M8 Ayşekadın",
    "latitude": 40.967488,
    "longitude": 29.086139,
    "address": "Kadıköy, İstanbul (Ulaşım)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Sabit tuvalet (Ulaşım) • Bebek bakım odası: Var • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL) • İstasyon çalışma saatleri geçerlidir (09:00–21:00)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-35",
    "name": "Karlıktepe Özgürlük Parkı",
    "latitude": 40.898372,
    "longitude": 29.197715,
    "address": "Kartal, İstanbul (Yeşil Alanlar)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Modüler tuvalet (Yeşil Alanlar) • Bebek bakım odası: Var • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-37",
    "name": "İBB Sosyal Tesisler - Kartal İDO Arası Kara Ve Sahil Parkı",
    "latitude": 40.891951,
    "longitude": 29.172224,
    "address": "Kartal, İstanbul (Yeşil Alanlar)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Modüler tuvalet (Yeşil Alanlar) • Bebek bakım odası: Var • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-38",
    "name": "İBB Sosyal Tesisler - Kartal İDO Arası Kara Ve Sahil Parkı",
    "latitude": 40.901505,
    "longitude": 29.152833,
    "address": "Kartal, İstanbul (Yeşil Alanlar)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Modüler tuvalet (Yeşil Alanlar) • Bebek bakım odası: Var • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-39",
    "name": "Kartal Özgürlük Parkı",
    "latitude": 40.88672,
    "longitude": 29.183197,
    "address": "Kartal, İstanbul (Yeşil Alanlar)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Modüler tuvalet (Yeşil Alanlar) • Bebek bakım odası: Yok • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-40",
    "name": "M4 Kartal",
    "latitude": 40.906637,
    "longitude": 29.21101,
    "address": "Kartal, İstanbul (Ulaşım)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Sabit tuvalet (Ulaşım) • Bebek bakım odası: Var • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL) • İstasyon çalışma saatleri geçerlidir (09:00–21:00)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-41",
    "name": "M4 Yakacık",
    "latitude": 40.89594,
    "longitude": 29.227717,
    "address": "Kartal, İstanbul (Ulaşım)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Sabit tuvalet (Ulaşım) • Bebek bakım odası: Var • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL) • İstasyon çalışma saatleri geçerlidir (09:00–21:00)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-42",
    "name": "Kartal İDO - Kartal Kumcular Arası Kara Ve Sahil Parkı",
    "latitude": 40.8863,
    "longitude": 29.193862,
    "address": "Kartal, İstanbul (Ulaşım)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Modüler tuvalet (Ulaşım) • Bebek bakım odası: Yok • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL) • İstasyon çalışma saatleri geçerlidir (09:00–21:00)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-43",
    "name": "Bostancı - Küçükyalı Arası Kara Ve Sahil Parkı",
    "latitude": 40.944212,
    "longitude": 29.105893,
    "address": "Maltepe, İstanbul (Yeşil Alanlar)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Modüler tuvalet (Yeşil Alanlar) • Bebek bakım odası: Var • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-44",
    "name": "M4 Adliye",
    "latitude": 40.915296,
    "longitude": 29.182034,
    "address": "Maltepe, İstanbul (Ulaşım)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Sabit tuvalet (Ulaşım) • Bebek bakım odası: Var • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL) • İstasyon çalışma saatleri geçerlidir (09:00–21:00)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-45",
    "name": "M4 Gülsuyu",
    "latitude": 40.92376,
    "longitude": 29.15502,
    "address": "Maltepe, İstanbul (Ulaşım)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Sabit tuvalet (Ulaşım) • Bebek bakım odası: Var • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL) • İstasyon çalışma saatleri geçerlidir (09:00–21:00)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-46",
    "name": "İdealtepe - Dragos Arası Kara Ve Sahil Parkı",
    "latitude": 40.911148,
    "longitude": 29.13402,
    "address": "Maltepe, İstanbul (Yeşil Alanlar)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Modüler tuvalet (Yeşil Alanlar) • Bebek bakım odası: Var • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-47",
    "name": "İdealtepe - Dragos Arası Kara Ve Sahil Parkı",
    "latitude": 40.916477,
    "longitude": 29.130572,
    "address": "Maltepe, İstanbul (Yeşil Alanlar)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Modüler tuvalet (Yeşil Alanlar) • Bebek bakım odası: Var • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-48",
    "name": "Maltepe Altayçeşme Parkı",
    "latitude": 40.9395,
    "longitude": 29.131608,
    "address": "Maltepe, İstanbul (Yeşil Alanlar)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Modüler tuvalet (Yeşil Alanlar) • Bebek bakım odası: Yok • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-49",
    "name": "M4 Maltepe",
    "latitude": 40.935896,
    "longitude": 29.139741,
    "address": "Maltepe, İstanbul (Ulaşım)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Sabit tuvalet (Ulaşım) • Bebek bakım odası: Var • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL) • İstasyon çalışma saatleri geçerlidir (09:00–21:00)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-50",
    "name": "M4 Huzurevi",
    "latitude": 40.929769,
    "longitude": 29.145925,
    "address": "Maltepe, İstanbul (Ulaşım)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Sabit tuvalet (Ulaşım) • Bebek bakım odası: Var • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL) • İstasyon çalışma saatleri geçerlidir (09:00–21:00)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-51",
    "name": "Orhangazi Şehir Parkı/batı 1",
    "latitude": 40.935141,
    "longitude": 29.112745,
    "address": "Maltepe, İstanbul (Yeşil Alanlar)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Modüler tuvalet (Yeşil Alanlar) • Bebek bakım odası: Var • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-52",
    "name": "Orhangazi Şehir Parkı/batı 2",
    "latitude": 40.940178,
    "longitude": 29.109779,
    "address": "Maltepe, İstanbul (Yeşil Alanlar)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Modüler tuvalet (Yeşil Alanlar) • Bebek bakım odası: Var • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-53",
    "name": "Orhangazi Şehir Parkı/doğu 1",
    "latitude": 40.924209,
    "longitude": 29.1238,
    "address": "Maltepe, İstanbul (Yeşil Alanlar)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Modüler tuvalet (Yeşil Alanlar) • Bebek bakım odası: Var • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-54",
    "name": "Orhangazi Şehir Parkı/doğu 1",
    "latitude": 40.922226,
    "longitude": 29.12454,
    "address": "Maltepe, İstanbul (Yeşil Alanlar)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Sabit tuvalet (Yeşil Alanlar) • Bebek bakım odası: Yok • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-55",
    "name": "Florya Sahil Parkı",
    "latitude": 40.96905,
    "longitude": 28.793651,
    "address": "Bakırköy, İstanbul (Yeşil Alanlar)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Modüler tuvalet (Yeşil Alanlar) • Bebek bakım odası: Var • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-56",
    "name": "İBB Florya Sosyal Tesisleri Bahçesi",
    "latitude": 40.961108,
    "longitude": 28.805744,
    "address": "Bakırköy, İstanbul (Yeşil Alanlar)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Modüler tuvalet (Yeşil Alanlar) • Bebek bakım odası: Var • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-57",
    "name": "Şehit Gülşen Bahadır Parkı",
    "latitude": 40.956736,
    "longitude": 28.813987,
    "address": "Bakırköy, İstanbul (Yeşil Alanlar)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Modüler tuvalet (Yeşil Alanlar) • Bebek bakım odası: Var • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-58",
    "name": "Şehit Gülşen Bahadır Parkı",
    "latitude": 40.956357,
    "longitude": 28.832341,
    "address": "Bakırköy, İstanbul (Yeşil Alanlar)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Sabit tuvalet (Yeşil Alanlar) • Bebek bakım odası: Var • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-59",
    "name": "Şehit Gülşen Bahadır Parkı",
    "latitude": 40.958482,
    "longitude": 28.811397,
    "address": "Bakırköy, İstanbul (Yeşil Alanlar)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Sabit tuvalet (Yeşil Alanlar) • Bebek bakım odası: Yok • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-60",
    "name": "Florya Atatürk Ormanı Ve İpa Yerleşkesi",
    "latitude": 40.977744,
    "longitude": 28.789739,
    "address": "Bakırköy, İstanbul (Yeşil Alanlar)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Modüler tuvalet (Yeşil Alanlar) • Bebek bakım odası: Var • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-61",
    "name": "Florya Atatürk Ormanı Ve İpa Yerleşkesi",
    "latitude": 40.979945,
    "longitude": 28.784939,
    "address": "Bakırköy, İstanbul (Yeşil Alanlar)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Modüler tuvalet (Yeşil Alanlar) • Bebek bakım odası: Var • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-62",
    "name": "Florya Atatürk Ormanı Ve İpa Yerleşkesi",
    "latitude": 40.978099,
    "longitude": 28.786021,
    "address": "Bakırköy, İstanbul (Yeşil Alanlar)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Modüler tuvalet (Yeşil Alanlar) • Bebek bakım odası: Var • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-63",
    "name": "Yeşilköy Marina",
    "latitude": 40.95705,
    "longitude": 28.824155,
    "address": "Bakırköy, İstanbul (Yeşil Alanlar)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Modüler tuvalet (Yeşil Alanlar) • Bebek bakım odası: Var • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-64",
    "name": "Ayamama Yaşam Vadisi 1. Etap",
    "latitude": 40.982304,
    "longitude": 28.841227,
    "address": "Bakırköy, İstanbul (Yeşil Alanlar)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Modüler tuvalet (Yeşil Alanlar) • Bebek bakım odası: Var • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-65",
    "name": "Hoşdere Millet Parkı",
    "latitude": 41.094473,
    "longitude": 28.647848,
    "address": "Başakşehir, İstanbul (Yeşil Alanlar)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Sabit tuvalet (Yeşil Alanlar) • Bebek bakım odası: Yok • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-66",
    "name": "M3 Başakşehir Metrokent",
    "latitude": 41.107638,
    "longitude": 28.801207,
    "address": "Başakşehir, İstanbul (Ulaşım)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Sabit tuvalet (Ulaşım) • Bebek bakım odası: Yok • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL) • İstasyon çalışma saatleri geçerlidir (09:00–21:00)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-67",
    "name": "M3 Olimpiyat",
    "latitude": 41.079336,
    "longitude": 28.768451,
    "address": "Başakşehir, İstanbul (Ulaşım)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Sabit tuvalet (Ulaşım) • Bebek bakım odası: Yok • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL) • İstasyon çalışma saatleri geçerlidir (09:00–21:00)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-69",
    "name": "M3 İkitelli Sanayi",
    "latitude": 41.071414,
    "longitude": 28.803594,
    "address": "Başakşehir, İstanbul (Ulaşım)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Sabit tuvalet (Ulaşım) • Bebek bakım odası: Yok • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL) • İstasyon çalışma saatleri geçerlidir (09:00–21:00)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-70",
    "name": "M3 Turgut Özal",
    "latitude": 41.0809,
    "longitude": 28.79724,
    "address": "Başakşehir, İstanbul (Ulaşım)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Sabit tuvalet (Ulaşım) • Bebek bakım odası: Yok • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL) • İstasyon çalışma saatleri geçerlidir (09:00–21:00)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-71",
    "name": "Türkan Sabancı Bebek Parkı",
    "latitude": 41.076766,
    "longitude": 29.043745,
    "address": "Beşiktaş, İstanbul (Yeşil Alanlar)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Modüler tuvalet (Yeşil Alanlar) • Bebek bakım odası: Var • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-72",
    "name": "Beşiktaş Sahil - Dolmabahçe Arası Orta Ve Yan Refüjler",
    "latitude": 41.041477,
    "longitude": 29.00854,
    "address": "Beşiktaş, İstanbul (Meydan)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Modüler tuvalet (Meydan) • Bebek bakım odası: Var • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-73",
    "name": "Maçka Demokrasi Parkı",
    "latitude": 41.043998,
    "longitude": 28.993376,
    "address": "Beşiktaş, İstanbul (Yeşil Alanlar)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Modüler tuvalet (Yeşil Alanlar) • Bebek bakım odası: Var • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-74",
    "name": "Maçka Demokrasi Parkı",
    "latitude": 41.042584,
    "longitude": 28.98973,
    "address": "Beşiktaş, İstanbul (Yeşil Alanlar)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Modüler tuvalet (Yeşil Alanlar) • Bebek bakım odası: Var • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-75",
    "name": "Yahya Kemal Parkı",
    "latitude": 41.049005,
    "longitude": 29.009273,
    "address": "Beşiktaş, İstanbul (Yeşil Alanlar)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Modüler tuvalet (Yeşil Alanlar) • Bebek bakım odası: Var • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-76",
    "name": "Zincirlikuyu Kavşağı",
    "latitude": 41.066287,
    "longitude": 29.013825,
    "address": "Beşiktaş, İstanbul (Ulaşım)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Modüler tuvalet (Ulaşım) • Bebek bakım odası: Var • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL) • İstasyon çalışma saatleri geçerlidir (09:00–21:00)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-77",
    "name": "Yıldız Korusu",
    "latitude": 41.050814,
    "longitude": 29.016764,
    "address": "Beşiktaş, İstanbul (Yeşil Alanlar)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Modüler tuvalet (Yeşil Alanlar) • Bebek bakım odası: Var • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-78",
    "name": "Yıldız Korusu",
    "latitude": 41.047166,
    "longitude": 29.015258,
    "address": "Beşiktaş, İstanbul (Yeşil Alanlar)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Modüler tuvalet (Yeşil Alanlar) • Bebek bakım odası: Var • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-79",
    "name": "Yıldız Korusu",
    "latitude": 41.048069,
    "longitude": 29.013893,
    "address": "Beşiktaş, İstanbul (Yeşil Alanlar)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Sabit tuvalet (Yeşil Alanlar) • Bebek bakım odası: Yok • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-80",
    "name": "M2 Levent",
    "latitude": 41.078094,
    "longitude": 29.013717,
    "address": "Beşiktaş, İstanbul (Ulaşım)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Sabit tuvalet (Ulaşım) • Bebek bakım odası: Yok • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL) • İstasyon çalışma saatleri geçerlidir (09:00–21:00)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-81",
    "name": "M2 4. Levent",
    "latitude": 41.086989,
    "longitude": 29.007178,
    "address": "Beşiktaş, İstanbul (Ulaşım)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Sabit tuvalet (Ulaşım) • Bebek bakım odası: Var • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL) • İstasyon çalışma saatleri geçerlidir (09:00–21:00)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-82",
    "name": "Beylikdüzü Osmanlı Bahçesi Parkı",
    "latitude": 40.996359,
    "longitude": 28.64469,
    "address": "Beylikdüzü, İstanbul (Yeşil Alanlar)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Modüler tuvalet (Yeşil Alanlar) • Bebek bakım odası: Var • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-83",
    "name": "Yakuplu B Tipi Mesire Alanı",
    "latitude": 41.003826,
    "longitude": 28.668922,
    "address": "Beylikdüzü, İstanbul (Yeşil Alanlar)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Sabit tuvalet (Yeşil Alanlar) • Bebek bakım odası: Var • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-84",
    "name": "Gürpınar Piri Reis Sahil Parkı",
    "latitude": 40.978076,
    "longitude": 28.598877,
    "address": "Beylikdüzü, İstanbul (Yeşil Alanlar)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Modüler tuvalet (Yeşil Alanlar) • Bebek bakım odası: Var • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-85",
    "name": "Beyoğlu Hacıahmet Parkı",
    "latitude": 41.043461,
    "longitude": 28.972436,
    "address": "Beyoğlu, İstanbul (Yeşil Alanlar)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Modüler tuvalet (Yeşil Alanlar) • Bebek bakım odası: Var • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-86",
    "name": "Cezayirli Hasan Paşa Parkı",
    "latitude": 41.02984,
    "longitude": 28.967356,
    "address": "Beyoğlu, İstanbul (Yeşil Alanlar)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Modüler tuvalet (Yeşil Alanlar) • Bebek bakım odası: Var • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-87",
    "name": "Karaköy Sahil Parkı",
    "latitude": 41.023185,
    "longitude": 28.96997,
    "address": "Beyoğlu, İstanbul (Yeşil Alanlar)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Modüler tuvalet (Yeşil Alanlar) • Bebek bakım odası: Var • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-88",
    "name": "Piyalepaşa Cami Bahçesi",
    "latitude": 41.044834,
    "longitude": 28.966369,
    "address": "Beyoğlu, İstanbul (İbadethane)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Sabit tuvalet (İbadethane) • Bebek bakım odası: Yok • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-89",
    "name": "Sururi Parkı",
    "latitude": 41.036736,
    "longitude": 28.970951,
    "address": "Beyoğlu, İstanbul (Yeşil Alanlar)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Modüler tuvalet (Yeşil Alanlar) • Bebek bakım odası: Var • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-90",
    "name": "Nuri Killigil Parkı",
    "latitude": 41.054371,
    "longitude": 28.945859,
    "address": "Beyoğlu, İstanbul (Yeşil Alanlar)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Modüler tuvalet (Yeşil Alanlar) • Bebek bakım odası: Var • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-91",
    "name": "Karaköy Yer Altı Geçidi",
    "latitude": 41.022974,
    "longitude": 28.975353,
    "address": "Beyoğlu, İstanbul (Ulaşım)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Sabit tuvalet (Ulaşım) • Bebek bakım odası: Yok • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL) • İstasyon çalışma saatleri geçerlidir (09:00–21:00)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-92",
    "name": "Hüseyin Ağa Camii",
    "latitude": 41.035291,
    "longitude": 28.980714,
    "address": "Beyoğlu, İstanbul (İbadethane)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Sabit tuvalet (İbadethane) • Bebek bakım odası: Var • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-93",
    "name": "Karaköy Yer Altı Camii",
    "latitude": 41.022336,
    "longitude": 28.976848,
    "address": "Beyoğlu, İstanbul (İbadethane)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Sabit tuvalet (İbadethane) • Bebek bakım odası: Yok • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-94",
    "name": "M2 Taksim",
    "latitude": 41.03698,
    "longitude": 28.985779,
    "address": "Beyoğlu, İstanbul (Ulaşım)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Sabit tuvalet (Ulaşım) • Bebek bakım odası: Var • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL) • İstasyon çalışma saatleri geçerlidir (09:00–21:00)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-95",
    "name": "Nusretiye Camii",
    "latitude": 41.026209,
    "longitude": 28.980831,
    "address": "Beyoğlu, İstanbul (İbadethane)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Sabit tuvalet (İbadethane) • Bebek bakım odası: Yok • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-96",
    "name": "Kordon Boyu Sahil Parkı",
    "latitude": 41.009917,
    "longitude": 28.599995,
    "address": "Büyükçekmece, İstanbul (Yeşil Alanlar)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Modüler tuvalet (Yeşil Alanlar) • Bebek bakım odası: Var • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-97",
    "name": "Kordon Boyu Sahil Parkı",
    "latitude": 41.014568,
    "longitude": 28.594946,
    "address": "Büyükçekmece, İstanbul (Yeşil Alanlar)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Konteyner tuvalet (Yeşil Alanlar) • Bebek bakım odası: Yok • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-98",
    "name": "Çatalca İnceğiz C Tipi Mesire Alanı",
    "latitude": 41.180986,
    "longitude": 28.402729,
    "address": "Çatalca, İstanbul (Yeşil Alanlar)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Sabit tuvalet (Yeşil Alanlar) • Bebek bakım odası: Yok • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-99",
    "name": "Yalıköy Plajı 2",
    "latitude": 41.486966,
    "longitude": 28.294663,
    "address": "Çatalca, İstanbul (Plaj)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Konteyner tuvalet (Plaj) • Bebek bakım odası: Yok • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-100",
    "name": "M5 Çekmeköy",
    "latitude": 41.0147,
    "longitude": 29.18899,
    "address": "Çekmeköy, İstanbul (Ulaşım)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Sabit tuvalet (Ulaşım) • Bebek bakım odası: Var • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL) • İstasyon çalışma saatleri geçerlidir (09:00–21:00)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-101",
    "name": "Rahmi Demir Kent Ormanı",
    "latitude": 41.035996,
    "longitude": 29.186516,
    "address": "Çekmeköy, İstanbul (Yeşil Alanlar)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Sabit tuvalet (Yeşil Alanlar) • Bebek bakım odası: Var • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-102",
    "name": "Çekmeköy Doğa Park",
    "latitude": 41.027663,
    "longitude": 29.194003,
    "address": "Çekmeköy, İstanbul (Yeşil Alanlar)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Modüler tuvalet (Yeşil Alanlar) • Bebek bakım odası: Var • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-103",
    "name": "Serindere Yaşam Vadisi 1. Etap",
    "latitude": 41.034844,
    "longitude": 29.175173,
    "address": "Çekmeköy, İstanbul (Yeşil Alanlar)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Modüler tuvalet (Yeşil Alanlar) • Bebek bakım odası: Yok • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-104",
    "name": "15 Temmuz Demokrasi Otogarı Orta Ve Yan Refüjler",
    "latitude": 41.039204,
    "longitude": 28.893206,
    "address": "Bayrampaşa, İstanbul (Ulaşım)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Sabit tuvalet (Ulaşım) • Bebek bakım odası: Var • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL) • İstasyon çalışma saatleri geçerlidir (09:00–21:00)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-105",
    "name": "15 Temmuz Demokrasi Otogarı Orta Ve Yan Refüjler",
    "latitude": 41.039103,
    "longitude": 28.893326,
    "address": "Bayrampaşa, İstanbul (Ulaşım)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Sabit tuvalet (Ulaşım) • Bebek bakım odası: Var • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL) • İstasyon çalışma saatleri geçerlidir (09:00–21:00)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-106",
    "name": "15 Temmuz Demokrasi Otogarı Orta Ve Yan Refüjler",
    "latitude": 41.041737,
    "longitude": 28.894308,
    "address": "Bayrampaşa, İstanbul (Ulaşım)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Sabit tuvalet (Ulaşım) • Bebek bakım odası: Var • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL) • İstasyon çalışma saatleri geçerlidir (09:00–21:00)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-107",
    "name": "15 Temmuz Demokrasi Otogarı Orta Ve Yan Refüjler",
    "latitude": 41.039103,
    "longitude": 28.893326,
    "address": "Bayrampaşa, İstanbul (Ulaşım)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Sabit tuvalet (Ulaşım) • Bebek bakım odası: Var • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL) • İstasyon çalışma saatleri geçerlidir (09:00–21:00)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-108",
    "name": "15 Temmuz Demokrasi Otogarı Orta Ve Yan Refüjler",
    "latitude": 41.03893,
    "longitude": 28.895395,
    "address": "Bayrampaşa, İstanbul (Ulaşım)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Sabit tuvalet (Ulaşım) • Bebek bakım odası: Var • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL) • İstasyon çalışma saatleri geçerlidir (09:00–21:00)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-109",
    "name": "15 Temmuz Demokrasi Otogarı Orta Ve Yan Refüjler",
    "latitude": 41.038906,
    "longitude": 28.895418,
    "address": "Bayrampaşa, İstanbul (Ulaşım)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Sabit tuvalet (Ulaşım) • Bebek bakım odası: Var • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL) • İstasyon çalışma saatleri geçerlidir (09:00–21:00)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-110",
    "name": "15 Temmuz Demokrasi Otogarı Orta Ve Yan Refüjler",
    "latitude": 41.040333,
    "longitude": 28.894622,
    "address": "Bayrampaşa, İstanbul (Ulaşım)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Sabit tuvalet (Ulaşım) • Bebek bakım odası: Var • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL) • İstasyon çalışma saatleri geçerlidir (09:00–21:00)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-111",
    "name": "15 Temmuz Demokrasi Otogarı Orta Ve Yan Refüjler",
    "latitude": 41.038994,
    "longitude": 28.89253,
    "address": "Bayrampaşa, İstanbul (İbadethane)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Sabit tuvalet (İbadethane) • Bebek bakım odası: Yok • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-112",
    "name": "15 Temmuz Demokrasi Otogarı Orta Ve Yan Refüjler",
    "latitude": 41.040429,
    "longitude": 28.89527,
    "address": "Bayrampaşa, İstanbul (Ulaşım)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Sabit tuvalet (Ulaşım) • Bebek bakım odası: Yok • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL) • İstasyon çalışma saatleri geçerlidir (09:00–21:00)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-113",
    "name": "15 Temmuz Demokrasi Otogarı Orta Ve Yan Refüjler",
    "latitude": 41.040755,
    "longitude": 28.895376,
    "address": "Bayrampaşa, İstanbul (Ulaşım)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Sabit tuvalet (Ulaşım) • Bebek bakım odası: Yok • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL) • İstasyon çalışma saatleri geçerlidir (09:00–21:00)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-114",
    "name": "8 Mayıs Parkı",
    "latitude": 41.047209,
    "longitude": 28.936627,
    "address": "Eyüpsultan, İstanbul (İbadethane)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Sabit tuvalet (İbadethane) • Bebek bakım odası: Yok • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-115",
    "name": "M7 Alibeyköy Batı",
    "latitude": 41.079173,
    "longitude": 28.948671,
    "address": "Eyüpsultan, İstanbul (Ulaşım)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Sabit tuvalet (Ulaşım) • Bebek bakım odası: Var • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL) • İstasyon çalışma saatleri geçerlidir (09:00–21:00)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-116",
    "name": "M7 Veysel Karani Batı",
    "latitude": 41.079691,
    "longitude": 28.929565,
    "address": "Eyüpsultan, İstanbul (Ulaşım)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Sabit tuvalet (Ulaşım) • Bebek bakım odası: Var • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL) • İstasyon çalışma saatleri geçerlidir (09:00–21:00)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-117",
    "name": "Cemil Meriç Parkı",
    "latitude": 41.04095,
    "longitude": 28.942072,
    "address": "Eyüpsultan, İstanbul (Yeşil Alanlar)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Modüler tuvalet (Yeşil Alanlar) • Bebek bakım odası: Var • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-118",
    "name": "Silahtarağa Gençlik Parkı",
    "latitude": 41.070892,
    "longitude": 28.94375,
    "address": "Eyüpsultan, İstanbul (Yeşil Alanlar)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Sabit tuvalet (Yeşil Alanlar) • Bebek bakım odası: Var • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-119",
    "name": "Şair Nedim Parkı",
    "latitude": 41.028424,
    "longitude": 28.956371,
    "address": "Eyüpsultan, İstanbul (Yeşil Alanlar)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Modüler tuvalet (Yeşil Alanlar) • Bebek bakım odası: Var • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-120",
    "name": "Tekke Parkı",
    "latitude": 41.056629,
    "longitude": 28.941459,
    "address": "Eyüpsultan, İstanbul (Yeşil Alanlar)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Modüler tuvalet (Yeşil Alanlar) • Bebek bakım odası: Var • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-121",
    "name": "15 Temmuz Kent Ormanı 1. Etap",
    "latitude": 41.161178,
    "longitude": 28.891726,
    "address": "Eyüpsultan, İstanbul (Yeşil Alanlar)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Sabit tuvalet (Yeşil Alanlar) • Bebek bakım odası: Var • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-122",
    "name": "15 Temmuz Kent Ormanı 1. Etap",
    "latitude": 41.162165,
    "longitude": 28.882608,
    "address": "Eyüpsultan, İstanbul (Yeşil Alanlar)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Sabit tuvalet (Yeşil Alanlar) • Bebek bakım odası: Var • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-123",
    "name": "15 Temmuz Kent Ormanı 1. Etap",
    "latitude": 41.161093,
    "longitude": 28.884847,
    "address": "Eyüpsultan, İstanbul (Yeşil Alanlar)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Sabit tuvalet (Yeşil Alanlar) • Bebek bakım odası: Var • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-124",
    "name": "15 Temmuz Kent Ormanı 1. Etap",
    "latitude": 41.155299,
    "longitude": 28.889221,
    "address": "Eyüpsultan, İstanbul (Yeşil Alanlar)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Konteyner tuvalet (Yeşil Alanlar) • Bebek bakım odası: Yok • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-125",
    "name": "15 Temmuz Kent Ormanı 1. Etap",
    "latitude": 41.154086,
    "longitude": 28.893995,
    "address": "Eyüpsultan, İstanbul (Yeşil Alanlar)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Modüler tuvalet (Yeşil Alanlar) • Bebek bakım odası: Var • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-126",
    "name": "15 Temmuz Kent Ormanı 1. Etap",
    "latitude": 41.160011,
    "longitude": 28.889374,
    "address": "Eyüpsultan, İstanbul (Yeşil Alanlar)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Modüler tuvalet (Yeşil Alanlar) • Bebek bakım odası: Var • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-127",
    "name": "15 Temmuz Kent Ormanı 2. Etap",
    "latitude": 41.144774,
    "longitude": 28.894015,
    "address": "Eyüpsultan, İstanbul (Yeşil Alanlar)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Konteyner tuvalet (Yeşil Alanlar) • Bebek bakım odası: Yok • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-128",
    "name": "15 Temmuz Kent Ormanı 3. Etap",
    "latitude": 41.159695,
    "longitude": 28.873776,
    "address": "Eyüpsultan, İstanbul (Yeşil Alanlar)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Sabit tuvalet (Yeşil Alanlar) • Bebek bakım odası: Var • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-129",
    "name": "Alibeyköy Cep Otogarı",
    "latitude": 41.087845,
    "longitude": 28.944354,
    "address": "Eyüpsultan, İstanbul (Ulaşım)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Sabit tuvalet (Ulaşım) • Bebek bakım odası: Yok • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL) • İstasyon çalışma saatleri geçerlidir (09:00–21:00)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-130",
    "name": "Alibeyköy Cep Otogarı Modüler",
    "latitude": 41.087841,
    "longitude": 28.944065,
    "address": "Eyüpsultan, İstanbul (Ulaşım)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Modüler tuvalet (Ulaşım) • Bebek bakım odası: Var • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL) • İstasyon çalışma saatleri geçerlidir (09:00–21:00)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-131",
    "name": "Alibeyköy Cep Otogarı Modül 2",
    "latitude": 41.087691,
    "longitude": 28.946781,
    "address": "Eyüpsultan, İstanbul (Ulaşım)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Modüler tuvalet (Ulaşım) • Bebek bakım odası: Var • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL) • İstasyon çalışma saatleri geçerlidir (09:00–21:00)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-132",
    "name": "M7 Yeşilpınar",
    "latitude": 41.080021,
    "longitude": 28.935225,
    "address": "Eyüpsultan, İstanbul (Ulaşım)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Sabit tuvalet (Ulaşım) • Bebek bakım odası: Var • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL) • İstasyon çalışma saatleri geçerlidir (09:00–21:00)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-133",
    "name": "Salı Pazarı - Karaköy Meydanı",
    "latitude": 41.021806,
    "longitude": 28.97489,
    "address": "Fatih, İstanbul (Meydan)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Sabit tuvalet (Meydan) • Bebek bakım odası: Yok • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-134",
    "name": "Gülhane Korusu",
    "latitude": 41.011652,
    "longitude": 28.978553,
    "address": "Fatih, İstanbul (Yeşil Alanlar)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Modüler tuvalet (Yeşil Alanlar) • Bebek bakım odası: Var • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-135",
    "name": "Gülhane Korusu",
    "latitude": 41.014431,
    "longitude": 28.9824,
    "address": "Fatih, İstanbul (Yeşil Alanlar)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Modüler tuvalet (Yeşil Alanlar) • Bebek bakım odası: Var • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-136",
    "name": "Şehit Mehmet Hüseyin Balta Parkı",
    "latitude": 41.029833,
    "longitude": 28.936415,
    "address": "Fatih, İstanbul (Yeşil Alanlar)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Sabit tuvalet (Yeşil Alanlar) • Bebek bakım odası: Yok • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-137",
    "name": "Şehzadebaşı Cami Bahçesi",
    "latitude": 41.013979,
    "longitude": 28.95663,
    "address": "Fatih, İstanbul (İbadethane)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Sabit tuvalet (İbadethane) • Bebek bakım odası: Yok • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-138",
    "name": "Yenikapı Marmaray Metro İstasyonu",
    "latitude": 41.005139,
    "longitude": 28.951783,
    "address": "Fatih, İstanbul (Ulaşım)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Sabit tuvalet (Ulaşım) • Bebek bakım odası: Var • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL) • İstasyon çalışma saatleri geçerlidir (09:00–21:00)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-139",
    "name": "Aksaray Metro İstasyonu Ve Çevresi",
    "latitude": 41.011265,
    "longitude": 28.948942,
    "address": "Fatih, İstanbul (Ulaşım)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Sabit tuvalet (Ulaşım) • Bebek bakım odası: Yok • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL) • İstasyon çalışma saatleri geçerlidir (09:00–21:00)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-140",
    "name": "Beyazıt Meydanı",
    "latitude": 41.010341,
    "longitude": 28.965727,
    "address": "Fatih, İstanbul (İbadethane)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Sabit tuvalet (İbadethane) • Bebek bakım odası: Yok • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-142",
    "name": "Sultanahmet Meydanı Cami Bahçesi Ve Çevresi",
    "latitude": 41.007651,
    "longitude": 28.977434,
    "address": "Fatih, İstanbul (Meydan)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Sabit tuvalet (Meydan) • Bebek bakım odası: Yok • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-143",
    "name": "Sultanahmet Meydanı Cami Bahçesi Ve Çevresi",
    "latitude": 41.006316,
    "longitude": 28.97663,
    "address": "Fatih, İstanbul (İbadethane)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Sabit tuvalet (İbadethane) • Bebek bakım odası: Var • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-144",
    "name": "Dr. Mimar Kadir Topbaş Meydanı",
    "latitude": 41.001093,
    "longitude": 28.948794,
    "address": "Fatih, İstanbul (Meydan)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Sabit tuvalet (Meydan) • Bebek bakım odası: Yok • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-145",
    "name": "Dr. Mimar Kadir Topbaş Meydanı",
    "latitude": 41.000937,
    "longitude": 28.948417,
    "address": "Fatih, İstanbul (Meydan)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Sabit tuvalet (Meydan) • Bebek bakım odası: Yok • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-146",
    "name": "Büyükdere Atatürk Fidanlığı",
    "latitude": 41.153836,
    "longitude": 29.030711,
    "address": "Sarıyer, İstanbul (Yeşil Alanlar)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Modüler tuvalet (Yeşil Alanlar) • Bebek bakım odası: Var • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-147",
    "name": "Duatepe Parkı",
    "latitude": 41.088223,
    "longitude": 29.051023,
    "address": "Sarıyer, İstanbul (Yeşil Alanlar)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Modüler tuvalet (Yeşil Alanlar) • Bebek bakım odası: Var • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-148",
    "name": "Sarıyer Liseliler Parkı",
    "latitude": 41.163227,
    "longitude": 29.049107,
    "address": "Sarıyer, İstanbul (Yeşil Alanlar)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Sabit tuvalet (Yeşil Alanlar) • Bebek bakım odası: Var • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-149",
    "name": "Orhangazi Şehir Parkı/doğu 2 Kadın WC",
    "latitude": 40.926511,
    "longitude": 29.118962,
    "address": "Maltepe, İstanbul (Yeşil Alanlar)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Modüler tuvalet (Yeşil Alanlar) • Bebek bakım odası: Var • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-150",
    "name": "M4 Küçükyalı",
    "latitude": 40.948438,
    "longitude": 29.122829,
    "address": "Maltepe, İstanbul (Ulaşım)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Sabit tuvalet (Ulaşım) • Bebek bakım odası: Var • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL) • İstasyon çalışma saatleri geçerlidir (09:00–21:00)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-151",
    "name": "M4 Hastane",
    "latitude": 40.91709,
    "longitude": 29.17603,
    "address": "Maltepe, İstanbul (Ulaşım)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Sabit tuvalet (Ulaşım) • Bebek bakım odası: Var • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL) • İstasyon çalışma saatleri geçerlidir (09:00–21:00)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-152",
    "name": "M4 Soğanlık",
    "latitude": 40.911831,
    "longitude": 29.193432,
    "address": "Maltepe, İstanbul (Ulaşım)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Sabit tuvalet (Ulaşım) • Bebek bakım odası: Var • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL) • İstasyon çalışma saatleri geçerlidir (09:00–21:00)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-153",
    "name": "M8 Bostancı",
    "latitude": 40.951317,
    "longitude": 29.097241,
    "address": "Maltepe, İstanbul (Ulaşım)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Sabit tuvalet (Ulaşım) • Bebek bakım odası: Var • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL) • İstasyon çalışma saatleri geçerlidir (09:00–21:00)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-154",
    "name": "Dedepaşa Caddesi Parkı",
    "latitude": 40.9397,
    "longitude": 29.312516,
    "address": "Pendik, İstanbul (Yeşil Alanlar)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Modüler tuvalet (Yeşil Alanlar) • Bebek bakım odası: Var • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-155",
    "name": "Kaynarca Bölge Parkı",
    "latitude": 40.884861,
    "longitude": 29.263975,
    "address": "Pendik, İstanbul (Yeşil Alanlar)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Modüler tuvalet (Yeşil Alanlar) • Bebek bakım odası: Var • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-156",
    "name": "Kaynarca Sahil Parkı",
    "latitude": 40.87028,
    "longitude": 29.252991,
    "address": "Pendik, İstanbul (Yeşil Alanlar)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Modüler tuvalet (Yeşil Alanlar) • Bebek bakım odası: Var • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-157",
    "name": "Osmangazi Parkı",
    "latitude": 40.924637,
    "longitude": 29.293821,
    "address": "Pendik, İstanbul (Yeşil Alanlar)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Modüler tuvalet (Yeşil Alanlar) • Bebek bakım odası: Yok • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-158",
    "name": "Toprak Dede Hayrettin Karaca Parkı",
    "latitude": 40.875744,
    "longitude": 29.234068,
    "address": "Pendik, İstanbul (Meydan)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Sabit tuvalet (Meydan) • Bebek bakım odası: Var • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-159",
    "name": "Şehitler Parkı",
    "latitude": 40.877654,
    "longitude": 29.221539,
    "address": "Pendik, İstanbul (Yeşil Alanlar)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Modüler tuvalet (Yeşil Alanlar) • Bebek bakım odası: Var • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-160",
    "name": "Kartal Tavşantepe Vadisi Parkı",
    "latitude": 40.938858,
    "longitude": 29.210966,
    "address": "Pendik, İstanbul (Yeşil Alanlar)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Modüler tuvalet (Yeşil Alanlar) • Bebek bakım odası: Var • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-161",
    "name": "M4 Pendik",
    "latitude": 40.888447,
    "longitude": 29.238884,
    "address": "Pendik, İstanbul (Ulaşım)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Sabit tuvalet (Ulaşım) • Bebek bakım odası: Var • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL) • İstasyon çalışma saatleri geçerlidir (09:00–21:00)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-162",
    "name": "M4 Tavşantepe",
    "latitude": 40.882562,
    "longitude": 29.246617,
    "address": "Pendik, İstanbul (Ulaşım)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Sabit tuvalet (Ulaşım) • Bebek bakım odası: Var • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL) • İstasyon çalışma saatleri geçerlidir (09:00–21:00)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-164",
    "name": "M4 Fevzi Çakmak - Hastane",
    "latitude": 40.888665,
    "longitude": 29.262824,
    "address": "Pendik, İstanbul (Ulaşım)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Sabit tuvalet (Ulaşım) • Bebek bakım odası: Yok • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL) • İstasyon çalışma saatleri geçerlidir (09:00–21:00)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-165",
    "name": "M4 Kurtköy",
    "latitude": 40.910524,
    "longitude": 29.297382,
    "address": "Pendik, İstanbul (Ulaşım)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Sabit tuvalet (Ulaşım) • Bebek bakım odası: Yok • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL) • İstasyon çalışma saatleri geçerlidir (09:00–21:00)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-166",
    "name": "M4 Sabiha Gökçen",
    "latitude": 40.907098,
    "longitude": 29.31224,
    "address": "Pendik, İstanbul (Ulaşım)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Sabit tuvalet (Ulaşım) • Bebek bakım odası: Yok • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL) • İstasyon çalışma saatleri geçerlidir (09:00–21:00)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-167",
    "name": "Sultanbeyli Gölet Parkı",
    "latitude": 40.953056,
    "longitude": 29.276252,
    "address": "Sultanbeyli, İstanbul (Yeşil Alanlar)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Modüler tuvalet (Yeşil Alanlar) • Bebek bakım odası: Var • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-168",
    "name": "Şile Terminal",
    "latitude": 41.171934,
    "longitude": 29.608486,
    "address": "Şile, İstanbul (Ulaşım)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Modüler tuvalet (Ulaşım) • Bebek bakım odası: Yok • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL) • İstasyon çalışma saatleri geçerlidir (09:00–21:00)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-169",
    "name": "Kamil Abduş Lagün Parkı",
    "latitude": 40.831665,
    "longitude": 29.279391,
    "address": "Tuzla, İstanbul (Yeşil Alanlar)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Sabit tuvalet (Yeşil Alanlar) • Bebek bakım odası: Yok • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-170",
    "name": "Kamil Abduş Lagün Parkı",
    "latitude": 40.831669,
    "longitude": 29.279457,
    "address": "Tuzla, İstanbul (Yeşil Alanlar)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Sabit tuvalet (Yeşil Alanlar) • Bebek bakım odası: Var • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-171",
    "name": "Şehit Ömer Öner Parkı",
    "latitude": 40.814835,
    "longitude": 29.303026,
    "address": "Tuzla, İstanbul (Ulaşım)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Modüler tuvalet (Ulaşım) • Bebek bakım odası: Var • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL) • İstasyon çalışma saatleri geçerlidir (09:00–21:00)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-172",
    "name": "M5 Altınşehir",
    "latitude": 41.01675,
    "longitude": 29.139752,
    "address": "Ümraniye, İstanbul (Ulaşım)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Sabit tuvalet (Ulaşım) • Bebek bakım odası: Var • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL) • İstasyon çalışma saatleri geçerlidir (09:00–21:00)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-173",
    "name": "Şehitlik Parkı",
    "latitude": 41.011896,
    "longitude": 29.106017,
    "address": "Ümraniye, İstanbul (Yeşil Alanlar)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Modüler tuvalet (Yeşil Alanlar) • Bebek bakım odası: Yok • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-174",
    "name": "M5 Ihlamur Kuyu",
    "latitude": 41.026048,
    "longitude": 29.096631,
    "address": "Ümraniye, İstanbul (Ulaşım)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Sabit tuvalet (Ulaşım) • Bebek bakım odası: Var • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL) • İstasyon çalışma saatleri geçerlidir (09:00–21:00)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-175",
    "name": "M5 Ümraniye",
    "latitude": 41.024775,
    "longitude": 29.084794,
    "address": "Ümraniye, İstanbul (Ulaşım)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Sabit tuvalet (Ulaşım) • Bebek bakım odası: Var • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL) • İstasyon çalışma saatleri geçerlidir (09:00–21:00)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-176",
    "name": "Ümraniye Sütçü İmam Caddesi",
    "latitude": 41.023577,
    "longitude": 29.096149,
    "address": "Ümraniye, İstanbul (Meydan)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Modüler tuvalet (Meydan) • Bebek bakım odası: Yok • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-177",
    "name": "M5 Dudullu",
    "latitude": 41.015594,
    "longitude": 29.163379,
    "address": "Ümraniye, İstanbul (Ulaşım)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Sabit tuvalet (Ulaşım) • Bebek bakım odası: Var • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL) • İstasyon çalışma saatleri geçerlidir (09:00–21:00)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-178",
    "name": "M5 Necip Fazıl",
    "latitude": 41.016172,
    "longitude": 29.178967,
    "address": "Ümraniye, İstanbul (Ulaşım)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Sabit tuvalet (Ulaşım) • Bebek bakım odası: Var • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL) • İstasyon çalışma saatleri geçerlidir (09:00–21:00)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-179",
    "name": "Kalamış Parkı",
    "latitude": 40.980871,
    "longitude": 29.037179,
    "address": "Kadıköy, İstanbul (Yeşil Alanlar)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Modüler tuvalet (Yeşil Alanlar) • Bebek bakım odası: Var • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-180",
    "name": "M8 Huzur",
    "latitude": 41.022279,
    "longitude": 29.159444,
    "address": "Ümraniye, İstanbul (Ulaşım)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Sabit tuvalet (Ulaşım) • Bebek bakım odası: Var • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL) • İstasyon çalışma saatleri geçerlidir (09:00–21:00)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-181",
    "name": "M4 Göztepe",
    "latitude": 40.993789,
    "longitude": 29.071083,
    "address": "Üsküdar, İstanbul (Ulaşım)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Sabit tuvalet (Ulaşım) • Bebek bakım odası: Var • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL) • İstasyon çalışma saatleri geçerlidir (09:00–21:00)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-182",
    "name": "M4 Ünalan",
    "latitude": 40.997282,
    "longitude": 29.059778,
    "address": "Üsküdar, İstanbul (Ulaşım)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Sabit tuvalet (Ulaşım) • Bebek bakım odası: Var • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL) • İstasyon çalışma saatleri geçerlidir (09:00–21:00)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-183",
    "name": "Dr. Mimar Kadir Topbaş Meydanı",
    "latitude": 40.999459,
    "longitude": 28.952965,
    "address": "Fatih, İstanbul (Meydan)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Sabit tuvalet (Meydan) • Bebek bakım odası: Yok • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-184",
    "name": "Dr. Mimar Kadir Topbaş Meydanı",
    "latitude": 41.000761,
    "longitude": 28.94747,
    "address": "Fatih, İstanbul (Meydan)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Sabit tuvalet (Meydan) • Bebek bakım odası: Yok • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-185",
    "name": "Dr. Mimar Kadir Topbaş Meydanı",
    "latitude": 41.000148,
    "longitude": 28.945048,
    "address": "Fatih, İstanbul (Meydan)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Sabit tuvalet (Meydan) • Bebek bakım odası: Yok • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-186",
    "name": "Sarayburnu Parkı - Çatladıkapı Parkı Arası Orta Ve Yan Refüjler",
    "latitude": 41.016638,
    "longitude": 28.984434,
    "address": "Fatih, İstanbul (Yeşil Alanlar)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Modüler tuvalet (Yeşil Alanlar) • Bebek bakım odası: Var • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-187",
    "name": "Kapalıçarşı",
    "latitude": 41.010548,
    "longitude": 28.967892,
    "address": "Fatih, İstanbul (Alışveriş)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Sabit tuvalet (Alışveriş) • Bebek bakım odası: Var • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-188",
    "name": "Aksaray Yeraltı Çarşısı",
    "latitude": 41.009029,
    "longitude": 28.952816,
    "address": "Fatih, İstanbul (Alışveriş)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Sabit tuvalet (Alışveriş) • Bebek bakım odası: Yok • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-190",
    "name": "Fatih Camii",
    "latitude": 41.019708,
    "longitude": 28.948894,
    "address": "Fatih, İstanbul (İbadethane)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Sabit tuvalet (İbadethane) • Bebek bakım odası: Var • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-191",
    "name": "Aksaray Valide Sultan Camii",
    "latitude": 41.010234,
    "longitude": 28.952315,
    "address": "Fatih, İstanbul (İbadethane)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Sabit tuvalet (İbadethane) • Bebek bakım odası: Yok • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-192",
    "name": "Laleli Camii",
    "latitude": 41.01037,
    "longitude": 28.956012,
    "address": "Fatih, İstanbul (İbadethane)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Sabit tuvalet (İbadethane) • Bebek bakım odası: Yok • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-193",
    "name": "Fatih Hırka-i Şerif Camii",
    "latitude": 41.021904,
    "longitude": 28.941143,
    "address": "Fatih, İstanbul (İbadethane)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Sabit tuvalet (İbadethane) • Bebek bakım odası: Yok • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-194",
    "name": "Hadım İbrahim Paşa Camii",
    "latitude": 41.006165,
    "longitude": 28.922908,
    "address": "Fatih, İstanbul (İbadethane)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Sabit tuvalet (İbadethane) • Bebek bakım odası: Yok • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-195",
    "name": "Sümbül Efendi Camii",
    "latitude": 41.003346,
    "longitude": 28.928049,
    "address": "Fatih, İstanbul (İbadethane)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Sabit tuvalet (İbadethane) • Bebek bakım odası: Var • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-196",
    "name": "Firuzağa Camii",
    "latitude": 41.00789,
    "longitude": 28.975974,
    "address": "Fatih, İstanbul (İbadethane)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Sabit tuvalet (İbadethane) • Bebek bakım odası: Yok • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-197",
    "name": "M7 Kazım Karabekir",
    "latitude": 41.085126,
    "longitude": 28.909165,
    "address": "Gaziosmanpaşa, İstanbul (Ulaşım)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Sabit tuvalet (Ulaşım) • Bebek bakım odası: Var • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL) • İstasyon çalışma saatleri geçerlidir (09:00–21:00)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-198",
    "name": "M7 Yenimahalle",
    "latitude": 41.083664,
    "longitude": 28.893383,
    "address": "Gaziosmanpaşa, İstanbul (Ulaşım)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Sabit tuvalet (Ulaşım) • Bebek bakım odası: Var • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL) • İstasyon çalışma saatleri geçerlidir (09:00–21:00)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-199",
    "name": "Küçükköy Meydan",
    "latitude": 41.069724,
    "longitude": 28.90742,
    "address": "Gaziosmanpaşa, İstanbul (Meydan)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Sabit tuvalet (Meydan) • Bebek bakım odası: Yok • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-200",
    "name": "Sadabat Mesire Alanı - 1",
    "latitude": 41.067707,
    "longitude": 28.962409,
    "address": "Kağıthane, İstanbul (Yeşil Alanlar)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Sabit tuvalet (Yeşil Alanlar) • Bebek bakım odası: Var • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-201",
    "name": "M7 Nurtepe Batı",
    "latitude": 41.079479,
    "longitude": 28.962865,
    "address": "Kağıthane, İstanbul (Ulaşım)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Sabit tuvalet (Ulaşım) • Bebek bakım odası: Var • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL) • İstasyon çalışma saatleri geçerlidir (09:00–21:00)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-202",
    "name": "M7 Çağlayan Batı",
    "latitude": 41.071174,
    "longitude": 28.979183,
    "address": "Kağıthane, İstanbul (Ulaşım)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Sabit tuvalet (Ulaşım) • Bebek bakım odası: Var • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL) • İstasyon çalışma saatleri geçerlidir (09:00–21:00)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-203",
    "name": "Küçükçekmece Gölü Sahil Parkı",
    "latitude": 40.999677,
    "longitude": 28.76613,
    "address": "Küçükçekmece, İstanbul (Yeşil Alanlar)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Modüler tuvalet (Yeşil Alanlar) • Bebek bakım odası: Var • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-204",
    "name": "Menekşe Deresi Parkı",
    "latitude": 41.037133,
    "longitude": 28.769341,
    "address": "Küçükçekmece, İstanbul (Yeşil Alanlar)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Modüler tuvalet (Yeşil Alanlar) • Bebek bakım odası: Var • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-205",
    "name": "Küçükçekmece Tepe Üstü Meydan",
    "latitude": 40.997649,
    "longitude": 28.777261,
    "address": "Küçükçekmece, İstanbul (Meydan)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Modüler tuvalet (Meydan) • Bebek bakım odası: Var • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-206",
    "name": "Emirgan Korusu",
    "latitude": 41.107987,
    "longitude": 29.048391,
    "address": "Sarıyer, İstanbul (Yeşil Alanlar)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Modüler tuvalet (Yeşil Alanlar) • Bebek bakım odası: Var • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-207",
    "name": "Emirgan Korusu",
    "latitude": 41.107235,
    "longitude": 29.053712,
    "address": "Sarıyer, İstanbul (Yeşil Alanlar)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Sabit tuvalet (Yeşil Alanlar) • Bebek bakım odası: Yok • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-208",
    "name": "Emirgan Korusu",
    "latitude": 41.111036,
    "longitude": 29.055583,
    "address": "Sarıyer, İstanbul (Yeşil Alanlar)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Sabit tuvalet (Yeşil Alanlar) • Bebek bakım odası: Var • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-209",
    "name": "Emirgan Korusu",
    "latitude": 41.109314,
    "longitude": 29.052102,
    "address": "Sarıyer, İstanbul (Yeşil Alanlar)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Modüler tuvalet (Yeşil Alanlar) • Bebek bakım odası: Var • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-210",
    "name": "Emirgan Korusu",
    "latitude": 41.108774,
    "longitude": 29.055239,
    "address": "Sarıyer, İstanbul (Yeşil Alanlar)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Sabit tuvalet (Yeşil Alanlar) • Bebek bakım odası: Yok • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-211",
    "name": "Orgeneral Abdurrahman Nafiz Gürman Parkı",
    "latitude": 41.003845,
    "longitude": 28.882984,
    "address": "Bahçelievler, İstanbul (Yeşil Alanlar)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Modüler tuvalet (Yeşil Alanlar) • Bebek bakım odası: Var • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-212",
    "name": "Fatih Çeşmesi Mesire Alanı",
    "latitude": 41.169151,
    "longitude": 28.94374,
    "address": "Sarıyer, İstanbul (Yeşil Alanlar)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Sabit tuvalet (Yeşil Alanlar) • Bebek bakım odası: Yok • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-213",
    "name": "M5 Altunizade",
    "latitude": 41.022492,
    "longitude": 29.0451,
    "address": "Üsküdar, İstanbul (Ulaşım)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Sabit tuvalet (Ulaşım) • Bebek bakım odası: Var • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL) • İstasyon çalışma saatleri geçerlidir (09:00–21:00)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-214",
    "name": "İstanbul Kent Üniversitesi Mesut Yılmaz Hatıra Ormanı",
    "latitude": 41.030744,
    "longitude": 29.067945,
    "address": "Üsküdar, İstanbul (Yeşil Alanlar)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Modüler tuvalet (Yeşil Alanlar) • Bebek bakım odası: Var • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-215",
    "name": "Büyük Çamlıca Cami Yakın Çevresi",
    "latitude": 41.03559,
    "longitude": 29.069434,
    "address": "Üsküdar, İstanbul (İbadethane)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Sabit tuvalet (İbadethane) • Bebek bakım odası: Var • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-216",
    "name": "M5 Fıstıkağacı",
    "latitude": 41.028222,
    "longitude": 29.028752,
    "address": "Üsküdar, İstanbul (Ulaşım)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Sabit tuvalet (Ulaşım) • Bebek bakım odası: Var • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL) • İstasyon çalışma saatleri geçerlidir (09:00–21:00)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-217",
    "name": "Harem - Üsküdar Arası Sahil Parkları",
    "latitude": 41.023084,
    "longitude": 29.073241,
    "address": "Üsküdar, İstanbul (Yeşil Alanlar)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Sabit tuvalet (Yeşil Alanlar) • Bebek bakım odası: Var • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-218",
    "name": "Harem - Üsküdar Arası Sahil Parkları",
    "latitude": 41.014716,
    "longitude": 29.011327,
    "address": "Üsküdar, İstanbul (Yeşil Alanlar)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Modüler tuvalet (Yeşil Alanlar) • Bebek bakım odası: Var • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-219",
    "name": "Kısıklı Mehmet Akif Ersoy Parkı",
    "latitude": 41.022853,
    "longitude": 29.063397,
    "address": "Üsküdar, İstanbul (Yeşil Alanlar)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Sabit tuvalet (Yeşil Alanlar) • Bebek bakım odası: Yok • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-220",
    "name": "Millet Parkı",
    "latitude": 41.023346,
    "longitude": 29.055736,
    "address": "Üsküdar, İstanbul (Yeşil Alanlar)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Sabit tuvalet (Yeşil Alanlar) • Bebek bakım odası: Yok • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-221",
    "name": "Valide-i Cedid Cami Bahçesi",
    "latitude": 41.024956,
    "longitude": 29.014469,
    "address": "Üsküdar, İstanbul (İbadethane)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Sabit tuvalet (İbadethane) • Bebek bakım odası: Yok • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-222",
    "name": "Vaniköy Parkı",
    "latitude": 41.068949,
    "longitude": 29.057136,
    "address": "Üsküdar, İstanbul (Yeşil Alanlar)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Modüler tuvalet (Yeşil Alanlar) • Bebek bakım odası: Yok • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-223",
    "name": "Büyük Çamlıca Korusu",
    "latitude": 41.026414,
    "longitude": 29.068084,
    "address": "Üsküdar, İstanbul (Yeşil Alanlar)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Modüler tuvalet (Yeşil Alanlar) • Bebek bakım odası: Var • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-224",
    "name": "Fethipaşa Korusu",
    "latitude": 41.032478,
    "longitude": 29.027133,
    "address": "Üsküdar, İstanbul (Yeşil Alanlar)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Modüler tuvalet (Yeşil Alanlar) • Bebek bakım odası: Var • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-225",
    "name": "Küçük Çamlıca Korusu",
    "latitude": 41.019983,
    "longitude": 29.067188,
    "address": "Üsküdar, İstanbul (Yeşil Alanlar)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Modüler tuvalet (Yeşil Alanlar) • Bebek bakım odası: Var • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-226",
    "name": "Bağlarbaşı Parkı",
    "latitude": 41.023955,
    "longitude": 29.036237,
    "address": "Üsküdar, İstanbul (Meydan)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Sabit tuvalet (Meydan) • Bebek bakım odası: Var • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-227",
    "name": "Üsküdar Meydanı",
    "latitude": 41.027756,
    "longitude": 29.016529,
    "address": "Üsküdar, İstanbul (Meydan)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Sabit tuvalet (Meydan) • Bebek bakım odası: Var • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-228",
    "name": "M5 Üsküdar",
    "latitude": 41.02761,
    "longitude": 29.016446,
    "address": "Üsküdar, İstanbul (Ulaşım)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Sabit tuvalet (Ulaşım) • Bebek bakım odası: Var • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL) • İstasyon çalışma saatleri geçerlidir (09:00–21:00)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-229",
    "name": "Üsküdar Mihrimah Sultan Camii",
    "latitude": 41.02658,
    "longitude": 29.01578,
    "address": "Üsküdar, İstanbul (İbadethane)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Sabit tuvalet (İbadethane) • Bebek bakım odası: Yok • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-230",
    "name": "Üsküdar Valide-i Atik Camii",
    "latitude": 41.019119,
    "longitude": 29.023726,
    "address": "Üsküdar, İstanbul (İbadethane)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Sabit tuvalet (İbadethane) • Bebek bakım odası: Yok • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-231",
    "name": "Arnavutköy Yeniköy Sahili",
    "latitude": 41.32887,
    "longitude": 28.716947,
    "address": "Arnavutköy, İstanbul (Plaj)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Konteyner tuvalet (Plaj) • Bebek bakım odası: Yok • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-232",
    "name": "Avcılar Sahil Parkı - 1",
    "latitude": 40.970695,
    "longitude": 28.723265,
    "address": "Avcılar, İstanbul (Yeşil Alanlar)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Modüler tuvalet (Yeşil Alanlar) • Bebek bakım odası: Var • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-233",
    "name": "Avcılar Sahil Parkı - 2",
    "latitude": 40.976152,
    "longitude": 28.745803,
    "address": "Avcılar, İstanbul (Yeşil Alanlar)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Modüler tuvalet (Yeşil Alanlar) • Bebek bakım odası: Var • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-234",
    "name": "Avcılar Sahil Parkı - 2",
    "latitude": 40.971752,
    "longitude": 28.737873,
    "address": "Avcılar, İstanbul (Plaj)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Konteyner tuvalet (Plaj) • Bebek bakım odası: Yok • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-235",
    "name": "Avcılar Vatan Hastanesi Kavşağı - Avcılar Kavşağı Arası",
    "latitude": 40.984874,
    "longitude": 28.724417,
    "address": "Avcılar, İstanbul (Ulaşım)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Modüler tuvalet (Ulaşım) • Bebek bakım odası: Var • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL) • İstasyon çalışma saatleri geçerlidir (09:00–21:00)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-236",
    "name": "M3 İstoç",
    "latitude": 41.064806,
    "longitude": 28.826071,
    "address": "Bağcılar, İstanbul (Ulaşım)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Sabit tuvalet (Ulaşım) • Bebek bakım odası: Yok • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL) • İstasyon çalışma saatleri geçerlidir (09:00–21:00)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-237",
    "name": "M7 Oruç Reis Doğu",
    "latitude": 41.063649,
    "longitude": 28.855832,
    "address": "Bağcılar, İstanbul (Ulaşım)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Sabit tuvalet (Ulaşım) • Bebek bakım odası: Var • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL) • İstasyon çalışma saatleri geçerlidir (09:00–21:00)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-238",
    "name": "M7 Oruç Reis Batı",
    "latitude": 41.060717,
    "longitude": 28.854589,
    "address": "Bağcılar, İstanbul (Ulaşım)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Sabit tuvalet (Ulaşım) • Bebek bakım odası: Var • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL) • İstasyon çalışma saatleri geçerlidir (09:00–21:00)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-239",
    "name": "M7 Tekstilkent",
    "latitude": 41.0701,
    "longitude": 28.866156,
    "address": "Bağcılar, İstanbul (Ulaşım)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Sabit tuvalet (Ulaşım) • Bebek bakım odası: Var • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL) • İstasyon çalışma saatleri geçerlidir (09:00–21:00)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-240",
    "name": "M1 Kirazlı",
    "latitude": 41.03311,
    "longitude": 28.842359,
    "address": "Bağcılar, İstanbul (Ulaşım)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Sabit tuvalet (Ulaşım) • Bebek bakım odası: Yok • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL) • İstasyon çalışma saatleri geçerlidir (09:00–21:00)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-242",
    "name": "M3 Mahmutbey",
    "latitude": 41.05431,
    "longitude": 28.830582,
    "address": "Bağcılar, İstanbul (Ulaşım)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Sabit tuvalet (Ulaşım) • Bebek bakım odası: Yok • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL) • İstasyon çalışma saatleri geçerlidir (09:00–21:00)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-243",
    "name": "Ataköy Kavşağı - Çobançeşme Kavşağı Arası Orta Ve Yan Refüjler",
    "latitude": 40.993042,
    "longitude": 28.835266,
    "address": "Bahçelievler, İstanbul (Ulaşım)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Modüler tuvalet (Ulaşım) • Bebek bakım odası: Var • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL) • İstasyon çalışma saatleri geçerlidir (09:00–21:00)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-244",
    "name": "İETT Yenibosna Hareket Amirliği",
    "latitude": 40.990539,
    "longitude": 28.838209,
    "address": "Bahçelievler, İstanbul (Ulaşım)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Modüler tuvalet (Ulaşım) • Bebek bakım odası: Var • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL) • İstasyon çalışma saatleri geçerlidir (09:00–21:00)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-245",
    "name": "Şirinevler Halk Pazarı",
    "latitude": 40.997207,
    "longitude": 28.850179,
    "address": "Bahçelievler, İstanbul (Alışveriş)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Sabit tuvalet (Alışveriş) • Bebek bakım odası: Yok • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-246",
    "name": "Aytekin Kotil Parkı",
    "latitude": 40.979311,
    "longitude": 28.888124,
    "address": "Bakırköy, İstanbul (Yeşil Alanlar)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Modüler tuvalet (Yeşil Alanlar) • Bebek bakım odası: Var • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-247",
    "name": "Baruthane Millet Bahçesi Parkı",
    "latitude": 40.974683,
    "longitude": 28.860455,
    "address": "Bakırköy, İstanbul (Yeşil Alanlar)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Sabit tuvalet (Yeşil Alanlar) • Bebek bakım odası: Var • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-248",
    "name": "M7 Göztepe",
    "latitude": 41.057067,
    "longitude": 28.846314,
    "address": "Bağcılar, İstanbul (Ulaşım)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Sabit tuvalet (Ulaşım) • Bebek bakım odası: Var • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL) • İstasyon çalışma saatleri geçerlidir (09:00–21:00)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-249",
    "name": "Azerbaycan Dostluk Parkı",
    "latitude": 41.043586,
    "longitude": 28.854884,
    "address": "Bağcılar, İstanbul (Yeşil Alanlar)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Modüler tuvalet (Yeşil Alanlar) • Bebek bakım odası: Var • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-250",
    "name": "M3 Yenimahalle",
    "latitude": 41.040996,
    "longitude": 28.835893,
    "address": "Bağcılar, İstanbul (Ulaşım)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Sabit tuvalet (Ulaşım) • Bebek bakım odası: Var • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL) • İstasyon çalışma saatleri geçerlidir (09:00–21:00)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-251",
    "name": "Küçükçekmece Menekşe Parkı",
    "latitude": 40.982359,
    "longitude": 28.76223,
    "address": "Bakırköy, İstanbul (Yeşil Alanlar)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Modüler tuvalet (Yeşil Alanlar) • Bebek bakım odası: Var • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-252",
    "name": "M3 Başak Konutları",
    "latitude": 41.09732,
    "longitude": 28.79094,
    "address": "Başakşehir, İstanbul (Ulaşım)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Sabit tuvalet (Ulaşım) • Bebek bakım odası: Yok • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL) • İstasyon çalışma saatleri geçerlidir (09:00–21:00)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-254",
    "name": "M3 Siteler",
    "latitude": 41.087318,
    "longitude": 28.796712,
    "address": "Başakşehir, İstanbul (Ulaşım)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Sabit tuvalet (Ulaşım) • Bebek bakım odası: Yok • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL) • İstasyon çalışma saatleri geçerlidir (09:00–21:00)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-255",
    "name": "Kuruçeşme Parkı",
    "latitude": 41.059531,
    "longitude": 29.036291,
    "address": "Beşiktaş, İstanbul (Yeşil Alanlar)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Modüler tuvalet (Yeşil Alanlar) • Bebek bakım odası: Var • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-256",
    "name": "Zincirlikuyu Kavşağı",
    "latitude": 41.066048,
    "longitude": 29.01219,
    "address": "Beşiktaş, İstanbul (Ulaşım)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Modüler tuvalet (Ulaşım) • Bebek bakım odası: Var • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL) • İstasyon çalışma saatleri geçerlidir (09:00–21:00)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-257",
    "name": "M2 Gayrettepe",
    "latitude": 41.068924,
    "longitude": 29.010722,
    "address": "Beşiktaş, İstanbul (Ulaşım)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Sabit tuvalet (Ulaşım) • Bebek bakım odası: Yok • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL) • İstasyon çalışma saatleri geçerlidir (09:00–21:00)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-258",
    "name": "Ortaköy Camii",
    "latitude": 41.04764,
    "longitude": 29.026875,
    "address": "Beşiktaş, İstanbul (İbadethane)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Sabit tuvalet (İbadethane) • Bebek bakım odası: Yok • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-259",
    "name": "Gürpınar Kavşağı - M.sinan Kavşağı Arası (s Rampası)",
    "latitude": 41.022667,
    "longitude": 28.623735,
    "address": "Beylikdüzü, İstanbul (Ulaşım)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Modüler tuvalet (Ulaşım) • Bebek bakım odası: Var • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL) • İstasyon çalışma saatleri geçerlidir (09:00–21:00)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-260",
    "name": "Beylikdüzü 100. Yıl Meydanı",
    "latitude": 41.01136,
    "longitude": 28.65133,
    "address": "Beylikdüzü, İstanbul (Ulaşım)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Modüler tuvalet (Ulaşım) • Bebek bakım odası: Var • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL) • İstasyon çalışma saatleri geçerlidir (09:00–21:00)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-261",
    "name": "Dolmabahçe Cami Bahçesi",
    "latitude": 41.036562,
    "longitude": 28.994917,
    "address": "Beyoğlu, İstanbul (İbadethane)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Sabit tuvalet (İbadethane) • Bebek bakım odası: Var • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-262",
    "name": "Taksim Gezi Parkı",
    "latitude": 41.039247,
    "longitude": 28.987378,
    "address": "Beyoğlu, İstanbul (Yeşil Alanlar)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Sabit tuvalet (Yeşil Alanlar) • Bebek bakım odası: Var • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-263",
    "name": "M2 Hacıosman",
    "latitude": 41.139917,
    "longitude": 29.030298,
    "address": "Beyoğlu, İstanbul (Ulaşım)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Sabit tuvalet (Ulaşım) • Bebek bakım odası: Yok • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL) • İstasyon çalışma saatleri geçerlidir (09:00–21:00)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-264",
    "name": "Galatasaray",
    "latitude": 41.033491,
    "longitude": 28.978092,
    "address": "Beyoğlu, İstanbul (Meydan)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Sabit tuvalet (Meydan) • Bebek bakım odası: Yok • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-265",
    "name": "Kılıç Ali Paşa Camii",
    "latitude": 41.026236,
    "longitude": 28.98087,
    "address": "Beyoğlu, İstanbul (İbadethane)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Sabit tuvalet (İbadethane) • Bebek bakım odası: Yok • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-266",
    "name": "Kordon Boyu Sahil Parkı",
    "latitude": 41.017386,
    "longitude": 28.586621,
    "address": "Büyükçekmece, İstanbul (Yeşil Alanlar)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Modüler tuvalet (Yeşil Alanlar) • Bebek bakım odası: Var • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-267",
    "name": "Yalıköy Plajı 1",
    "latitude": 41.483659,
    "longitude": 28.302646,
    "address": "Çatalca, İstanbul (Plaj)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Konteyner tuvalet (Plaj) • Bebek bakım odası: Yok • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-268",
    "name": "Rahmi Demir Kent Ormanı",
    "latitude": 41.03875,
    "longitude": 29.18478,
    "address": "Çekmeköy, İstanbul (Yeşil Alanlar)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Sabit tuvalet (Yeşil Alanlar) • Bebek bakım odası: Var • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-269",
    "name": "15 Temmuz Demokrasi Otogarı Orta Ve Yan Refüjler",
    "latitude": 41.039103,
    "longitude": 28.893326,
    "address": "Bayrampaşa, İstanbul (Ulaşım)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Sabit tuvalet (Ulaşım) • Bebek bakım odası: Var • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL) • İstasyon çalışma saatleri geçerlidir (09:00–21:00)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-270",
    "name": "15 Temmuz Demokrasi Otogarı Orta Ve Yan Refüjler",
    "latitude": 41.041737,
    "longitude": 28.894308,
    "address": "Bayrampaşa, İstanbul (Ulaşım)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Sabit tuvalet (Ulaşım) • Bebek bakım odası: Var • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL) • İstasyon çalışma saatleri geçerlidir (09:00–21:00)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-271",
    "name": "15 Temmuz Demokrasi Otogarı Orta Ve Yan Refüjler",
    "latitude": 41.040333,
    "longitude": 28.894622,
    "address": "Bayrampaşa, İstanbul (Ulaşım)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Sabit tuvalet (Ulaşım) • Bebek bakım odası: Var • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL) • İstasyon çalışma saatleri geçerlidir (09:00–21:00)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-272",
    "name": "Esenyurt Gaziler Parkı",
    "latitude": 41.023915,
    "longitude": 28.667316,
    "address": "Esenyurt, İstanbul (Yeşil Alanlar)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Modüler tuvalet (Yeşil Alanlar) • Bebek bakım odası: Var • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-273",
    "name": "M7 Çırçır Doğu",
    "latitude": 41.080357,
    "longitude": 28.936114,
    "address": "Eyüpsultan, İstanbul (Ulaşım)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Sabit tuvalet (Ulaşım) • Bebek bakım odası: Var • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL) • İstasyon çalışma saatleri geçerlidir (09:00–21:00)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-274",
    "name": "Silahtarağa Parkı",
    "latitude": 41.06256,
    "longitude": 28.944632,
    "address": "Eyüpsultan, İstanbul (Yeşil Alanlar)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Modüler tuvalet (Yeşil Alanlar) • Bebek bakım odası: Var • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-275",
    "name": "15 Temmuz Kent Ormanı 1. Etap",
    "latitude": 41.16,
    "longitude": 28.889375,
    "address": "Eyüpsultan, İstanbul (Yeşil Alanlar)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Sabit tuvalet (Yeşil Alanlar) • Bebek bakım odası: Var • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-276",
    "name": "15 Temmuz Kent Ormanı 1. Etap",
    "latitude": 41.160036,
    "longitude": 28.881968,
    "address": "Eyüpsultan, İstanbul (Yeşil Alanlar)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Sabit tuvalet (Yeşil Alanlar) • Bebek bakım odası: Var • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-277",
    "name": "15 Temmuz Kent Ormanı 1. Etap",
    "latitude": 41.162376,
    "longitude": 28.874114,
    "address": "Eyüpsultan, İstanbul (Yeşil Alanlar)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Sabit tuvalet (Yeşil Alanlar) • Bebek bakım odası: Var • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-278",
    "name": "15 Temmuz Kent Ormanı 2. Etap",
    "latitude": 41.144662,
    "longitude": 28.898527,
    "address": "Eyüpsultan, İstanbul (Yeşil Alanlar)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Sabit tuvalet (Yeşil Alanlar) • Bebek bakım odası: Var • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-279",
    "name": "15 Temmuz Kent Ormanı 3. Etap",
    "latitude": 41.157905,
    "longitude": 28.873039,
    "address": "Eyüpsultan, İstanbul (Yeşil Alanlar)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Sabit tuvalet (Yeşil Alanlar) • Bebek bakım odası: Var • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-280",
    "name": "Eyüpsultan Camii",
    "latitude": 41.047801,
    "longitude": 28.932122,
    "address": "Eyüpsultan, İstanbul (İbadethane)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Sabit tuvalet (İbadethane) • Bebek bakım odası: Var • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-281",
    "name": "Arkeoloji Parkı",
    "latitude": 41.014912,
    "longitude": 28.952981,
    "address": "Fatih, İstanbul (Yeşil Alanlar)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Sabit tuvalet (Yeşil Alanlar) • Bebek bakım odası: Yok • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-282",
    "name": "Yavuz Sultan Selim Cami Külliyesi Bahçesi",
    "latitude": 41.02728,
    "longitude": 28.951527,
    "address": "Fatih, İstanbul (İbadethane)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Sabit tuvalet (İbadethane) • Bebek bakım odası: Yok • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-283",
    "name": "Koca Mustafa Paşa Sahil Parkı",
    "latitude": 40.991563,
    "longitude": 28.927033,
    "address": "Fatih, İstanbul (Yeşil Alanlar)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Modüler tuvalet (Yeşil Alanlar) • Bebek bakım odası: Var • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-284",
    "name": "Süleymaniye Cami Bahçesi",
    "latitude": 41.015075,
    "longitude": 28.964842,
    "address": "Fatih, İstanbul (İbadethane)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Sabit tuvalet (İbadethane) • Bebek bakım odası: Var • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-285",
    "name": "Dr. Mimar Kadir Topbaş Meydanı",
    "latitude": 41.000172,
    "longitude": 28.939897,
    "address": "Fatih, İstanbul (Meydan)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Sabit tuvalet (Meydan) • Bebek bakım odası: Yok • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-286",
    "name": "Dr. Mimar Kadir Topbaş Meydanı",
    "latitude": 41.000358,
    "longitude": 28.939786,
    "address": "Fatih, İstanbul (Yeşil Alanlar)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Modüler tuvalet (Yeşil Alanlar) • Bebek bakım odası: Var • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-287",
    "name": "Galata Köprüsü Eminönü",
    "latitude": 41.018031,
    "longitude": 28.972152,
    "address": "Fatih, İstanbul (Ulaşım)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Sabit tuvalet (Ulaşım) • Bebek bakım odası: Yok • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL) • İstasyon çalışma saatleri geçerlidir (09:00–21:00)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-288",
    "name": "Marmaray Sirkeci",
    "latitude": 41.015203,
    "longitude": 28.976398,
    "address": "Fatih, İstanbul (Ulaşım)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Sabit tuvalet (Ulaşım) • Bebek bakım odası: Var • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL) • İstasyon çalışma saatleri geçerlidir (09:00–21:00)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-289",
    "name": "Edirnekapı Mihrimah Sultan Camii",
    "latitude": 41.029409,
    "longitude": 28.935216,
    "address": "Fatih, İstanbul (İbadethane)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Sabit tuvalet (İbadethane) • Bebek bakım odası: Yok • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-290",
    "name": "Nuruosmaniye Camii",
    "latitude": 41.010025,
    "longitude": 28.970185,
    "address": "Fatih, İstanbul (İbadethane)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Sabit tuvalet (İbadethane) • Bebek bakım odası: Yok • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-291",
    "name": "M7 Karadeniz Mahallesi Doğu",
    "latitude": 41.08125,
    "longitude": 28.875024,
    "address": "Gaziosmanpaşa, İstanbul (Ulaşım)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Sabit tuvalet (Ulaşım) • Bebek bakım odası: Var • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL) • İstasyon çalışma saatleri geçerlidir (09:00–21:00)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-292",
    "name": "100. Yıl Parkı",
    "latitude": 41.010069,
    "longitude": 28.5559,
    "address": "Büyükçekmece, İstanbul (Yeşil Alanlar)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Konteyner tuvalet (Yeşil Alanlar) • Bebek bakım odası: Yok • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-293",
    "name": "Feriköy Kent Parkı",
    "latitude": 41.051855,
    "longitude": 28.977265,
    "address": "Şişli, İstanbul (Yeşil Alanlar)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Konteyner tuvalet (Yeşil Alanlar) • Bebek bakım odası: Yok • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-294",
    "name": "Mahmut Şevket Paşa Parkı",
    "latitude": 41.053745,
    "longitude": 28.961533,
    "address": "Şişli, İstanbul (Yeşil Alanlar)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Modüler tuvalet (Yeşil Alanlar) • Bebek bakım odası: Var • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-295",
    "name": "Ayamama Yaşam Vadisi 1. Etap",
    "latitude": 40.987694,
    "longitude": 28.838351,
    "address": "Bakırköy, İstanbul (Yeşil Alanlar)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Sabit tuvalet (Yeşil Alanlar) • Bebek bakım odası: Var • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-296",
    "name": "Hacıosman Atatürk Kent Ormanı Ve Derbent Bölümü",
    "latitude": 41.138735,
    "longitude": 29.030272,
    "address": "Sarıyer, İstanbul (Yeşil Alanlar)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Modüler tuvalet (Yeşil Alanlar) • Bebek bakım odası: Var • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-297",
    "name": "Hacıosman Atatürk Kent Ormanı Ve Derbent Bölümü",
    "latitude": 41.130706,
    "longitude": 29.033506,
    "address": "Sarıyer, İstanbul (Yeşil Alanlar)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Modüler tuvalet (Yeşil Alanlar) • Bebek bakım odası: Var • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-298",
    "name": "Hacıosman Atatürk Kent Ormanı Ve Derbent Bölümü",
    "latitude": 41.135828,
    "longitude": 29.025971,
    "address": "Sarıyer, İstanbul (Yeşil Alanlar)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Modüler tuvalet (Yeşil Alanlar) • Bebek bakım odası: Var • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-299",
    "name": "Kısırkaya Plajı",
    "latitude": 41.253122,
    "longitude": 28.97022,
    "address": "Sarıyer, İstanbul (Plaj)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Konteyner tuvalet (Plaj) • Bebek bakım odası: Yok • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-300",
    "name": "Silivri Boğluca Yaşam Vadisi",
    "latitude": 41.078555,
    "longitude": 28.250587,
    "address": "Silivri, İstanbul (Yeşil Alanlar)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Modüler tuvalet (Yeşil Alanlar) • Bebek bakım odası: Var • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-301",
    "name": "Silivri Semizkum Plajı",
    "latitude": 41.072545,
    "longitude": 28.163688,
    "address": "Silivri, İstanbul (Plaj)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Konteyner tuvalet (Plaj) • Bebek bakım odası: Var • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-302",
    "name": "Silivri Plaj",
    "latitude": 41.078173,
    "longitude": 28.231507,
    "address": "Silivri, İstanbul (Plaj)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Konteyner tuvalet (Plaj) • Bebek bakım odası: Yok • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-303",
    "name": "Selimpaşa Plaj",
    "latitude": 41.050564,
    "longitude": 28.384596,
    "address": "Silivri, İstanbul (Plaj)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Konteyner tuvalet (Plaj) • Bebek bakım odası: Yok • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-304",
    "name": "Cebeci Parkı",
    "latitude": 41.102858,
    "longitude": 28.87632,
    "address": "Sultangazi, İstanbul (Yeşil Alanlar)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Sabit tuvalet (Yeşil Alanlar) • Bebek bakım odası: Var • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-305",
    "name": "Şehit Vedat Barceğci Parkı",
    "latitude": 41.088662,
    "longitude": 28.879424,
    "address": "Sultangazi, İstanbul (Yeşil Alanlar)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Modüler tuvalet (Yeşil Alanlar) • Bebek bakım odası: Var • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-306",
    "name": "Gazi Parkı",
    "latitude": 41.095707,
    "longitude": 28.901084,
    "address": "Sultangazi, İstanbul (Yeşil Alanlar)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Modüler tuvalet (Yeşil Alanlar) • Bebek bakım odası: Var • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-307",
    "name": "Sultangazi Alibey Baraj Üstü Parkı",
    "latitude": 41.101442,
    "longitude": 28.915884,
    "address": "Sultangazi, İstanbul (Yeşil Alanlar)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Modüler tuvalet (Yeşil Alanlar) • Bebek bakım odası: Var • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-308",
    "name": "Maçka Demokrasi Parkı",
    "latitude": 41.04552,
    "longitude": 28.991757,
    "address": "Şişli, İstanbul (Yeşil Alanlar)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Modüler tuvalet (Yeşil Alanlar) • Bebek bakım odası: Var • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-309",
    "name": "Florya Kavşağı - Küçükçekmece Gölü Arası Orta Ve Yan Refüjler",
    "latitude": 40.986728,
    "longitude": 28.768622,
    "address": "Küçükçekmece, İstanbul (Yeşil Alanlar)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Sabit tuvalet (Yeşil Alanlar) • Bebek bakım odası: Var • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-310",
    "name": "Feriköy Semt Pazarı",
    "latitude": 41.056632,
    "longitude": 28.979878,
    "address": "Şişli, İstanbul (Alışveriş)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Modüler tuvalet (Alışveriş) • Bebek bakım odası: Var • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-311",
    "name": "M7 Mecidiyeköy Doğu",
    "latitude": 41.065583,
    "longitude": 28.996723,
    "address": "Şişli, İstanbul (Ulaşım)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Sabit tuvalet (Ulaşım) • Bebek bakım odası: Var • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL) • İstasyon çalışma saatleri geçerlidir (09:00–21:00)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-312",
    "name": "Mecidiyeköy Meydan",
    "latitude": 41.06631,
    "longitude": 28.994216,
    "address": "Şişli, İstanbul (Meydan)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Modüler tuvalet (Meydan) • Bebek bakım odası: Var • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-313",
    "name": "M2 Osmanbey",
    "latitude": 41.054148,
    "longitude": 28.98712,
    "address": "Şişli, İstanbul (Ulaşım)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Sabit tuvalet (Ulaşım) • Bebek bakım odası: Var • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL) • İstasyon çalışma saatleri geçerlidir (09:00–21:00)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-314",
    "name": "M7 Mecidiyeköy Batı",
    "latitude": 41.066121,
    "longitude": 28.994602,
    "address": "Şişli, İstanbul (Ulaşım)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Sabit tuvalet (Ulaşım) • Bebek bakım odası: Var • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL) • İstasyon çalışma saatleri geçerlidir (09:00–21:00)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-315",
    "name": "Çırpıcı Şehir Parkı",
    "latitude": 40.999126,
    "longitude": 28.890451,
    "address": "Zeytinburnu, İstanbul (Yeşil Alanlar)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Modüler tuvalet (Yeşil Alanlar) • Bebek bakım odası: Var • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-316",
    "name": "Çırpıcı Şehir Parkı",
    "latitude": 41.000392,
    "longitude": 28.893098,
    "address": "Zeytinburnu, İstanbul (Yeşil Alanlar)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Modüler tuvalet (Yeşil Alanlar) • Bebek bakım odası: Var • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-317",
    "name": "Topkapı Deprem Parkı",
    "latitude": 41.020326,
    "longitude": 28.920565,
    "address": "Zeytinburnu, İstanbul (Yeşil Alanlar)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Modüler tuvalet (Yeşil Alanlar) • Bebek bakım odası: Var • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-318",
    "name": "Marmaray Kazlıçeşme",
    "latitude": 40.991976,
    "longitude": 28.918286,
    "address": "Zeytinburnu, İstanbul (Ulaşım)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Sabit tuvalet (Ulaşım) • Bebek bakım odası: Var • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL) • İstasyon çalışma saatleri geçerlidir (09:00–21:00)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-319",
    "name": "Kazlıçeşme Otopark",
    "latitude": 40.991976,
    "longitude": 28.918286,
    "address": "Zeytinburnu, İstanbul (Ulaşım)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Modüler tuvalet (Ulaşım) • Bebek bakım odası: Var • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL) • İstasyon çalışma saatleri geçerlidir (09:00–21:00)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-320",
    "name": "Balkan Şehirleri Parkı",
    "latitude": 40.979385,
    "longitude": 28.899033,
    "address": "Zeytinburnu, İstanbul (Yeşil Alanlar)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Modüler tuvalet (Yeşil Alanlar) • Bebek bakım odası: Var • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-321",
    "name": "Kazlıçeşme Sahil Parkı",
    "latitude": 40.986861,
    "longitude": 28.910823,
    "address": "Zeytinburnu, İstanbul (Yeşil Alanlar)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Sabit tuvalet (Yeşil Alanlar) • Bebek bakım odası: Var • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-322",
    "name": "Bayrampaşa Şehit Kamil Balkan Cami",
    "latitude": 41.060479,
    "longitude": 28.900801,
    "address": "Bayrampaşa, İstanbul (İbadethane)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Sabit tuvalet (İbadethane) • Bebek bakım odası: Var • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-323",
    "name": "Aydınlı Bölge Parkı",
    "latitude": 40.864221,
    "longitude": 29.346285,
    "address": "Tuzla, İstanbul (Yeşil Alanlar)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Sabit tuvalet (Yeşil Alanlar) • Bebek bakım odası: Var • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-324",
    "name": "Kocatepe Parkı",
    "latitude": 41.049039,
    "longitude": 28.89663,
    "address": "Bayrampaşa, İstanbul (Yeşil Alanlar)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Sabit tuvalet (Yeşil Alanlar) • Bebek bakım odası: Var • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-325",
    "name": "Büyükçekmece Doğal Yaşam Parkı",
    "latitude": 41.029678,
    "longitude": 28.555114,
    "address": "Büyükçekmece, İstanbul (Yeşil Alanlar)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Sabit tuvalet (Yeşil Alanlar) • Bebek bakım odası: Var • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-326",
    "name": "Büyükçekmece Doğal Yaşam Parkı",
    "latitude": 41.036603,
    "longitude": 28.555525,
    "address": "Büyükçekmece, İstanbul (Yeşil Alanlar)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Sabit tuvalet (Yeşil Alanlar) • Bebek bakım odası: Yok • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-327",
    "name": "Ayazma Yaşam Vadisi",
    "latitude": 41.009831,
    "longitude": 29.26539,
    "address": "Sancaktepe, İstanbul (Yeşil Alanlar)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Sabit tuvalet (Yeşil Alanlar) • Bebek bakım odası: Var • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-328",
    "name": "Abdurrahmangazi Parkı",
    "latitude": 40.99816,
    "longitude": 29.224851,
    "address": "Sancaktepe, İstanbul (Yeşil Alanlar)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Sabit tuvalet (Yeşil Alanlar) • Bebek bakım odası: Var • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-329",
    "name": "Kabataş Transfer Merkezi",
    "latitude": 41.03345,
    "longitude": 28.99304,
    "address": "Beyoğlu, İstanbul (Ulaşım)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Sabit tuvalet (Ulaşım) • Bebek bakım odası: Var • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL) • İstasyon çalışma saatleri geçerlidir (09:00–21:00)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-335",
    "name": "Küçükçekmece Gölağzı Parkı",
    "latitude": 40.979775,
    "longitude": 28.770979,
    "address": "Küçükçekmece, İstanbul (Plaj)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Konteyner tuvalet (Plaj) • Bebek bakım odası: Yok • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-336",
    "name": "Emirgan Korusu",
    "latitude": 41.109494,
    "longitude": 29.052162,
    "address": "Sarıyer, İstanbul (Yeşil Alanlar)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Sabit tuvalet (Yeşil Alanlar) • Bebek bakım odası: Yok • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-337",
    "name": "Selimiye Parkı",
    "latitude": 41.010413,
    "longitude": 29.019745,
    "address": "Üsküdar, İstanbul (Yeşil Alanlar)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Sabit tuvalet (Yeşil Alanlar) • Bebek bakım odası: Var • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-339",
    "name": "Fatih Çeşmesi Mesire Alanı",
    "latitude": 41.16931,
    "longitude": 28.9466,
    "address": "Sarıyer, İstanbul (Yeşil Alanlar)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Sabit tuvalet (Yeşil Alanlar) • Bebek bakım odası: Var • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-340",
    "name": "Kadıköy Özgürlük Parkı",
    "latitude": 40.978657,
    "longitude": 29.056798,
    "address": "Kadıköy, İstanbul (Yeşil Alanlar)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Modüler tuvalet (Yeşil Alanlar) • Bebek bakım odası: Var • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-341",
    "name": "Sarıyer Nadir Nadi Parkı",
    "latitude": 41.149698,
    "longitude": 29.044304,
    "address": "Sarıyer, İstanbul (Yeşil Alanlar)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Modüler tuvalet (Yeşil Alanlar) • Bebek bakım odası: Var • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-343",
    "name": "Kavaklıdere Yaşam Vadisi 5. Etap",
    "latitude": 40.964587,
    "longitude": 28.634538,
    "address": "Beylikdüzü, İstanbul (Yeşil Alanlar)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Sabit tuvalet (Yeşil Alanlar) • Bebek bakım odası: Var • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-346",
    "name": "15 Temmuz Demokrasi Otogarı Orta Ve Yan Refüjler",
    "latitude": 41.041737,
    "longitude": 28.894309,
    "address": "Bayrampaşa, İstanbul (Ulaşım)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Konteyner tuvalet (Ulaşım) • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL) • İstasyon çalışma saatleri geçerlidir (09:00–21:00)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-347",
    "name": "M5 Meclis",
    "latitude": 41.03429,
    "longitude": 29.11564,
    "address": "Ümraniye, İstanbul (Ulaşım)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Sabit tuvalet (Ulaşım) • Bebek bakım odası: Var • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL) • İstasyon çalışma saatleri geçerlidir (09:00–21:00)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-348",
    "name": "M5 Sarıgazi",
    "latitude": 41.010208,
    "longitude": 29.212876,
    "address": "Sancaktepe, İstanbul (Ulaşım)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Sabit tuvalet (Ulaşım) • Bebek bakım odası: Var • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL) • İstasyon çalışma saatleri geçerlidir (09:00–21:00)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-349",
    "name": "M5 Sancaktepe",
    "latitude": 40.992613,
    "longitude": 29.228653,
    "address": "Sancaktepe, İstanbul (Ulaşım)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Sabit tuvalet (Ulaşım) • Bebek bakım odası: Var • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL) • İstasyon çalışma saatleri geçerlidir (09:00–21:00)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-350",
    "name": "M5 Samandıra",
    "latitude": 40.983982,
    "longitude": 29.231671,
    "address": "Sancaktepe, İstanbul (Ulaşım)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Sabit tuvalet (Ulaşım) • Bebek bakım odası: Var • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL) • İstasyon çalışma saatleri geçerlidir (09:00–21:00)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-353",
    "name": "Çırpıcı Şehir Parkı",
    "latitude": 41.000961,
    "longitude": 28.890155,
    "address": "Bakırköy, İstanbul (Yeşil Alanlar)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Sabit tuvalet (Yeşil Alanlar) • Bebek bakım odası: Var • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-354",
    "name": "Orhangazi Şehir Parkı/doğu 2",
    "latitude": 40.928747,
    "longitude": 29.118747,
    "address": "Maltepe, İstanbul (Yeşil Alanlar)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Sabit tuvalet (Yeşil Alanlar) • Bebek bakım odası: Var • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-355",
    "name": "Çeçenistan Parkı Ve Meydanı",
    "latitude": 40.887848,
    "longitude": 29.187242,
    "address": "Kartal, İstanbul (Yeşil Alanlar)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Sabit tuvalet (Yeşil Alanlar) • Bebek bakım odası: Var • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-356",
    "name": "Aytekin Kotil Parkı",
    "latitude": 40.975772,
    "longitude": 28.880523,
    "address": "Bakırköy, İstanbul (Yeşil Alanlar)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Sabit tuvalet (Yeşil Alanlar) • Bebek bakım odası: Var • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-357",
    "name": "Dalyan Parkı",
    "latitude": 40.963416,
    "longitude": 29.06416,
    "address": "Kadıköy, İstanbul (Yeşil Alanlar)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Sabit tuvalet (Yeşil Alanlar) • Bebek bakım odası: Var • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-358",
    "name": "Şehit İbrahim Doğan Parkı",
    "latitude": 40.828519,
    "longitude": 29.364899,
    "address": "Tuzla, İstanbul (Yeşil Alanlar)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Sabit tuvalet (Yeşil Alanlar) • Bebek bakım odası: Var • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-359",
    "name": "Şehit Kadir Yıldırım Parkı (caddebostan Kara Ve Sahil Parkı)",
    "latitude": 40.958158,
    "longitude": 29.072777,
    "address": "Kadıköy, İstanbul (Yeşil Alanlar)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Sabit tuvalet (Yeşil Alanlar) • Bebek bakım odası: Var • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-360",
    "name": "İBB Sosyal Tesisler - Kartal İDO Arası Kara Ve Sahil Parkı",
    "latitude": 40.893918,
    "longitude": 29.168872,
    "address": "Kartal, İstanbul (Yeşil Alanlar)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Sabit tuvalet (Yeşil Alanlar) • Bebek bakım odası: Var • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-361",
    "name": "Kartal İDO - Kartal Kumcular Arası Kara Ve Sahil Parkı",
    "latitude": 40.883944,
    "longitude": 29.198513,
    "address": "Kartal, İstanbul (Yeşil Alanlar)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Sabit tuvalet (Yeşil Alanlar) • Bebek bakım odası: Var • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-362",
    "name": "Tuzla Park",
    "latitude": 40.812848,
    "longitude": 29.28313,
    "address": "Tuzla, İstanbul (Yeşil Alanlar)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Modüler tuvalet (Yeşil Alanlar) • Bebek bakım odası: Yok • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-363",
    "name": "Silivri Tuvalet",
    "latitude": 41.077951,
    "longitude": 28.237412,
    "address": "Silivri, İstanbul (Meydan)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Modüler tuvalet (Meydan) • Bebek bakım odası: Var • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-364",
    "name": "Bayrampaşa Hal No:132/1",
    "latitude": 41.047501,
    "longitude": 28.887096,
    "address": "Bayrampaşa, İstanbul (Ulaşım)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Sabit tuvalet (Ulaşım) • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL) • İstasyon çalışma saatleri geçerlidir (09:00–21:00)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-365",
    "name": "Bayrampaşa Hal No:221/1",
    "latitude": 41.047518,
    "longitude": 28.886691,
    "address": "Bayrampaşa, İstanbul (Ulaşım)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Sabit tuvalet (Ulaşım) • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL) • İstasyon çalışma saatleri geçerlidir (09:00–21:00)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-366",
    "name": "Bayrampaşa Hal No:154",
    "latitude": 41.047568,
    "longitude": 28.886587,
    "address": "Bayrampaşa, İstanbul (Ulaşım)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Sabit tuvalet (Ulaşım) • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL) • İstasyon çalışma saatleri geçerlidir (09:00–21:00)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-367",
    "name": "Bayrampaşa Hal No:198/1",
    "latitude": 41.046389,
    "longitude": 28.887179,
    "address": "Bayrampaşa, İstanbul (Ulaşım)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Sabit tuvalet (Ulaşım) • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL) • İstasyon çalışma saatleri geçerlidir (09:00–21:00)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-368",
    "name": "Bayrampaşa Hal No:176/1",
    "latitude": 41.047568,
    "longitude": 28.886476,
    "address": "Bayrampaşa, İstanbul (Ulaşım)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Sabit tuvalet (Ulaşım) • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL) • İstasyon çalışma saatleri geçerlidir (09:00–21:00)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-369",
    "name": "Bayrampaşa Hal No:110/1",
    "latitude": 41.047621,
    "longitude": 28.887389,
    "address": "Bayrampaşa, İstanbul (Ulaşım)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Sabit tuvalet (Ulaşım) • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL) • İstasyon çalışma saatleri geçerlidir (09:00–21:00)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-370",
    "name": "Bayrampaşa Hal No:242/1",
    "latitude": 41.046367,
    "longitude": 28.886626,
    "address": "Bayrampaşa, İstanbul (Ulaşım)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Sabit tuvalet (Ulaşım) • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL) • İstasyon çalışma saatleri geçerlidir (09:00–21:00)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-371",
    "name": "Bayrampaşa Hal No:45",
    "latitude": 41.049969,
    "longitude": 28.886751,
    "address": "Bayrampaşa, İstanbul (Ulaşım)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Sabit tuvalet (Ulaşım) • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL) • İstasyon çalışma saatleri geçerlidir (09:00–21:00)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-372",
    "name": "Bayrampaşa Hal No:66 Üst Kat Koridor",
    "latitude": 41.049033,
    "longitude": 28.886477,
    "address": "Bayrampaşa, İstanbul (Ulaşım)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Sabit tuvalet (Ulaşım) • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL) • İstasyon çalışma saatleri geçerlidir (09:00–21:00)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-373",
    "name": "Bayrampaşa Hal 2 Nolu Kapı WC",
    "latitude": 41.053431,
    "longitude": 28.888074,
    "address": "Bayrampaşa, İstanbul (Ulaşım)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Sabit tuvalet (Ulaşım) • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL) • İstasyon çalışma saatleri geçerlidir (09:00–21:00)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-374",
    "name": "Bayrampaşa Hal No:338",
    "latitude": 41.045866,
    "longitude": 28.890227,
    "address": "Bayrampaşa, İstanbul (Ulaşım)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Sabit tuvalet (Ulaşım) • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL) • İstasyon çalışma saatleri geçerlidir (09:00–21:00)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-375",
    "name": "Bayrampaşa Hal No:404",
    "latitude": 41.050161,
    "longitude": 28.888898,
    "address": "Bayrampaşa, İstanbul (Ulaşım)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Sabit tuvalet (Ulaşım) • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL) • İstasyon çalışma saatleri geçerlidir (09:00–21:00)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-376",
    "name": "Bayrampaşa Hal No:23",
    "latitude": 41.049965,
    "longitude": 28.886962,
    "address": "Bayrampaşa, İstanbul (Ulaşım)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Sabit tuvalet (Ulaşım) • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL) • İstasyon çalışma saatleri geçerlidir (09:00–21:00)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-377",
    "name": "Bayrampaşa Hal Lastik WC",
    "latitude": 41.047805,
    "longitude": 28.887943,
    "address": "Bayrampaşa, İstanbul (Ulaşım)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Sabit tuvalet (Ulaşım) • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL) • İstasyon çalışma saatleri geçerlidir (09:00–21:00)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-378",
    "name": "Bayrampaşa Hal E Blok WC",
    "latitude": 41.047426,
    "longitude": 28.888984,
    "address": "Bayrampaşa, İstanbul (Ulaşım)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Sabit tuvalet (Ulaşım) • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL) • İstasyon çalışma saatleri geçerlidir (09:00–21:00)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-379",
    "name": "Bayrampaşa Hal Kasa Yeri",
    "latitude": 41.053251,
    "longitude": 28.886863,
    "address": "Bayrampaşa, İstanbul (Ulaşım)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Sabit tuvalet (Ulaşım) • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL) • İstasyon çalışma saatleri geçerlidir (09:00–21:00)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-380",
    "name": "Bayrampaşa Hal No:22 Üst Kat Koridor",
    "latitude": 41.048973,
    "longitude": 28.887138,
    "address": "Bayrampaşa, İstanbul (Ulaşım)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Sabit tuvalet (Ulaşım) • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL) • İstasyon çalışma saatleri geçerlidir (09:00–21:00)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-381",
    "name": "Bayrampaşa Hal Camii",
    "latitude": 41.05053,
    "longitude": 28.886507,
    "address": "Bayrampaşa, İstanbul (Ulaşım)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Sabit tuvalet (Ulaşım) • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL) • İstasyon çalışma saatleri geçerlidir (09:00–21:00)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-382",
    "name": "Ataşehir Hal İspark",
    "latitude": 40.976663,
    "longitude": 29.103753,
    "address": "Ataşehir, İstanbul (Ulaşım)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Sabit tuvalet (Ulaşım) • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL) • İstasyon çalışma saatleri geçerlidir (09:00–21:00)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-383",
    "name": "Ataşehir Hal",
    "latitude": 40.977414,
    "longitude": 29.103414,
    "address": "Ataşehir, İstanbul (Ulaşım)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Sabit tuvalet (Ulaşım) • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL) • İstasyon çalışma saatleri geçerlidir (09:00–21:00)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-384",
    "name": "Haramidere Yaşam Vadisi 1. Etap",
    "latitude": 41.028534,
    "longitude": 28.665799,
    "address": "Esenyurt, İstanbul (Meydan)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Modüler tuvalet (Meydan) • Bebek bakım odası: Var • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-385",
    "name": "Büyükdere Atatürk Fidanlığı",
    "latitude": 41.155206,
    "longitude": 29.027425,
    "address": "Sarıyer, İstanbul (Yeşil Alanlar)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Sabit tuvalet (Yeşil Alanlar) • Bebek bakım odası: Var • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-386",
    "name": "Bakırköy Cumhuriyet Meydanı Ve Çevresi",
    "latitude": 40.981412,
    "longitude": 28.874508,
    "address": "Bakırköy, İstanbul (Meydan)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Sabit tuvalet (Meydan) • Bebek bakım odası: Var • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-387",
    "name": "Ataşehir 80. Yıl Parkı",
    "latitude": 40.981443,
    "longitude": 29.147602,
    "address": "Ataşehir, İstanbul (Yeşil Alanlar)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Modüler tuvalet (Yeşil Alanlar) • Bebek bakım odası: Var • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-388",
    "name": "Kordon Boyu Sahil Parkı",
    "latitude": 41.017313,
    "longitude": 28.586827,
    "address": "Büyükçekmece, İstanbul (Plaj)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Konteyner tuvalet (Plaj) • Bebek bakım odası: Yok • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-389",
    "name": "M3 Onurkent",
    "latitude": 41.113535,
    "longitude": 28.791165,
    "address": "Başakşehir, İstanbul (Ulaşım)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Sabit tuvalet (Ulaşım) • Bebek bakım odası: Var • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL) • İstasyon çalışma saatleri geçerlidir (09:00–21:00)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-390",
    "name": "M3 Şehir Hastanesi",
    "latitude": 41.102847,
    "longitude": 28.777111,
    "address": "Başakşehir, İstanbul (Ulaşım)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Sabit tuvalet (Ulaşım) • Bebek bakım odası: Var • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL) • İstasyon çalışma saatleri geçerlidir (09:00–21:00)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-391",
    "name": "Kayaşehir Bulvarı Orta Ve Yan Refüjler",
    "latitude": 41.107705,
    "longitude": 28.767912,
    "address": "Başakşehir, İstanbul (Ulaşım)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Sabit tuvalet (Ulaşım) • Bebek bakım odası: Var • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL) • İstasyon çalışma saatleri geçerlidir (09:00–21:00)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-392",
    "name": "Kayaşehir Bulvarı Orta Ve Yan Refüjler",
    "latitude": 41.118272,
    "longitude": 28.766258,
    "address": "Başakşehir, İstanbul (Ulaşım)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Sabit tuvalet (Ulaşım) • Bebek bakım odası: Var • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL) • İstasyon çalışma saatleri geçerlidir (09:00–21:00)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-393",
    "name": "Beykoz Onçeşmeler Meydanı",
    "latitude": 41.134016,
    "longitude": 29.091783,
    "address": "Beykoz, İstanbul (Meydan)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Sabit tuvalet (Meydan) • Bebek bakım odası: Yok • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-394",
    "name": "M8 İmes",
    "latitude": 41.00026,
    "longitude": 29.156167,
    "address": "Ümraniye, İstanbul (Ulaşım)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Sabit tuvalet (Ulaşım) • Bebek bakım odası: Var • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL) • İstasyon çalışma saatleri geçerlidir (09:00–21:00)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-395",
    "name": "Küçükçekmece Gölü Sahil Parkı",
    "latitude": 40.993698,
    "longitude": 28.765745,
    "address": "Küçükçekmece, İstanbul (Yeşil Alanlar)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Sabit tuvalet (Yeşil Alanlar) • Bebek bakım odası: Var • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-396",
    "name": "Küçükçekmece Gölü Sahil Parkı",
    "latitude": 41.003543,
    "longitude": 28.77053,
    "address": "Küçükçekmece, İstanbul (Yeşil Alanlar)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Modüler tuvalet (Yeşil Alanlar) • Bebek bakım odası: Var • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-397",
    "name": "M8 Parseller",
    "latitude": 41.031429,
    "longitude": 29.152819,
    "address": "Ümraniye, İstanbul (Ulaşım)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Sabit tuvalet (Ulaşım) • Bebek bakım odası: Var • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL) • İstasyon çalışma saatleri geçerlidir (09:00–21:00)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-398",
    "name": "Heybeliada",
    "latitude": 40.879253,
    "longitude": 29.099739,
    "address": "Adalar, İstanbul (Yeşil Alanlar)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Modüler tuvalet (Yeşil Alanlar) • Bebek bakım odası: Var • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-399",
    "name": "M8 İçerenköy",
    "latitude": 40.979091,
    "longitude": 29.126215,
    "address": "Ataşehir, İstanbul (Ulaşım)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Sabit tuvalet (Ulaşım) • Bebek bakım odası: Var • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL) • İstasyon çalışma saatleri geçerlidir (09:00–21:00)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-400",
    "name": "Beykoz Kanlıca Parkı",
    "latitude": 41.099524,
    "longitude": 29.06575,
    "address": "Beykoz, İstanbul (Meydan)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Sabit tuvalet (Meydan) • Bebek bakım odası: Yok • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-401",
    "name": "Sultaniye Parkı",
    "latitude": 41.124021,
    "longitude": 29.09943,
    "address": "Beykoz, İstanbul (Yeşil Alanlar)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Modüler tuvalet (Yeşil Alanlar) • Bebek bakım odası: Var • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-402",
    "name": "M4 Bostancı",
    "latitude": 40.964682,
    "longitude": 29.104801,
    "address": "Kadıköy, İstanbul (Ulaşım)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Sabit tuvalet (Ulaşım) • Bebek bakım odası: Var • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL) • İstasyon çalışma saatleri geçerlidir (09:00–21:00)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-404",
    "name": "Göztepe 60. Yıl Parkı",
    "latitude": 40.970856,
    "longitude": 29.059946,
    "address": "Kadıköy, İstanbul (Yeşil Alanlar)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Modüler tuvalet (Yeşil Alanlar) • Bebek bakım odası: Var • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-405",
    "name": "Kadıköy Meydanı",
    "latitude": 40.995077,
    "longitude": 29.02356,
    "address": "Kadıköy, İstanbul (Meydan)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Modüler tuvalet (Meydan) • Bebek bakım odası: Var • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-406",
    "name": "Moda İnciburnu Parkı",
    "latitude": 40.986266,
    "longitude": 29.020855,
    "address": "Kadıköy, İstanbul (Yeşil Alanlar)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Modüler tuvalet (Yeşil Alanlar) • Bebek bakım odası: Var • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-407",
    "name": "Salı Pazarı Meydanı",
    "latitude": 40.998009,
    "longitude": 29.050475,
    "address": "Kadıköy, İstanbul (Alışveriş)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Sabit tuvalet (Alışveriş) • Bebek bakım odası: Yok • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-408",
    "name": "Yoğurtçu Parkı",
    "latitude": 40.986728,
    "longitude": 29.034042,
    "address": "Kadıköy, İstanbul (Yeşil Alanlar)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Modüler tuvalet (Yeşil Alanlar) • Bebek bakım odası: Var • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-409",
    "name": "İBB Sosyal Tesisler - Kartal İDO Arası Kara Ve Sahil Parkı",
    "latitude": 40.896277,
    "longitude": 29.164634,
    "address": "Kartal, İstanbul (Yeşil Alanlar)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Modüler tuvalet (Yeşil Alanlar) • Bebek bakım odası: Var • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-411",
    "name": "Bostancı - Küçükyalı Arası Kara Ve Sahil Parkı",
    "latitude": 40.949212,
    "longitude": 29.098973,
    "address": "Maltepe, İstanbul (Yeşil Alanlar)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Modüler tuvalet (Yeşil Alanlar) • Bebek bakım odası: Var • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-412",
    "name": "İdealtepe 50. Yıl Korusu",
    "latitude": 40.941302,
    "longitude": 29.122635,
    "address": "Maltepe, İstanbul (Yeşil Alanlar)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Modüler tuvalet (Yeşil Alanlar) • Bebek bakım odası: Var • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-413",
    "name": "İdealtepe - Dragos Arası Kara Ve Sahil Parkı",
    "latitude": 40.913705,
    "longitude": 29.132412,
    "address": "Maltepe, İstanbul (Yeşil Alanlar)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Modüler tuvalet (Yeşil Alanlar) • Bebek bakım odası: Var • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-414",
    "name": "Orhangazi Şehir Parkı/batı 1",
    "latitude": 40.933205,
    "longitude": 29.115851,
    "address": "Maltepe, İstanbul (Yeşil Alanlar)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Modüler tuvalet (Yeşil Alanlar) • Bebek bakım odası: Var • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-415",
    "name": "Orhangazi Şehir Parkı/doğu 1",
    "latitude": 40.922441,
    "longitude": 29.124425,
    "address": "Maltepe, İstanbul (Yeşil Alanlar)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Sabit tuvalet (Yeşil Alanlar) • Bebek bakım odası: Yok • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-416",
    "name": "Orhangazi Şehir Parkı/doğu 2",
    "latitude": 40.92628,
    "longitude": 29.119143,
    "address": "Maltepe, İstanbul (Yeşil Alanlar)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Sabit tuvalet (Yeşil Alanlar) • Bebek bakım odası: Yok • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-417",
    "name": "M4 Esenkent",
    "latitude": 40.920411,
    "longitude": 29.165849,
    "address": "Maltepe, İstanbul (Ulaşım)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Sabit tuvalet (Ulaşım) • Bebek bakım odası: Var • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL) • İstasyon çalışma saatleri geçerlidir (09:00–21:00)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-418",
    "name": "Cumhuriyet Parkı",
    "latitude": 40.916763,
    "longitude": 29.163633,
    "address": "Maltepe, İstanbul (Yeşil Alanlar)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Modüler tuvalet (Yeşil Alanlar) • Bebek bakım odası: Var • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-419",
    "name": "Gözdağı Korusu",
    "latitude": 40.892677,
    "longitude": 29.253099,
    "address": "Pendik, İstanbul (Yeşil Alanlar)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Modüler tuvalet (Yeşil Alanlar) • Bebek bakım odası: Var • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-420",
    "name": "Toprak Dede Hayrettin Karaca Parkı",
    "latitude": 40.872954,
    "longitude": 29.226702,
    "address": "Pendik, İstanbul (Yeşil Alanlar)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Modüler tuvalet (Yeşil Alanlar) • Bebek bakım odası: Yok • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-421",
    "name": "Yaşam Korusu",
    "latitude": 40.934527,
    "longitude": 29.288489,
    "address": "Pendik, İstanbul (Yeşil Alanlar)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Modüler tuvalet (Yeşil Alanlar) • Bebek bakım odası: Var • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-422",
    "name": "Pendik Beltur",
    "latitude": 40.875352,
    "longitude": 29.236761,
    "address": "Pendik, İstanbul (Yeşil Alanlar)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Modüler tuvalet (Yeşil Alanlar) • Bebek bakım odası: Var • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-423",
    "name": "M4 Yayalar - Şeyhli",
    "latitude": 40.904205,
    "longitude": 29.276323,
    "address": "Pendik, İstanbul (Ulaşım)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Sabit tuvalet (Ulaşım) • Bebek bakım odası: Yok • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL) • İstasyon çalışma saatleri geçerlidir (09:00–21:00)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-424",
    "name": "Safa Tepesi Parkı",
    "latitude": 41.013412,
    "longitude": 29.254661,
    "address": "Sancaktepe, İstanbul (Yeşil Alanlar)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Modüler tuvalet (Yeşil Alanlar) • Bebek bakım odası: Var • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-425",
    "name": "Şile Liman Parkı",
    "latitude": 41.18152,
    "longitude": 29.606816,
    "address": "Şile, İstanbul (Yeşil Alanlar)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Modüler tuvalet (Yeşil Alanlar) • Bebek bakım odası: Yok • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-426",
    "name": "Şehit Ömer Öner Parkı",
    "latitude": 40.813654,
    "longitude": 29.307814,
    "address": "Tuzla, İstanbul (Yeşil Alanlar)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Modüler tuvalet (Yeşil Alanlar) • Bebek bakım odası: Var • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-427",
    "name": "M5 Ümraniye Çarşı",
    "latitude": 41.025941,
    "longitude": 29.097335,
    "address": "Ümraniye, İstanbul (Ulaşım)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Sabit tuvalet (Ulaşım) • Bebek bakım odası: Var • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL) • İstasyon çalışma saatleri geçerlidir (09:00–21:00)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-428",
    "name": "M5 İmam Hatip Durağı",
    "latitude": 41.015944,
    "longitude": 29.151916,
    "address": "Ümraniye, İstanbul (Ulaşım)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Sabit tuvalet (Ulaşım) • Bebek bakım odası: Var • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL) • İstasyon çalışma saatleri geçerlidir (09:00–21:00)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-429",
    "name": "Ümraniye Mesire Alanı 1",
    "latitude": 41.040154,
    "longitude": 29.116054,
    "address": "Ümraniye, İstanbul (Yeşil Alanlar)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Modüler tuvalet (Yeşil Alanlar) • Bebek bakım odası: Var • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-430",
    "name": "Doğancılar Parkı",
    "latitude": 41.019069,
    "longitude": 29.012829,
    "address": "Üsküdar, İstanbul (Yeşil Alanlar)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Sabit tuvalet (Yeşil Alanlar) • Bebek bakım odası: Yok • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-431",
    "name": "Harem - Üsküdar Arası Sahil Parkları",
    "latitude": 41.02619,
    "longitude": 29.014856,
    "address": "Üsküdar, İstanbul (Ulaşım)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Sabit tuvalet (Ulaşım) • Bebek bakım odası: Yok • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL) • İstasyon çalışma saatleri geçerlidir (09:00–21:00)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-432",
    "name": "Küçük Çamlıca Korusu",
    "latitude": 41.019316,
    "longitude": 29.063554,
    "address": "Üsküdar, İstanbul (Yeşil Alanlar)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Modüler tuvalet (Yeşil Alanlar) • Bebek bakım odası: Var • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-433",
    "name": "M5 Bağlarbaşı",
    "latitude": 41.021441,
    "longitude": 29.037478,
    "address": "Üsküdar, İstanbul (Ulaşım)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Sabit tuvalet (Ulaşım) • Bebek bakım odası: Var • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL) • İstasyon çalışma saatleri geçerlidir (09:00–21:00)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-434",
    "name": "Paşalimanı",
    "latitude": 41.034086,
    "longitude": 29.025693,
    "address": "Üsküdar, İstanbul (Yeşil Alanlar)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Sabit tuvalet (Yeşil Alanlar) • Bebek bakım odası: Var • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-435",
    "name": "Avcılar Sahil Parkı - 1",
    "latitude": 40.970628,
    "longitude": 28.720523,
    "address": "Avcılar, İstanbul (Yeşil Alanlar)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Sabit tuvalet (Yeşil Alanlar) • Bebek bakım odası: Yok • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  },
  {
    "id": "ibb-436",
    "name": "Avcılar Sahil Parkı - 2",
    "latitude": 40.976079,
    "longitude": 28.745632,
    "address": "Avcılar, İstanbul (Yeşil Alanlar)",
    "isFree": false,
    "price": 10,
    "paymentMethods": [
      "istanbulkart",
      "bankcard"
    ],
    "openingHours": {
      "is24Hours": false,
      "openTime": "09:00",
      "closeTime": "21:00"
    },
    "types": {
      "squat": true,
      "sit": true,
      "urinal": true,
      "accessible": true
    },
    "description": "İBB Modüler tuvalet (Yeşil Alanlar) • Bebek bakım odası: Var • Turnike giriş: İstanbulkart / Kredi Kartı (10 TL)",
    "directionClicks": 0,
    "createdBy": "ibb-official",
    "createdAt": "2026-10-01T08:00:00.000Z",
    "updatedAt": "2026-10-01T08:00:00.000Z"
  }
];
