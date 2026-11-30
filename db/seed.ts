import { Confirmation, Review, Toilet, User } from '../types';

export const DEFAULT_CURRENT_USER_ID = 'user-current';

export const SEED_USERS: User[] = [
  { id: DEFAULT_CURRENT_USER_ID, displayName: 'Istanbul Explorer' },
  { id: 'user-ayse', displayName: 'Ayşe Yılmaz' },
  { id: 'user-mehmet', displayName: 'Mehmet Kaya' },
  { id: 'user-elena', displayName: 'Elena Petrova' },
  { id: 'user-can', displayName: 'Can Demir' },
];

export const SEED_TOILETS: Toilet[] = [
  {
    id: 'toilet-1',
    name: 'Taksim Meydanı İBB Tuvaleti',
    latitude: 41.0369,
    longitude: 28.9851,
    address: 'Gümüşsuyu, Taksim Meydanı, Beyoğlu',
    isFree: false,
    price: 5,
    paymentMethods: ['istanbulkart', 'bankcard'],
    openingHours: { is24Hours: true },
    types: { squat: true, sit: true, urinal: true, accessible: true },
    description: 'Underground municipal toilet near the Taksim Metro entrance with elevator access.',
    directionClicks: 38,
    createdBy: 'user-ayse',
    createdAt: '2026-10-01T09:00:00.000Z',
    updatedAt: '2026-10-01T09:00:00.000Z',
  },
  {
    id: 'toilet-2',
    name: 'Sultanahmet Meydanı Genel WC',
    latitude: 41.0059,
    longitude: 28.9768,
    address: 'Sultan Ahmet, Atmeydanı Cd., Fatih',
    isFree: false,
    price: 10,
    paymentMethods: ['istanbulkart', 'bankcard', 'cash'],
    openingHours: { is24Hours: false, openTime: '07:00', closeTime: '23:00' },
    types: { squat: true, sit: true, urinal: true, accessible: true },
    description: 'Located between Hagia Sophia and the Blue Mosque. Staffed and regularly cleaned.',
    directionClicks: 42,
    createdBy: 'user-mehmet',
    createdAt: '2026-10-02T10:30:00.000Z',
    updatedAt: '2026-10-02T10:30:00.000Z',
  },
  {
    id: 'toilet-3',
    name: 'Kadıköy İskele Meydanı İBB WC',
    latitude: 40.9912,
    longitude: 29.0228,
    address: 'Caferağa, Rıhtım Cd., Kadıköy',
    isFree: false,
    price: 5,
    paymentMethods: ['istanbulkart', 'bankcard'],
    openingHours: { is24Hours: true },
    types: { squat: true, sit: true, urinal: true, accessible: true },
    description: 'Right across from the Eminönü/Karaköy ferry pier in Kadıköy.',
    directionClicks: 31,
    createdBy: 'user-can',
    createdAt: '2026-10-03T11:15:00.000Z',
    updatedAt: '2026-10-03T11:15:00.000Z',
  },
  {
    id: 'toilet-4',
    name: 'Beşiktaş Barbaros Meydanı WC',
    latitude: 41.0422,
    longitude: 29.0067,
    address: 'Sinanpaşa, Beşiktaş İskele Meydanı, Beşiktaş',
    isFree: false,
    price: 5,
    paymentMethods: ['istanbulkart', 'bankcard'],
    openingHours: { is24Hours: false, openTime: '06:00', closeTime: '23:59' },
    types: { squat: false, sit: true, urinal: true, accessible: true },
    description: 'Modern İBB smart toilet beside the Naval Museum and ferry terminal.',
    directionClicks: 24,
    createdBy: 'user-ayse',
    createdAt: '2026-10-04T14:00:00.000Z',
    updatedAt: '2026-10-04T14:00:00.000Z',
  },
  {
    id: 'toilet-5',
    name: 'Üsküdar Mihrimah Sultan Camii Yanı WC',
    latitude: 41.0266,
    longitude: 29.0156,
    address: 'Mimar Sinan, Üsküdar İskele Meydanı, Üsküdar',
    isFree: true,
    paymentMethods: [],
    openingHours: { is24Hours: false, openTime: '06:00', closeTime: '22:30' },
    types: { squat: true, sit: true, urinal: true, accessible: false },
    description: 'Free public restroom in the courtyard next to the mosque and Marmaray exit.',
    directionClicks: 16,
    createdBy: 'user-mehmet',
    createdAt: '2026-10-05T08:45:00.000Z',
    updatedAt: '2026-10-05T08:45:00.000Z',
  },
  {
    id: 'toilet-6',
    name: 'Eminönü Yeni Cami Meydanı Tuvaleti',
    latitude: 41.0169,
    longitude: 28.9715,
    address: 'Rüstem Paşa, Yeni Cami Meydanı, Fatih',
    isFree: false,
    price: 10,
    paymentMethods: ['istanbulkart', 'cash'],
    openingHours: { is24Hours: false, openTime: '07:00', closeTime: '22:00' },
    types: { squat: true, sit: true, urinal: true, accessible: false },
    description: 'Next to the Spice Bazaar entrance. Busy during daytime hours.',
    directionClicks: 27,
    createdBy: 'user-elena',
    createdAt: '2026-10-06T12:20:00.000Z',
    updatedAt: '2026-10-06T12:20:00.000Z',
  },
  {
    id: 'toilet-7',
    name: 'Karaköy İskele Parkı WC',
    latitude: 41.0221,
    longitude: 28.9765,
    address: 'Kemankeş Karamustafa Paşa, Karaköy, Beyoğlu',
    isFree: false,
    price: 5,
    paymentMethods: ['istanbulkart', 'bankcard'],
    openingHours: { is24Hours: false, openTime: '07:00', closeTime: '23:00' },
    types: { squat: false, sit: true, urinal: true, accessible: true },
    description: 'Compact accessible restroom near Galata Bridge and Galataport walkway.',
    directionClicks: 19,
    createdBy: 'user-can',
    createdAt: '2026-10-07T15:10:00.000Z',
    updatedAt: '2026-10-07T15:10:00.000Z',
  },
  {
    id: 'toilet-8',
    name: 'Ortaköy Meydanı Sahil Tuvaleti',
    latitude: 41.0476,
    longitude: 29.0268,
    address: 'Mecidiye, Ortaköy İskele Sk., Beşiktaş',
    isFree: false,
    price: 15,
    paymentMethods: ['cash', 'bankcard'],
    openingHours: { is24Hours: false, openTime: '08:00', closeTime: '23:30' },
    types: { squat: false, sit: true, urinal: true, accessible: false },
    description: 'Near Ortaköy Mosque square and kumpir stalls.',
    directionClicks: 14,
    createdBy: 'user-elena',
    createdAt: '2026-10-08T17:00:00.000Z',
    updatedAt: '2026-10-08T17:00:00.000Z',
  },
  {
    id: 'toilet-9',
    name: 'Maçka Demokrasi Parkı İBB Tuvaleti',
    latitude: 41.0435,
    longitude: 28.9942,
    address: 'Harbiye, Maçka Cd., Şişli',
    isFree: true,
    paymentMethods: [],
    openingHours: { is24Hours: false, openTime: '07:00', closeTime: '22:00' },
    types: { squat: false, sit: true, urinal: true, accessible: true },
    description: 'Free park restroom near the cable car station with wheelchair ramp.',
    directionClicks: 11,
    createdBy: 'user-ayse',
    createdAt: '2026-10-09T13:30:00.000Z',
    updatedAt: '2026-10-09T13:30:00.000Z',
  },
  {
    id: 'toilet-10',
    name: 'Bakırköy Özgürlük Meydanı WC',
    latitude: 40.9801,
    longitude: 28.8722,
    address: 'Zuhuratbaba, Özgürlük Meydanı, Bakırköy',
    isFree: true,
    paymentMethods: [],
    openingHours: { is24Hours: true },
    types: { squat: true, sit: true, urinal: true, accessible: true },
    description: '24/7 municipal restroom adjacent to the Marmaray and main square.',
    directionClicks: 8,
    createdBy: 'user-mehmet',
    createdAt: '2026-10-10T16:40:00.000Z',
    updatedAt: '2026-10-10T16:40:00.000Z',
  },
];

