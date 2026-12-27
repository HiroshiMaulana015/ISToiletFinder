export type Language = 'en' | 'tr';

export interface TranslationDictionary {
  common: {
    free: string;
    paid: string;
    back: string;
    cancel: string;
    done: string;
    save: string;
    retry: string;
    close: string;
    you: string;
    resetFilters: string;
  };
  ibb: {
    explanation: string;
  };
  landing: {
    title: string;
    nearMe: string;
    notNow: string;
  };
  nav: {
    toiletDetails: string;
    nearbyTitle: string;
    guideTitle: string;
  };
  tabs: {
    map: string;
    list: string;
    listHeader: string;
    add: string;
    addHeader: string;
    suggestHeader: string;
    profile: string;
    profileHeader: string;
  };
  filters: {
    openNow: string;
    free: string;
    accessible: string;
  };
  types: {
    sit: string;
    squat: string;
    urinal: string;
    accessible: string;
  };
  payments: {
    istanbulkart: string;
    bankcard: string;
    cash: string;
    publicFreeEntry: string;
    paidEntry: string;
  };
  hours: {
    open247: string;
    label247: string;
    openNow: string;
    closed: string;
    notSpecified: string;
  };
  trust: {
    verified: string;
    unverified: string;
    noRatings: string;
    noRatingsYet: string;
  };
  card: {
    navigate: string;
    details: string;
  };
  map: {
    loading: string;
    selectedToilet: string;
    within500m: string;
    popularToilets: string;
    offlineBanner: string;
    permissionBanner: string;
    permissionAlertTitle: string;
    permissionAlertBody: string;
    emptyFilterTitle: string;
    emptyFilterSubtitle: string;
    empty500mTitle: string;
    empty500mSubtitle: string;
    noToilets500mToast: string;
    showMore500m: string;
    showMore: string;
    appTitle: string;
    compassA11y: string;
    guideA11y: string;
    addA11y: string;
    nearMeA11y: string;
  };
  list: {
    loading: string;
    permissionBanner: string;
    summary: (shown: number, total: number) => string;
    emptyTitle: string;
    emptySubtitle: string;
  };
  nearby: {
    summary: (count: number, meters: number) => string;
    emptyTitle: string;
    emptySubtitle: string;
  };
  detail: {
    notFoundTitle: string;
    notFoundSubtitle: (id: string) => string;
    noPhotoTitle: string;
    noPhotoSubtitle: string;
    entryFeeLabel: string;
    openingHoursLabel: string;
    toiletTypesLabel: string;
    distanceLabel: string;
    fromYourLocation: (distance: string) => string;
    descriptionLabel: string;
    defaultDescription: string;
    suggestUpdate: string;
    rateTitle: string;
    commentPlaceholder: string;
    updateRating: string;
    saveRating: string;
    selectRatingTitle: string;
    selectRatingBody: string;
    ratingUpdatedTitle: string;
    ratingSavedTitle: string;
    ratingSavedBody: string;
    reviewsTitle: (count: number) => string;
    emptyReviews: string;
    communityUser: string;
    alreadyConfirmedTitle: string;
    alreadyConfirmedBody: string;
    confirmToiletTitle: string;
    confirmToiletBody: string;
    confirmYes: string;
    confirmedExists: string;
    confirmToiletBtn: string;
  };
  add: {
    discardTitle: string;
    discardBody: string;
    keepEditing: string;
    discard: string;
    gpsDeniedTitle: string;
    gpsDeniedBody: string;
    photoDeniedTitle: string;
    photoDeniedBody: string;
    cameraDeniedTitle: string;
    cameraDeniedBody: string;
    checkFieldsError: string;
    updateToast: string;
    addToast: string;
    saveDbError: string;
    toiletDetailsHeading: string;
    nameLabel: string;
    namePlaceholder: string;
    addressLabel: string;
    addressPlaceholder: string;
    mapPointLabel: string;
    useMyLocation: string;
    mapHint: (lat: string, lng: string) => string;
    entryFeeLabel: string;
    priceLabel: string;
    paymentMethodsLabel: string;
    openingHoursLabel: string;
    opensLabel: string;
    closesLabel: string;
    toiletTypesLabel: string;
    moreDetailsHeading: string;
    photoLabel: string;
    noPhotoSelected: string;
    gallery: string;
    camera: string;
    descriptionLabel: string;
    descriptionPlaceholder: string;
    saveUpdateBtn: string;
    addToiletBtn: string;
    selectOpenTitle: string;
    selectCloseTitle: string;
    fullMapHint: string;
    confirmLocationBtn: string;
  };
  timePicker: {
    subtitle: string;
  };
  validation: {
    name: string;
    price: string;
    paymentMethods: string;
    openingHours: string;
    types: string;
    location: string;
  };
  maps: {
    couldNotOpenTitle: string;
    couldNotOpenBody: string;
  };
  profile: {
    localProfile: string;
    displayNameLabel: string;
    displayNamePlaceholder: string;
    nameTooShort: string;
    nameTooLong: string;
    nameSavedToast: string;
    guideRowTitle: string;
    guideRowSubtitle: string;
    languageRowTitle: string;
    languageRowSubtitle: string;
    myContributions: string;
    totalSuffix: (count: number) => string;
    toiletsAdded: string;
    confirmations: string;
    ratings: string;
    placesHelpedVerify: string;
    noContributionsTitle: string;
    noContributionsSubtitle: string;
    tagAdded: string;
    tagConfirmed: string;
    tagRated: (rating: number) => string;
  };
  walkingNav: {
    notFoundTitle: string;
    notFoundSubtitle: string;
    goBack: string;
    permissionDeniedError: string;
    gpsAcquireError: string;
    routeCalcError: string;
    liveGpsError: string;
    arrivedToast: (name: string) => string;
    arrivedBang: string;
    locating: string;
    calculating: string;
    rerouting: string;
    gpsOff: string;
    arrivedAt: (name: string) => string;
    acquiringGps: string;
    findingRoute: string;
    recalculatingRoute: string;
    locationRequired: string;
    walkToward: (name: string) => string;
    stepOf: (step: number, total: number) => string;
    recenter: string;
    arrived: string;
    remainingSuffix: (distance: string) => string;
    endNavigation: string;
    externalMap: string;
    minUnit: string;
    hrUnit: string;
  };
  guide: {
    offlineActive: string;
    offlineReady: string;
    ibbLocalBadge: string;
    bannerTitle: string;
    whereToFindTitle: string;
    signsHint: string;
    whereItems: Array<{ title: string; subtitle: string; detail: string }>;
    howToAskTitle: string;
    sayPrefix: string;
    phrases: Array<{ tr: string; meaning: string; pron: string }>;
    whoToAskTitle: string;
    whoItems: Array<{ role: string; cue: string }>;
    checkerTitle: string;
    checkerHint: string;
    transitLineLabel: string;
    selectTransitLine: string;
    available: string;
    unavailable: string;
  };
}

