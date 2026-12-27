import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import * as Location from 'expo-location';
import { AppState } from 'react-native';
import { router } from 'expo-router';
import {
  addConfirmation,
  getAllConfirmations,
  getAllReviews,
  getAllToiletsWithTrust,
  getAllUsers,
  getCurrentUser,
  getSavedLanguage,
  incrementToiletDirectionClicks,
  initDatabase,
  insertToilet,
  saveLanguageSetting,
  updateToilet,
  updateUserDisplayName,
  upsertReview,
} from '../db/database';
import { DEFAULT_CURRENT_USER_ID } from '../db/seed';
import {
  Language,
  TRANSLATIONS,
  TranslationDictionary,
} from '../constants/translations';
import {
  Confirmation,
  Review,
  ToiletFormInput,
  ToiletWithTrust,
  User,
} from '../types';
import { ToiletFilters } from '../components/FilterBar';
import { openToiletDirections, UserCoordinates } from '../utils/location';
import { isToiletOpenNow } from '../utils/openingHours';

const INITIAL_FILTERS: ToiletFilters = {
  freeOnly: false,
  accessibleOnly: false,
  openNowOnly: false,
};

interface AppContextValue {
  toilets: ToiletWithTrust[];
  filteredToilets: ToiletWithTrust[];
  reviews: Review[];
  confirmations: Confirmation[];
  users: User[];
  currentUser: User;
  isLoading: boolean;
  isOffline: boolean;
  language: Language;
  setLanguage: (lang: Language) => void;
  t: TranslationDictionary;
  userLocation: UserCoordinates | null;
  locationPermissionDenied: boolean;
  filters: ToiletFilters;
  toggleFilter: (key: keyof ToiletFilters) => void;
  resetFilters: () => void;
  selectedToiletId: string | null;
  setSelectedToiletId: (id: string | null) => void;
  toastMessage: string | null;
  showToast: (message: string) => void;
  requestLocationPermission: () => Promise<boolean>;
  requestUserLocation: () => Promise<UserCoordinates | null>;
  refreshData: () => Promise<void>;
  addToilet: (input: ToiletFormInput) => Promise<string>;
  editToilet: (id: string, input: ToiletFormInput) => Promise<void>;
  saveReview: (toiletId: string, rating: number, comment?: string) => Promise<void>;
  confirmToilet: (toiletId: string) => Promise<void>;
  updateDisplayName: (displayName: string) => Promise<void>;
  openDirectionsForToilet: (
    toilet: Pick<ToiletWithTrust, 'id' | 'latitude' | 'longitude' | 'name'>
  ) => Promise<void>;
  openExternalDirectionsForToilet: (
    toilet: Pick<ToiletWithTrust, 'id' | 'latitude' | 'longitude' | 'name'>
  ) => Promise<void>;
  syncUserLocation: (coords: UserCoordinates) => void;
  pendingNearMeActivation: boolean;
  setPendingNearMeActivation: (active: boolean) => void;
}