// Reviews seeded so toilets 1, 2, 3, 4, 5, 9 have >= 2 ratings (Verified when paired with >= 3 confirmations)
export const SEED_REVIEWS: Review[] = [
  // Toilet 1 (Taksim) - 3 ratings
  { id: 'rev-1', toiletId: 'toilet-1', userId: 'user-ayse', rating: 4, comment: 'Clean and easy to pay with Istanbulkart.', createdAt: '2026-10-11T10:00:00.000Z' },
  { id: 'rev-2', toiletId: 'toilet-1', userId: 'user-mehmet', rating: 5, comment: 'Elevator works well for wheelchairs.', createdAt: '2026-10-12T11:00:00.000Z' },
  { id: 'rev-3', toiletId: 'toilet-1', userId: 'user-elena', rating: 4, comment: 'Open late at night, very convenient.', createdAt: '2026-10-13T21:00:00.000Z' },

  // Toilet 2 (Sultanahmet) - 3 ratings
  { id: 'rev-4', toiletId: 'toilet-2', userId: 'user-ayse', rating: 5, comment: 'Very clean despite the tourist crowds.', createdAt: '2026-10-11T12:00:00.000Z' },
  { id: 'rev-5', toiletId: 'toilet-2', userId: 'user-elena', rating: 4, comment: 'Accepts credit card and cash.', createdAt: '2026-10-12T14:00:00.000Z' },
  { id: 'rev-6', toiletId: 'toilet-2', userId: 'user-can', rating: 4, comment: 'Easy to find near the tram stop.', createdAt: '2026-10-14T15:00:00.000Z' },

  // Toilet 3 (Kadıköy) - 2 ratings
  { id: 'rev-7', toiletId: 'toilet-3', userId: 'user-mehmet', rating: 4, comment: 'Right at the ferry dock, open 24/7.', createdAt: '2026-10-12T09:00:00.000Z' },
  { id: 'rev-8', toiletId: 'toilet-3', userId: 'user-can', rating: 5, comment: 'Accessible cabin is spacious.', createdAt: '2026-10-13T18:00:00.000Z' },

  // Toilet 4 (Beşiktaş) - 2 ratings
  { id: 'rev-9', toiletId: 'toilet-4', userId: 'user-ayse', rating: 5, comment: 'Spotless and modern.', createdAt: '2026-10-14T10:00:00.000Z' },
  { id: 'rev-10', toiletId: 'toilet-4', userId: 'user-elena', rating: 4, comment: 'Tap your Istanbulkart at the turnstile.', createdAt: '2026-10-15T13:00:00.000Z' },

  // Toilet 5 (Üsküdar) - 2 ratings
  { id: 'rev-11', toiletId: 'toilet-5', userId: 'user-mehmet', rating: 4, comment: 'Free and well maintained.', createdAt: '2026-10-14T16:00:00.000Z' },
  { id: 'rev-12', toiletId: 'toilet-5', userId: 'user-can', rating: 3, comment: 'Gets crowded around prayer times.', createdAt: '2026-10-15T17:00:00.000Z' },

  // Toilet 6 (Eminönü) - 2 ratings (only 2 confirmations, so 1 confirmation away from Verified!)
  { id: 'rev-13', toiletId: 'toilet-6', userId: 'user-ayse', rating: 3, comment: 'A bit busy, bring tissue just in case.', createdAt: '2026-10-16T11:00:00.000Z' },
  { id: 'rev-14', toiletId: 'toilet-6', userId: 'user-mehmet', rating: 4, comment: 'Good location near the Spice Bazaar.', createdAt: '2026-10-16T15:00:00.000Z' },

  // Toilet 7 (Karaköy) - 1 rating (has 3 confirmations, so 1 rating away from Verified!)
  { id: 'rev-15', toiletId: 'toilet-7', userId: 'user-can', rating: 4, comment: 'Great stop before crossing Galata Bridge.', createdAt: '2026-10-17T12:00:00.000Z' },

  // Toilet 8 (Ortaköy) - 1 rating
  { id: 'rev-16', toiletId: 'toilet-8', userId: 'user-elena', rating: 3, comment: 'A bit pricey compared to İBB toilets.', createdAt: '2026-10-18T19:00:00.000Z' },

  // Toilet 9 (Maçka Parkı) - 2 ratings
  { id: 'rev-17', toiletId: 'toilet-9', userId: 'user-ayse', rating: 5, comment: 'Free and has a proper wheelchair ramp.', createdAt: '2026-10-19T10:00:00.000Z' },
  { id: 'rev-18', toiletId: 'toilet-9', userId: 'user-elena', rating: 4, comment: 'Clean park facility.', createdAt: '2026-10-19T14:00:00.000Z' },

  // Toilet 10 (Bakırköy) - 1 rating
  { id: 'rev-19', toiletId: 'toilet-10', userId: 'user-mehmet', rating: 4, comment: 'Open 24 hours right on the main square.', createdAt: '2026-10-20T08:00:00.000Z' },
];

