import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from 'react';
import { storage } from '@/utils/storage';

export interface UserInfo {
  id: string;
  name: string;
}

interface AppState {
  user: UserInfo | null;
  globalLoading: boolean;
}

interface AppContextValue extends AppState {
  setUser: (user: UserInfo | null) => void;
  setGlobalLoading: (loading: boolean) => void;
  logout: () => void;
}

const AppContext = createContext<AppContextValue | null>(null);

const USER_KEY = 'user';

export function AppProvider({ children }: { children: ReactNode }) {
  const [user, setUserState] = useState<UserInfo | null>(() => storage.get<UserInfo>(USER_KEY));
  const [globalLoading, setGlobalLoading] = useState(false);

  const setUser = useCallback((next: UserInfo | null) => {
    setUserState(next);
    if (next) {
      storage.set(USER_KEY, next);
    } else {
      storage.remove(USER_KEY);
    }
  }, []);

  const logout = useCallback(() => {
    setUser(null);
    storage.remove('token');
  }, [setUser]);

  const value = useMemo<AppContextValue>(
    () => ({
      user,
      globalLoading,
      setUser,
      setGlobalLoading,
      logout,
    }),
    [user, globalLoading, setUser, logout],
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useAppContext() {
  const ctx = useContext(AppContext);
  if (!ctx) {
    throw new Error('useAppContext must be used within AppProvider');
  }
  return ctx;
}
