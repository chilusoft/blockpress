import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { apiFetch, setAccessToken, getAccessToken } from '../api/client';

export type AuthUser = {
  email: string;
  name: string;
  is_staff: boolean;
  is_superuser: boolean;
};

type AuthContextValue = {
  user: AuthUser | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
};

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!getAccessToken()) {
      setLoading(false);
      return;
    }
    apiFetch<AuthUser>('/auth/me/')
      .then(setUser)
      .catch(() => setAccessToken(null))
      .finally(() => setLoading(false));
  }, []);

  const value = useMemo<AuthContextValue>(() => ({
    user,
    loading,
    login: async (email, password) => {
      const res = await apiFetch<AuthUser & { access: string }>('/auth/login/', {
        method: 'POST',
        body: JSON.stringify({ email, password }),
      });
      setAccessToken(res.access);
      setUser({
        email: res.email,
        name: res.name,
        is_staff: res.is_staff,
        is_superuser: res.is_superuser,
      });
    },
    logout: () => {
      setAccessToken(null);
      setUser(null);
    },
  }), [user, loading]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