export const SEED_CONFIRMATIONS: Confirmation[] = [
  // Toilet 1 (Taksim) - 3 confirmations -> VERIFIED
  { id: 'conf-1', toiletId: 'toilet-1', userId: 'user-ayse', createdAt: '2026-10-11T10:00:00.000Z' },
  { id: 'conf-2', toiletId: 'toilet-1', userId: 'user-mehmet', createdAt: '2026-10-12T11:00:00.000Z' },
  { id: 'conf-3', toiletId: 'toilet-1', userId: 'user-elena', createdAt: '2026-10-13T21:00:00.000Z' },

  // Toilet 2 (Sultanahmet) - 4 confirmations -> VERIFIED
  { id: 'conf-4', toiletId: 'toilet-2', userId: 'user-ayse', createdAt: '2026-10-11T12:00:00.000Z' },
  { id: 'conf-5', toiletId: 'toilet-2', userId: 'user-mehmet', createdAt: '2026-10-12T12:00:00.000Z' },
  { id: 'conf-6', toiletId: 'toilet-2', userId: 'user-elena', createdAt: '2026-10-12T14:00:00.000Z' },
  { id: 'conf-7', toiletId: 'toilet-2', userId: 'user-can', createdAt: '2026-10-14T15:00:00.000Z' },

  // Toilet 3 (Kadıköy) - 3 confirmations -> VERIFIED
  { id: 'conf-8', toiletId: 'toilet-3', userId: 'user-ayse', createdAt: '2026-10-12T08:00:00.000Z' },
  { id: 'conf-9', toiletId: 'toilet-3', userId: 'user-mehmet', createdAt: '2026-10-12T09:00:00.000Z' },
  { id: 'conf-10', toiletId: 'toilet-3', userId: 'user-can', createdAt: '2026-10-13T18:00:00.000Z' },

  // Toilet 4 (Beşiktaş) - 3 confirmations -> VERIFIED
  { id: 'conf-11', toiletId: 'toilet-4', userId: 'user-ayse', createdAt: '2026-10-14T10:00:00.000Z' },
  { id: 'conf-12', toiletId: 'toilet-4', userId: 'user-elena', createdAt: '2026-10-15T13:00:00.000Z' },
  { id: 'conf-13', toiletId: 'toilet-4', userId: 'user-can', createdAt: '2026-10-15T16:00:00.000Z' },

  // Toilet 5 (Üsküdar) - 3 confirmations -> VERIFIED
  { id: 'conf-14', toiletId: 'toilet-5', userId: 'user-ayse', createdAt: '2026-10-14T12:00:00.000Z' },
  { id: 'conf-15', toiletId: 'toilet-5', userId: 'user-mehmet', createdAt: '2026-10-14T16:00:00.000Z' },
  { id: 'conf-16', toiletId: 'toilet-5', userId: 'user-can', createdAt: '2026-10-15T17:00:00.000Z' },

  // Toilet 6 (Eminönü) - 2 confirmations -> UNVERIFIED (confirming as current user will make it 3 -> VERIFIED!)
  { id: 'conf-17', toiletId: 'toilet-6', userId: 'user-ayse', createdAt: '2026-10-16T11:00:00.000Z' },
  { id: 'conf-18', toiletId: 'toilet-6', userId: 'user-mehmet', createdAt: '2026-10-16T15:00:00.000Z' },

  // Toilet 7 (Karaköy) - 3 confirmations -> UNVERIFIED (only 1 rating; rating as current user will make it 2 -> VERIFIED!)
  { id: 'conf-19', toiletId: 'toilet-7', userId: 'user-ayse', createdAt: '2026-10-17T10:00:00.000Z' },
  { id: 'conf-20', toiletId: 'toilet-7', userId: 'user-elena', createdAt: '2026-10-17T11:00:00.000Z' },
  { id: 'conf-21', toiletId: 'toilet-7', userId: 'user-can', createdAt: '2026-10-17T12:00:00.000Z' },

  // Toilet 8 (Ortaköy) - 1 confirmation -> UNVERIFIED
  { id: 'conf-22', toiletId: 'toilet-8', userId: 'user-elena', createdAt: '2026-10-18T19:00:00.000Z' },

  // Toilet 9 (Maçka Parkı) - 3 confirmations -> VERIFIED
  { id: 'conf-23', toiletId: 'toilet-9', userId: 'user-ayse', createdAt: '2026-10-19T10:00:00.000Z' },
  { id: 'conf-24', toiletId: 'toilet-9', userId: 'user-mehmet', createdAt: '2026-10-19T11:00:00.000Z' },
  { id: 'conf-25', toiletId: 'toilet-9', userId: 'user-elena', createdAt: '2026-10-19T14:00:00.000Z' },

  // Toilet 10 (Bakırköy) - 2 confirmations -> UNVERIFIED
  { id: 'conf-26', toiletId: 'toilet-10', userId: 'user-mehmet', createdAt: '2026-10-20T08:00:00.000Z' },
  { id: 'conf-27', toiletId: 'toilet-10', userId: 'user-can', createdAt: '2026-10-20T09:30:00.000Z' },
];