export const TRANSLATIONS: Record<Language, TranslationDictionary> = {
  en: {
    common: {
      free: 'Free',
      paid: 'Paid',
      back: 'Back',
      cancel: 'Cancel',
      done: 'Done',
      save: 'Save',
      retry: 'Retry',
      close: 'Close',
      you: '(You)',
      resetFilters: 'Reset Filters',
    },
    ibb: {
      explanation:
        'İBB = Istanbul Metropolitan Municipality (official public toilet data)',
    },
    landing: {
      title: 'Toilet\nFinder',
      nearMe: 'Near me',
      notNow: 'Continue without location',
    },
    nav: {
      toiletDetails: 'Toilet Details',
      nearbyTitle: 'Toilets Within 500 m',
      guideTitle: 'Istanbul Toilet Guide',
    },
    tabs: {
      map: 'Map',
      list: 'List',
      listHeader: 'Nearby Toilets',
      add: 'Add',
      addHeader: 'Add a Public Toilet',
      suggestHeader: 'Suggest an Update',
      profile: 'Profile',
      profileHeader: 'My Profile',
    },
    filters: {
      openNow: 'Open now',
      free: 'Free',
      accessible: 'Accessible',
    },
    types: {
      sit: 'Sit',
      squat: 'Squat',
      urinal: 'Urinal',
      accessible: 'Accessible',
    },
    payments: {
      istanbulkart: 'Istanbulkart',
      bankcard: 'Card',
      cash: 'Cash',
      publicFreeEntry: 'Public free entry',
      paidEntry: 'Paid entry',
    },
    hours: {
      open247: 'Open 24/7',
      label247: '24/7',
      openNow: 'Open now',
      closed: 'Closed',
      notSpecified: 'Hours not specified',
    },
    trust: {
      verified: 'Verified',
      unverified: 'Unverified',
      noRatings: 'No ratings',
      noRatingsYet: 'No ratings yet',
    },
    card: {
      navigate: 'Navigate',
      details: 'Details',
    },
    map: {
      loading: 'Loading Istanbul toilet map...',
      selectedToilet: 'Selected Toilet',
      within500m: 'Within 500 m',
      popularToilets: 'Popular Toilets',
      offlineBanner: 'You are offline — Tap for Istanbul Toilet Guide (Offline)',
      permissionBanner: 'Location permission denied. Tap here to retry GPS.',
      permissionAlertTitle: 'Location Permission Required',
      permissionAlertBody:
        'Location permission was denied. Please enable location access in your phone settings to center the map on your position.',
      emptyFilterTitle: 'No toilets match these filters',
      emptyFilterSubtitle:
        'Try turning off one of the filters above or reset all filters.',
      empty500mTitle: 'No toilets within 500 m',
      empty500mSubtitle:
        'No matching public toilets were found inside a 500-meter radius of your location.',
      noToilets500mToast: 'No toilets found within 500 m of your location.',
      showMore500m: 'Show more within 500 m',
      showMore: 'Show more',
      appTitle: 'Toilet Finder',
      compassA11y: 'Reset map orientation',
      guideA11y: 'Open Istanbul Toilet Guide',
      addA11y: 'Add a public toilet',
      nearMeA11y: 'Near me',
    },
    list: {
      loading: 'Loading nearby toilets...',
      permissionBanner:
        'Location permission denied. Distances shown from central Istanbul — tap to retry GPS.',
      summary: (shown, total) =>
        `Showing ${shown} of ${total} toilets • Tap to select, swipe left for details`,
      emptyTitle: 'No toilets match these filters',
      emptySubtitle:
        'Try turning off one of the filters above or reset all filters below.',
    },
    nearby: {
      summary: (count, meters) =>
        `${count} within ${meters} m • Tap card to select, swipe left for details`,
      emptyTitle: 'No toilets within 500 m',
      emptySubtitle:
        'No matching public toilets were found inside a 500-meter radius of your location.',
    },
    detail: {
      notFoundTitle: 'Toilet Not Found',
      notFoundSubtitle: (id) =>
        `We could not find a toilet with ID "${id}" in the local database.`,
      noPhotoTitle: 'No Photo Available Yet',
      noPhotoSubtitle:
        'Tap the edit icon above or "Suggest an update" to attach a photo',
      entryFeeLabel: 'Entry Fee & Payment',
      openingHoursLabel: 'Opening Hours',
      toiletTypesLabel: 'Toilet Types',
      distanceLabel: 'Distance',
      fromYourLocation: (distance) => `${distance} from your location`,
      descriptionLabel: 'Description',
      defaultDescription:
        'Public toilet in Istanbul. Help keep this information accurate by suggesting an update.',
      suggestUpdate: 'Suggest an update',
      rateTitle: 'Rate this toilet',
      commentPlaceholder:
        'Optional comment (cleanliness, soap/paper, accessibility)...',
      updateRating: 'Update Rating',
      saveRating: 'Save Rating',
      selectRatingTitle: 'Select a Rating',
      selectRatingBody: 'Please tap between 1 and 5 stars before saving.',
      ratingUpdatedTitle: 'Rating Updated',
      ratingSavedTitle: 'Rating Saved',
      ratingSavedBody: 'Your review has been saved to the local SQLite database.',
      reviewsTitle: (count) => `Reviews (${count})`,
      emptyReviews: 'No reviews yet. Tap "Save Rating" above to share your experience!',
      communityUser: 'Community User',
      alreadyConfirmedTitle: 'Already Confirmed',
      alreadyConfirmedBody:
        'You have already confirmed that this toilet exists. Each user can confirm a toilet once.',
      confirmToiletTitle: 'Confirm Toilet',
      confirmToiletBody: 'Do you want to confirm that this toilet exists?',
      confirmYes: 'Yes, it exists',
      confirmedExists: 'Confirmed exists',
      confirmToiletBtn: 'Confirm toilet',
    },
    add: {
      discardTitle: 'Discard changes?',
      discardBody:
        'You have unsaved changes on this form. Do you want to discard them?',
      keepEditing: 'Keep editing',
      discard: 'Discard',
      gpsDeniedTitle: 'Location Permission Denied',
      gpsDeniedBody:
        'Could not read your GPS position. You can still tap anywhere on the map to choose the toilet location.',
      photoDeniedTitle: 'Photo Permission Denied',
      photoDeniedBody:
        'Please allow photo library access to attach a photo from your gallery.',
      cameraDeniedTitle: 'Camera Permission Denied',
      cameraDeniedBody:
        'Please allow camera access to take a photo of the toilet.',
      checkFieldsError: 'Please check the highlighted fields above.',
      updateToast: 'Update submitted. Thank you!',
      addToast: 'Toilet added. Thank you for contributing!',
      saveDbError:
        'Could not save the toilet to the database. Please try again.',
      toiletDetailsHeading: 'Toilet details',
      nameLabel: 'Toilet Name *',
      namePlaceholder: 'e.g. Sultanahmet Meydanı Genel WC',
      addressLabel: 'Address (optional)',
      addressPlaceholder: 'e.g. Sultan Ahmet, Atmeydanı Cd., Fatih',
      mapPointLabel: 'Map Point *',
      useMyLocation: 'Use my location',
      mapHint: (lat, lng) =>
        `Tap map or expand to full screen (${lat}, ${lng})`,
      entryFeeLabel: 'Entry Fee',
      priceLabel: 'Price (TRY) *',
      paymentMethodsLabel: 'Payment Methods *',
      openingHoursLabel: 'Opening Hours',
      opensLabel: 'Opens *',
      closesLabel: 'Closes *',
      toiletTypesLabel: 'Toilet Types *',
      moreDetailsHeading: 'More details',
      photoLabel: 'Photo (optional)',
      noPhotoSelected: 'No photo selected',
      gallery: 'Gallery',
      camera: 'Camera',
      descriptionLabel: 'Description (optional)',
      descriptionPlaceholder:
        'e.g. Clean municipal toilet near the tram stop...',
      saveUpdateBtn: 'Save update',
      addToiletBtn: 'Add toilet',
      selectOpenTitle: 'Select Opening Time',
      selectCloseTitle: 'Select Closing Time',
      fullMapHint: 'Tap anywhere or drag the pin',
      confirmLocationBtn: 'Confirm location',
    },
    timePicker: {
      subtitle: 'Scroll up or down to choose the hour and minute',
    },
    validation: {
      name: 'Please enter a toilet name (at least 3 characters).',
      price: 'Please enter a valid price in TRY (for example, 5 or 10).',
      paymentMethods:
        'Please select at least one payment method for a paid toilet.',
      openingHours:
        'Please enter valid 24-hour times in HH:MM format (e.g. 07:00 and 22:00).',
      types: 'Please select at least one available toilet type.',
      location:
        'Please select a valid location within Istanbul on the map or use your GPS.',
    },
    maps: {
      couldNotOpenTitle: 'Could Not Open Maps',
      couldNotOpenBody: 'Unable to launch the maps application on your device.',
    },
    profile: {
      localProfile: 'Local Profile',
      displayNameLabel: 'Display Name',
      displayNamePlaceholder: 'Enter your display name',
      nameTooShort: 'Display name must be at least 2 characters.',
      nameTooLong: 'Display name must be 35 characters or fewer.',
      nameSavedToast: 'Display name saved!',
      guideRowTitle: 'Istanbul Toilet Guide (Offline)',
      guideRowSubtitle: 'Turkish phrases, tips & İBB station checker',
      languageRowTitle: 'Language',
      languageRowSubtitle: 'Switch between English and Turkish',
      myContributions: 'My Contributions',
      totalSuffix: (count) => `${count} total`,
      toiletsAdded: 'Toilets Added',
      confirmations: 'Confirmations',
      ratings: 'Ratings',
      placesHelpedVerify: 'Places I Helped Verify',
      noContributionsTitle: 'No contributions yet',
      noContributionsSubtitle:
        'Add a public toilet, confirm an existing toilet, or leave a star rating to build community trust!',
      tagAdded: 'Added',
      tagConfirmed: 'Confirmed',
      tagRated: (rating) => `Rated ${rating}★`,
    },
    walkingNav: {
      notFoundTitle: 'Toilet Not Found',
      notFoundSubtitle:
        'We could not find this toilet in the local database.',
      goBack: 'Go Back',
      permissionDeniedError:
        'Location permission denied. Enable location access to use live walking navigation, or open External Map.',
      gpsAcquireError:
        'Unable to acquire your current GPS position. Retry GPS or open External Map.',
      routeCalcError:
        'Unable to calculate walking route. Showing direct distance, or tap External Map.',
      liveGpsError:
        'Live GPS tracking encountered an error. You can retry or open External Map.',
      arrivedToast: (name) => `You have arrived at ${name}!`,
      arrivedBang: 'Arrived!',
      locating: 'Locating...',
      calculating: 'Calculating...',
      rerouting: 'Rerouting...',
      gpsOff: 'GPS Off',
      arrivedAt: (name) => `You have arrived at ${name}`,
      acquiringGps: 'Acquiring your GPS position...',
      findingRoute: 'Finding the best walking route...',
      recalculatingRoute: 'Recalculating walking route from your location...',
      locationRequired:
        'Location access is required for turn-by-turn guidance',
      walkToward: (name) => `Walk toward ${name}`,
      stepOf: (step, total) => `Step ${step}/${total}`,
      recenter: 'Recenter',
      arrived: 'Arrived',
      remainingSuffix: (distance) => `${distance} remaining`,
      endNavigation: 'End Navigation',
      externalMap: 'External Map',
      minUnit: 'min',
      hrUnit: 'hr',
    },
    guide: {
      offlineActive: 'Offline Mode Active',
      offlineReady: '100% Offline Ready',
      ibbLocalBadge: 'İBB + Local',
      bannerTitle: 'How to Find a Toilet in Istanbul',
      whereToFindTitle: 'Where to Find Toilets in Istanbul',
      signsHint: 'Signs to look for on streets & stations:',
      whereItems: [
        {
          title: 'Mosques (Cami)',
          subtitle: 'Courtyard / şadırvan ablution area',
          detail:
            'Almost every neighborhood mosque has a toilet near the courtyard or ablution area. Often free or a small coin donation (5–10 TL).',
        },
        {
          title: 'Metro / Train / Ferry (Ulaşım)',
          subtitle: 'Turnstile gates (09:00 – 21:00+)',
          detail:
            'Most major Metro, Marmaray, and İDO ferry piers have municipal İBB turnstile gates accepting İstanbulkart or contactless bank cards.',
        },
        {
          title: 'Petrol Stations (Benzinlik)',
          subtitle: 'Usually free along main roads',
          detail:
            'Fuel stations on main avenues usually offer free restrooms. If the door is locked, ask the cashier or attendant for the key.',
        },
        {
          title: 'Shopping Malls (AVM)',
          subtitle: 'Free, clean & accessible',
          detail:
            'Large shopping centers across Istanbul have clean, free restrooms with accessible stalls and baby changing rooms on almost every floor.',
        },
      ],
      howToAskTitle: 'How to Ask in Turkish',
      sayPrefix: 'Say:',
      phrases: [
        {
          tr: 'Tuvalet nerede?',
          meaning: 'Where is the toilet?',
          pron: 'too-vah-LET neh-reh-DEH',
        },
        {
          tr: 'Ücretsiz mi?',
          meaning: 'Is it free?',
          pron: 'ooj-ret-SIZ mee',
        },
        {
          tr: 'Açık mı?',
          meaning: 'Is it open?',
          pron: 'ah-CHIK muh',
        },
        {
          tr: 'Bebek bakım odası var mı?',
          meaning: 'Is there a baby care room?',
          pron: 'beh-BEK bah-KIM oh-dah-suh var muh',
        },
        {
          tr: 'İstanbulkart geçiyor mu?',
          meaning: 'Does it accept İstanbulkart?',
          pron: 'ees-tahn-BOOL-kart geh-chee-YOR moo',
        },
      ],
      whoToAskTitle: 'Who to Ask',
      whoItems: [
        {
          role: 'Metro / Station Security',
          cue: 'Dark uniform near turnstiles or escalators — always knows the closest station or exit WC.',
        },
        {
          role: 'Ticket / Kiosk Staff',
          cue: 'Biletmatik helpers, ferry pier booths, and İETT bus dispatchers.',
        },
        {
          role: 'Mosque Caretaker',
          cue: 'Near mosque entrances or şadırvan courtyards; helpful if gates are locked outside prayer times.',
        },
        {
          role: 'Gas Station Attendant',
          cue: 'Pump staff or inside market cashiers can unlock customer restrooms.',
        },
        {
          role: 'Local Shopkeepers (Esnaf)',
          cue: 'Small tea shops, bakeries, and corner markets usually point you to the nearest public WC.',
        },
      ],
      checkerTitle: 'Station Toilet Checker',
      checkerHint:
        'Select a transit line to view confirmed İBB toilet availability for each station offline.',
      transitLineLabel: 'Transit Line',
      selectTransitLine: 'Select Transit Line',
      available: 'Available',
      unavailable: 'Not Available / Unlisted',
    },
  },
  tr: {
    common: {
      free: 'Ücretsiz',
      paid: 'Ücretli',
      back: 'Geri',
      cancel: 'İptal',
      done: 'Tamam',
      save: 'Kaydet',
      retry: 'Tekrar Dene',
      close: 'Kapat',
      you: '(Sen)',
      resetFilters: 'Filtreleri Sıfırla',
    },
    ibb: {
      explanation:
        'İBB = İstanbul Büyükşehir Belediyesi (resmi şehir tuvaleti verisi)',
    },
    landing: {
      title: 'Tuvalet\nBulucu',
      nearMe: 'Yakınımda',
      notNow: 'Konum olmadan devam et',
    },
    nav: {
      toiletDetails: 'Tuvalet Detayları',
      nearbyTitle: '500 m İçindeki Tuvaletler',
      guideTitle: 'İstanbul Tuvalet Rehberi',
    },
    tabs: {
      map: 'Harita',
      list: 'Liste',
      listHeader: 'Yakındaki Tuvaletler',
      add: 'Ekle',
      addHeader: 'Umumi Tuvalet Ekle',
      suggestHeader: 'Güncelleme Öner',
      profile: 'Profil',
      profileHeader: 'Profilim',
    },
    filters: {
      openNow: 'Şu an açık',
      free: 'Ücretsiz',
      accessible: 'Engelli',
    },
    types: {
      sit: 'Alafranga',
      squat: 'Alaturka',
      urinal: 'Pisuar',
      accessible: 'Engelli',
    },
    payments: {
      istanbulkart: 'İstanbulkart',
      bankcard: 'Kart',
      cash: 'Nakit',
      publicFreeEntry: 'Ücretsiz genel giriş',
      paidEntry: 'Ücretli giriş',
    },
    hours: {
      open247: '7/24 Açık',
      label247: '7/24',
      openNow: 'Şu an açık',
      closed: 'Kapalı',
      notSpecified: 'Saat belirtilmemiş',
    },
    trust: {
      verified: 'Doğrulandı',
      unverified: 'Doğrulanmadı',
      noRatings: 'Puan yok',
      noRatingsYet: 'Henüz puan yok',
    },
    card: {
      navigate: 'Yol Tarifi',
      details: 'Detaylar',
    },
    map: {
      loading: 'İstanbul tuvalet haritası yükleniyor...',
      selectedToilet: 'Seçili Tuvalet',
      within500m: '500 m İçinde',
      popularToilets: 'Popüler Tuvaletler',
      offlineBanner:
        'Çevrimdışısınız — İstanbul Tuvalet Rehberi için dokunun',
      permissionBanner:
        'Konum izni reddedildi. GPS’i tekrar denemek için dokunun.',
      permissionAlertTitle: 'Konum İzni Gerekli',
      permissionAlertBody:
        'Konum izni reddedildi. Haritayı konumunuza ortalamak için telefon ayarlarından konum erişimini açın.',
      emptyFilterTitle: 'Bu filtrelere uygun tuvalet yok',
      emptyFilterSubtitle:
        'Yukarıdaki filtrelerden birini kapatın veya tüm filtreleri sıfırlayın.',
      empty500mTitle: '500 m içinde tuvalet yok',
      empty500mSubtitle:
        'Konumunuzun 500 metre yarıçapında eşleşen umumi tuvalet bulunamadı.',
      noToilets500mToast: 'Konumunuzun 500 m yakınında tuvalet bulunamadı.',
      showMore500m: '500 m içinde daha fazla',
      showMore: 'Daha fazla göster',
      appTitle: 'Tuvalet Bulucu',
      compassA11y: 'Harita yönünü sıfırla',
      guideA11y: 'İstanbul Tuvalet Rehberini Aç',
      addA11y: 'Umumi tuvalet ekle',
      nearMeA11y: 'Yakınımda',
    },
    list: {
      loading: 'Yakındaki tuvaletler yükleniyor...',
      permissionBanner:
        'Konum izni reddedildi. Mesafeler İstanbul merkezden gösteriliyor — GPS için dokunun.',
      summary: (shown, total) =>
        `${total} tuvaletten ${shown} tanesi • Seçmek için dokunun, detaylar için sola kaydırın`,
      emptyTitle: 'Bu filtrelere uygun tuvalet yok',
      emptySubtitle:
        'Yukarıdaki filtrelerden birini kapatın veya aşağıdan tüm filtreleri sıfırlayın.',
    },
    nearby: {
      summary: (count, meters) =>
        `${meters} m içinde ${count} adet • Seçmek için dokunun, detaylar için sola kaydırın`,
      emptyTitle: '500 m içinde tuvalet yok',
      emptySubtitle:
        'Konumunuzun 500 metre yarıçapında eşleşen umumi tuvalet bulunamadı.',
    },
    detail: {
      notFoundTitle: 'Tuvalet Bulunamadı',
      notFoundSubtitle: (id) =>
        `Yerel veritabanında "${id}" kimlikli bir tuvalet bulunamadı.`,
      noPhotoTitle: 'Henüz Fotoğraf Yok',
      noPhotoSubtitle:
        'Fotoğraf eklemek için yukarıdaki düzenle simgesine veya "Güncelleme öner"e dokunun',
      entryFeeLabel: 'Giriş Ücreti ve Ödeme',
      openingHoursLabel: 'Çalışma Saatleri',
      toiletTypesLabel: 'Tuvalet Tipleri',
      distanceLabel: 'Mesafe',
      fromYourLocation: (distance) => `Konumunuzdan ${distance}`,
      descriptionLabel: 'Açıklama',
      defaultDescription:
        'İstanbul’da umumi tuvalet. Güncelleme önererek bu bilginin güncel kalmasına yardımcı olun.',
      suggestUpdate: 'Güncelleme öner',
      rateTitle: 'Bu tuvaleti puanla',
      commentPlaceholder:
        'İsteğe bağlı yorum (temizlik, sabun/kağıt, erişilebilirlik)...',
      updateRating: 'Puanı Güncelle',
      saveRating: 'Puanı Kaydet',
      selectRatingTitle: 'Puan Seçin',
      selectRatingBody: 'Kaydetmeden önce lütfen 1 ile 5 arası yıldız seçin.',
      ratingUpdatedTitle: 'Puan Güncellendi',
      ratingSavedTitle: 'Puan Kaydedildi',
      ratingSavedBody: 'Yorumunuz yerel SQLite veritabanına kaydedildi.',
      reviewsTitle: (count) => `Yorumlar (${count})`,
      emptyReviews:
        'Henüz yorum yok. Deneyiminizi paylaşmak için yukarıdan "Puanı Kaydet"e dokunun!',
      communityUser: 'Topluluk Kullanıcısı',
      alreadyConfirmedTitle: 'Zaten Onaylandı',
      alreadyConfirmedBody:
        'Bu tuvaletin varlığını zaten onayladınız. Her kullanıcı bir tuvaleti bir kez onaylayabilir.',
      confirmToiletTitle: 'Tuvaleti Onayla',
      confirmToiletBody: 'Bu tuvaletin gerçekten var olduğunu onaylıyor musunuz?',
      confirmYes: 'Evet, var',
      confirmedExists: 'Varlığı onaylandı',
      confirmToiletBtn: 'Tuvaleti onayla',
    },
    add: {
      discardTitle: 'Değişiklikler silinsin mi?',
      discardBody:
        'Bu formda kaydedilmemiş değişiklikler var. Silmek istiyor musunuz?',
      keepEditing: 'Düzenlemeye devam et',
      discard: 'Sil',
      gpsDeniedTitle: 'Konum İzni Reddedildi',
      gpsDeniedBody:
        'GPS konumunuz okunamadı. Haritada herhangi bir noktaya dokunarak konumu seçebilirsiniz.',
      photoDeniedTitle: 'Fotoğraf İzni Reddedildi',
      photoDeniedBody:
        'Galerinizden fotoğraf eklemek için lütfen fotoğraf erişimine izin verin.',
      cameraDeniedTitle: 'Kamera İzni Reddedildi',
      cameraDeniedBody:
        'Tuvalet fotoğrafı çekmek için lütfen kamera erişimine izin verin.',
      checkFieldsError: 'Lütfen yukarıdaki vurgulanan alanları kontrol edin.',
      updateToast: 'Güncelleme gönderildi. Teşekkürler!',
      addToast: 'Tuvalet eklendi. Katkınız için teşekkürler!',
      saveDbError:
        'Tuvalet veritabanına kaydedilemedi. Lütfen tekrar deneyin.',
      toiletDetailsHeading: 'Tuvalet bilgileri',
      nameLabel: 'Tuvalet Adı *',
      namePlaceholder: 'örn. Sultanahmet Meydanı Genel WC',
      addressLabel: 'Adres (isteğe bağlı)',
      addressPlaceholder: 'örn. Sultan Ahmet, Atmeydanı Cd., Fatih',
      mapPointLabel: 'Harita Konumu *',
      useMyLocation: 'Konumumu kullan',
      mapHint: (lat, lng) =>
        `Haritaya dokunun veya tam ekran açın (${lat}, ${lng})`,
      entryFeeLabel: 'Giriş Ücreti',
      priceLabel: 'Ücret (TL) *',
      paymentMethodsLabel: 'Ödeme Yöntemleri *',
      openingHoursLabel: 'Çalışma Saatleri',
      opensLabel: 'Açılış *',
      closesLabel: 'Kapanış *',
      toiletTypesLabel: 'Tuvalet Tipleri *',
      moreDetailsHeading: 'Diğer detaylar',
      photoLabel: 'Fotoğraf (isteğe bağlı)',
      noPhotoSelected: 'Fotoğraf seçilmedi',
      gallery: 'Galeri',
      camera: 'Kamera',
      descriptionLabel: 'Açıklama (isteğe bağlı)',
      descriptionPlaceholder:
        'örn. Tramvay durağının yanındaki temiz belediye tuvaleti...',
      saveUpdateBtn: 'Güncellemeyi kaydet',
      addToiletBtn: 'Tuvalet ekle',
      selectOpenTitle: 'Açılış Saatini Seçin',
      selectCloseTitle: 'Kapanış Saatini Seçin',
      fullMapHint: 'Dokunun veya pini sürükleyin',
      confirmLocationBtn: 'Konumu onayla',
    },
    timePicker: {
      subtitle: 'Saat ve dakikayı seçmek için yukarı veya aşağı kaydırın',
    },
    validation: {
      name: 'Lütfen en az 3 karakterlik bir tuvalet adı girin.',
      price: 'Lütfen geçerli bir TL ücreti girin (örneğin 5 veya 10).',
      paymentMethods:
        'Lütfen ücretli tuvalet için en az bir ödeme yöntemi seçin.',
      openingHours:
        'Lütfen SS:DD biçiminde geçerli 24 saat değerleri girin (örn. 07:00 ve 22:00).',
      types: 'Lütfen en az bir tuvalet tipi seçin.',
      location:
        'Lütfen haritada İstanbul içinde geçerli bir konum seçin veya GPS kullanın.',
    },
    maps: {
      couldNotOpenTitle: 'Harita Açılamadı',
      couldNotOpenBody: 'Cihazınızdaki harita uygulaması başlatılamadı.',
    },
    profile: {
      localProfile: 'Yerel Profil',
      displayNameLabel: 'Görünen Ad',
      displayNamePlaceholder: 'Görünen adınızı girin',
      nameTooShort: 'Görünen ad en az 2 karakter olmalıdır.',
      nameTooLong: 'Görünen ad 35 karakter veya daha kısa olmalıdır.',
      nameSavedToast: 'Görünen ad kaydedildi!',
      guideRowTitle: 'İstanbul Tuvalet Rehberi (Çevrimdışı)',
      guideRowSubtitle: 'Türkçe ifadeler, ipuçları ve İBB istasyon kontrolü',
      languageRowTitle: 'Dil',
      languageRowSubtitle: 'İngilizce ve Türkçe arasında geçiş yapın',
      myContributions: 'Katkılarım',
      totalSuffix: (count) => `Toplam ${count}`,
      toiletsAdded: 'Eklenen Tuvalet',
      confirmations: 'Onaylama',
      ratings: 'Puanlama',
      placesHelpedVerify: 'Doğrulamaya Katkı Sağladıklarım',
      noContributionsTitle: 'Henüz katkı yok',
      noContributionsSubtitle:
        'Topluluk güveni oluşturmak için umumi tuvalet ekleyin, var olanı onaylayın veya puan verin!',
      tagAdded: 'Eklendi',
      tagConfirmed: 'Onaylandı',
      tagRated: (rating) => `${rating}★ Puan`,
    },
    walkingNav: {
      notFoundTitle: 'Tuvalet Bulunamadı',
      notFoundSubtitle: 'Bu tuvalet yerel veritabanında bulunamadı.',
      goBack: 'Geri Dön',
      permissionDeniedError:
        'Konum izni reddedildi. Canlı yürüyüş navigasyonu için konum izni verin veya Harici Harita’yı açın.',
      gpsAcquireError:
        'Mevcut GPS konumunuz alınamadı. Tekrar deneyin veya Harici Harita’yı açın.',
      routeCalcError:
        'Yürüyüş rotası hesaplanamadı. Kuş uçuşu mesafe gösteriliyor veya Harici Harita’ya dokunun.',
      liveGpsError:
        'Canlı GPS takibinde hata oluştu. Tekrar deneyebilir veya Harici Harita’yı açabilirsiniz.',
      arrivedToast: (name) => `${name} noktasına ulaştınız!`,
      arrivedBang: 'Ulaştınız!',
      locating: 'Konum alınıyor...',
      calculating: 'Hesaplanıyor...',
      rerouting: 'Yeniden rota...',
      gpsOff: 'GPS Kapalı',
      arrivedAt: (name) => `${name} noktasına ulaştınız`,
      acquiringGps: 'GPS konumunuz alınıyor...',
      findingRoute: 'En uygun yürüyüş rotası bulunuyor...',
      recalculatingRoute: 'Konumunuzdan rota yeniden hesaplanıyor...',
      locationRequired: 'Adım adım yönlendirme için konum izni gereklidir',
      walkToward: (name) => `${name} yönüne yürüyün`,
      stepOf: (step, total) => `Adım ${step}/${total}`,
      recenter: 'Ortala',
      arrived: 'Varıldı',
      remainingSuffix: (distance) => `${distance} kaldı`,
      endNavigation: 'Navigasyonu Bitir',
      externalMap: 'Harici Harita',
      minUnit: 'dk',
      hrUnit: 'sa',
    },
    guide: {
      offlineActive: 'Çevrimdışı Mod Aktif',
      offlineReady: '%100 Çevrimdışı Hazır',
      ibbLocalBadge: 'İBB + Yerel',
      bannerTitle: 'İstanbul’da Tuvalet Nasıl Bulunur?',
      whereToFindTitle: 'İstanbul’da Tuvalet Nerelerde Bulunur?',
      signsHint: 'Sokak ve istasyonlarda arayacağınız tabelalar:',
      whereItems: [
        {
          title: 'Camiler (Cami)',
          subtitle: 'Avlu / şadırvan bölümü',
          detail:
            'Neredeyse her mahalle camisinin avlusunda veya şadırvan yakınında tuvalet bulunur. Çoğunlukla ücretsizdir veya 5–10 TL bağış istenir.',
        },
        {
          title: 'Metro / Tren / Vapur (Ulaşım)',
          subtitle: 'Turnike girişleri (09:00 – 21:00+)',
          detail:
            'Büyük Metro, Marmaray ve İDO iskelelerinde İstanbulkart veya temassız banka kartı kabul eden İBB turnikeleri bulunur.',
        },
        {
          title: 'Akaryakıt İstasyonları (Benzinlik)',
          subtitle: 'Ana yollar üzerinde genelde ücretsiz',
          detail:
            'Ana caddelerdeki benzinlikler genellikle ücretsiz tuvalet sunar. Kapı kilitliyse kasadan veya pompacıdan anahtarı isteyin.',
        },
        {
          title: 'Alışveriş Merkezleri (AVM)',
          subtitle: 'Ücretsiz, temiz ve erişilebilir',
          detail:
            'İstanbul genelindeki AVM’lerin neredeyse her katında temiz, ücretsiz, engelli uygun ve bebek bakım odalı tuvaletler vardır.',
        },
      ],
      howToAskTitle: 'Türkçe Nasıl Sorulur?',
      sayPrefix: 'Okunuşu:',
      phrases: [
        {
          tr: 'Tuvalet nerede?',
          meaning: 'En yakın tuvaletin yerini sormak için',
          pron: 'tu-va-LET ne-re-DE',
        },
        {
          tr: 'Ücretsiz mi?',
          meaning: 'Girişin ücretsiz olup olmadığını sormak için',
          pron: 'üc-ret-SİZ mi',
        },
        {
          tr: 'Açık mı?',
          meaning: 'Şu anda açık olup olmadığını sormak için',
          pron: 'a-ÇIK mı',
        },
        {
          tr: 'Bebek bakım odası var mı?',
          meaning: 'Bebek alt değiştirme odası sormak için',
          pron: 'be-BEK ba-KIM o-da-sı var mı',
        },
        {
          tr: 'İstanbulkart geçiyor mu?',
          meaning: 'Turnikede İstanbulkart geçerliliğini sormak için',
          pron: 'is-tan-BUL-kart ge-çi-YOR mu',
        },
      ],
      whoToAskTitle: 'Kime Sorulur?',
      whoItems: [
        {
          role: 'Metro / İstasyon Güvenliği',
          cue: 'Turnike ve yürüyen merdiven yanındaki koyu üniformalı görevliler en yakın istasyon tuvaletini bilir.',
        },
        {
          role: 'Bilet / Gişe Görevlileri',
          cue: 'Biletmatik görevlileri, vapur iskelesi gişeleri ve İETT hareket amirleri.',
        },
        {
          role: 'Cami Görevlisi',
          cue: 'Cami girişi veya şadırvan çevresinde bulunur; namaz saatleri dışında kapı kilitliyse yardımcı olur.',
        },
        {
          role: 'Benzinlik Çalışanları',
          cue: 'Pompa görevlileri veya market kasası müşteri tuvaletini açabilir.',
        },
        {
          role: 'Mahalle Esnafı',
          cue: 'Çay ocakları, fırınlar ve köşe marketleri en yakın umumi tuvaleti kolayca tarif eder.',
        },
      ],
      checkerTitle: 'İstasyon Tuvalet Kontrolü',
      checkerHint:
        'İstasyonlardaki onaylı İBB tuvaleti durumunu çevrimdışı görmek için bir hat seçin.',
      transitLineLabel: 'Toplu Taşıma Hattı',
      selectTransitLine: 'Hat Seçin',
      available: 'Mevcut',
      unavailable: 'Mevcut Değil / Listelenmemiş',
    },
  },
};