const AppContext = createContext<AppContextValue | undefined>(undefined);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [toilets, setToilets] = useState<ToiletWithTrust[]>([]);
  const [reviews, setReviews] = useState<Review[]>([]);
  const [confirmations, setConfirmations] = useState<Confirmation[]>([]);
  const [users, setUsers] = useState<User[]>([]);
  const [currentUser, setCurrentUser] = useState<User>({
    id: DEFAULT_CURRENT_USER_ID,
    displayName: 'Istanbul Explorer',
  });
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [isOffline, setIsOffline] = useState<boolean>(false);
  const [language, setLanguageState] = useState<Language>('en');
  const [userLocation, setUserLocation] = useState<UserCoordinates | null>(null);

  const setLanguage = useCallback((lang: Language) => {
    setLanguageState(lang);
    void saveLanguageSetting(lang);
  }, []);
  const [locationPermissionDenied, setLocationPermissionDenied] =
    useState<boolean>(false);

  // Shared filter state across Map and List tabs
  const [filters, setFilters] = useState<ToiletFilters>(INITIAL_FILTERS);

  const [selectedToiletId, setSelectedToiletId] = useState<string | null>(null);
  const [pendingNearMeActivation, setPendingNearMeActivation] =
    useState<boolean>(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const toastTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const toggleFilter = useCallback((key: keyof ToiletFilters) => {
    setFilters((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  }, []);

  const resetFilters = useCallback(() => {
    setFilters(INITIAL_FILTERS);
  }, []);

  const filteredToilets = useMemo(() => {
    return toilets.filter((toilet) => {
      if (filters.freeOnly && !toilet.isFree) {
        return false;
      }
      if (filters.accessibleOnly && !toilet.types.accessible) {
        return false;
      }
      if (filters.openNowOnly && !isToiletOpenNow(toilet.openingHours)) {
        return false;
      }
      return true;
    });
  }, [toilets, filters]);

  const showToast = useCallback((message: string) => {
    if (toastTimerRef.current) {
      clearTimeout(toastTimerRef.current);
    }
    setToastMessage(message);
    toastTimerRef.current = setTimeout(() => {
      setToastMessage(null);
      toastTimerRef.current = null;
    }, 3000);
  }, []);

  useEffect(() => {
    let active = true;

    async function checkConnectivity() {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 3500);
      try {
        await fetch('https://clients3.google.com/generate_204', {
          method: 'HEAD',
          signal: controller.signal,
        });
        if (active) setIsOffline(false);
      } catch {
        if (active) setIsOffline(true);
      } finally {
        clearTimeout(timeoutId);
      }
    }

    void checkConnectivity();
    const sub = AppState.addEventListener('change', (nextState) => {
      if (nextState === 'active') {
        void checkConnectivity();
      }
    });

    return () => {
      active = false;
      sub.remove();
    };
  }, []);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) {
        clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  const requestLocationPermission = useCallback(async (): Promise<boolean> => {
    try {
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') {
        setLocationPermissionDenied(true);
        return false;
      }
      setLocationPermissionDenied(false);
      return true;
    } catch {
      return false;
    }
  }, []);

  const requestUserLocation = useCallback(async (): Promise<UserCoordinates | null> => {
    try {
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') {
        setLocationPermissionDenied(true);
        return null;
      }

      setLocationPermissionDenied(false);
      const position = await Location.getCurrentPositionAsync({
        accuracy: Location.Accuracy.Balanced,
      });

      const coords: UserCoordinates = {
        latitude: position.coords.latitude,
        longitude: position.coords.longitude,
      };
      setUserLocation(coords);
      return coords;
    } catch {
      return null;
    }
  }, []);

  const refreshData = useCallback(async () => {
    const [
      loadedToilets,
      loadedReviews,
      loadedConfirmations,
      loadedUsers,
      loadedCurrentUser,
    ] = await Promise.all([
      getAllToiletsWithTrust(),
      getAllReviews(),
      getAllConfirmations(),
      getAllUsers(),
      getCurrentUser(),
    ]);

    setToilets(loadedToilets);
    setReviews(loadedReviews);
    setConfirmations(loadedConfirmations);
    setUsers(loadedUsers);
    setCurrentUser(loadedCurrentUser);
  }, []);

  useEffect(() => {
    async function setup() {
      try {
        await initDatabase();
        const savedLang = await getSavedLanguage();
        setLanguageState(savedLang);
        await refreshData();
        const { status } = await Location.getForegroundPermissionsAsync();
        if (status === 'granted') {
          setLocationPermissionDenied(false);
          void Location.getCurrentPositionAsync({
            accuracy: Location.Accuracy.Balanced,
          })
            .then((position) => {
              setUserLocation({
                latitude: position.coords.latitude,
                longitude: position.coords.longitude,
              });
            })
            .catch(() => {});
        }
      } catch (error) {
        console.error('Failed to initialize app data:', error);
      } finally {
        setIsLoading(false);
      }
    }
    setup();
  }, [refreshData]);

  const addToilet = useCallback(
    async (input: ToiletFormInput): Promise<string> => {
      const newId = await insertToilet(input, currentUser.id);
      await refreshData();
      return newId;
    },
    [currentUser.id, refreshData]
  );

  const editToilet = useCallback(
    async (id: string, input: ToiletFormInput): Promise<void> => {
      await updateToilet(id, input);
      await refreshData();
    },
    [refreshData]
  );

  const saveReview = useCallback(
    async (toiletId: string, rating: number, comment?: string): Promise<void> => {
      await upsertReview(toiletId, currentUser.id, rating, comment);
      await refreshData();
    },
    [currentUser.id, refreshData]
  );

  const confirmToilet = useCallback(
    async (toiletId: string): Promise<void> => {
      await addConfirmation(toiletId, currentUser.id);
      await refreshData();
    },
    [currentUser.id, refreshData]
  );

  const updateDisplayName = useCallback(
    async (displayName: string): Promise<void> => {
      await updateUserDisplayName(currentUser.id, displayName);
      await refreshData();
    },
    [currentUser.id, refreshData]
  );

  const openDirectionsForToilet = useCallback(
    async (
      toilet: Pick<ToiletWithTrust, 'id' | 'latitude' | 'longitude' | 'name'>
    ): Promise<void> => {
      try {
        await incrementToiletDirectionClicks(toilet.id);
        await refreshData();
      } catch {
        // Non-blocking: still launch in-app navigation if click tracking fails
      }
      router.push(`/navigation/${toilet.id}`);
    },
    [refreshData]
  );

  const openExternalDirectionsForToilet = useCallback(
    async (
      toilet: Pick<ToiletWithTrust, 'id' | 'latitude' | 'longitude' | 'name'>
    ): Promise<void> => {
      await openToiletDirections(
        toilet.latitude,
        toilet.longitude,
        toilet.name,
        language
      );
    },
    [language]
  );

  const syncUserLocation = useCallback((coords: UserCoordinates) => {
    setUserLocation(coords);
    setLocationPermissionDenied(false);
  }, []);

  return (
    <AppContext.Provider
      value={{
        toilets,
        filteredToilets,
        reviews,
        confirmations,
        users,
        currentUser,
        isLoading,
        isOffline,
        language,
        setLanguage,
        t: TRANSLATIONS[language],
        userLocation,
        locationPermissionDenied,
        filters,
        toggleFilter,
        resetFilters,
        selectedToiletId,
        setSelectedToiletId,
        toastMessage,
        showToast,
        requestLocationPermission,
        requestUserLocation,
        refreshData,
        addToilet,
        editToilet,
        saveReview,
        confirmToilet,
        updateDisplayName,
        openDirectionsForToilet,
        openExternalDirectionsForToilet,
        syncUserLocation,
        pendingNearMeActivation,
        setPendingNearMeActivation,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useAppContext(): AppContextValue {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useAppContext must be used inside an AppProvider');
  }
  return context;
}
