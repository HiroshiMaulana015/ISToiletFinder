import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from 'react';
import {
  addConfirmation,
  getAllConfirmations,
  getAllReviews,
  getAllToiletsWithTrust,
  getAllUsers,
  getCurrentUser,
  initDatabase,
  insertToilet,
  updateToilet,
  updateUserDisplayName,
  upsertReview,
} from '../db/database';
import { DEFAULT_CURRENT_USER_ID } from '../db/seed';
import {
  Confirmation,
  Review,
  ToiletFormInput,
  ToiletWithTrust,
  User,
} from '../types';

interface AppContextValue {
  toilets: ToiletWithTrust[];
  reviews: Review[];
  confirmations: Confirmation[];
  users: User[];
  currentUser: User;
  isLoading: boolean;
  refreshData: () => Promise<void>;
  addToilet: (input: ToiletFormInput) => Promise<string>;
  editToilet: (id: string, input: ToiletFormInput) => Promise<void>;
  saveReview: (toiletId: string, rating: number, comment?: string) => Promise<void>;
  confirmToilet: (toiletId: string) => Promise<void>;
  updateDisplayName: (displayName: string) => Promise<void>;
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
        await refreshData();
      } catch (error) {
        console.error('Failed to initialize SQLite database:', error);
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

  return (
    <AppContext.Provider
      value={{
        toilets,
        reviews,
        confirmations,
        users,
        currentUser,
        isLoading,
        refreshData,
        addToilet,
        editToilet,
        saveReview,
        confirmToilet,
        updateDisplayName,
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
