import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import { APP_PASSWORD, INIT_FLAG_KEY, SESSION_KEY } from './constants';
import { STORAGE_KEY } from '../store/defaultData';
import { createFreshData } from '../store/freshData';

interface AuthContextValue {
  isAuthenticated: boolean;
  login: (password: string, language: 'en' | 'uz') => { ok: boolean; error?: string };
  logout: () => void;
}

const AuthContext = createContext<AuthContextValue | null>(null);

function hasSession(): boolean {
  return sessionStorage.getItem(SESSION_KEY) === 'true';
}

function setSession(active: boolean) {
  if (active) sessionStorage.setItem(SESSION_KEY, 'true');
  else sessionStorage.removeItem(SESSION_KEY);
}

function isFirstTime(): boolean {
  return localStorage.getItem(INIT_FLAG_KEY) !== 'true';
}

function initializeFreshPlanner(language: 'en' | 'uz') {
  const fresh = createFreshData(language);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(fresh));
  localStorage.setItem(INIT_FLAG_KEY, 'true');
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [isAuthenticated, setIsAuthenticated] = useState(hasSession);

  const login = useCallback((password: string, language: 'en' | 'uz') => {
    if (password !== APP_PASSWORD) {
      return { ok: false, error: 'wrongPassword' };
    }

    if (isFirstTime()) {
      initializeFreshPlanner(language);
    }

    setSession(true);
    setIsAuthenticated(true);
    return { ok: true };
  }, []);

  const logout = useCallback(() => {
    setSession(false);
    setIsAuthenticated(false);
  }, []);

  const value = useMemo(
    () => ({ isAuthenticated, login, logout }),
    [isAuthenticated, login, logout]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
