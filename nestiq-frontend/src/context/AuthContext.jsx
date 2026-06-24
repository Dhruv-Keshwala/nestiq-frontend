/**
 * NESTIQ — Auth Context
 *
 * Holds the current user + token in memory and localStorage, and
 * exposes login/register/logout so any component can call
 * `useAuth()` instead of touching the API client or localStorage directly.
 */

import { useEffect, useState, useCallback } from "react";
import { api } from "../api/client";
import { AuthContext } from "./auth-context";

const TOKEN_KEY = "nestiq_token";
const USER_KEY = "nestiq_user";

export function AuthProvider({ children }) {
  const [token, setToken] = useState(() => localStorage.getItem(TOKEN_KEY));
  const [user, setUser] = useState(() => {
    const stored = localStorage.getItem(USER_KEY);
    return stored ? JSON.parse(stored) : null;
  });
  // Starts true so ProtectedRoute doesn't redirect before we've
  // verified an existing token against the backend.
  const [isLoading, setIsLoading] = useState(true);

  const persist = useCallback((nextToken, nextUser) => {
    setToken(nextToken);
    setUser(nextUser);
    if (nextToken) {
      localStorage.setItem(TOKEN_KEY, nextToken);
      localStorage.setItem(USER_KEY, JSON.stringify(nextUser));
    } else {
      localStorage.removeItem(TOKEN_KEY);
      localStorage.removeItem(USER_KEY);
    }
  }, []);

  // On first load, if a token exists, verify it's still valid by
  // calling /me — handles expired/revoked tokens left over from a
  // previous session.
  useEffect(() => {
    let cancelled = false;
    async function verify() {
      const storedToken = localStorage.getItem(TOKEN_KEY);
      if (!storedToken) {
        setIsLoading(false);
        return;
      }
      try {
        const data = await api.me(storedToken);
        if (!cancelled) {
          setUser(data.user);
          setToken(storedToken);
        }
      } catch {
        if (!cancelled) persist(null, null);
      } finally {
        if (!cancelled) setIsLoading(false);
      }
    }
    verify();
    return () => {
      cancelled = true;
    };
  }, [persist]);

  const register = useCallback(
    async (payload) => {
      const data = await api.register(payload);
      persist(data.token, data.user);
      return data;
    },
    [persist]
  );

  const login = useCallback(
    async (payload) => {
      const data = await api.login(payload);
      persist(data.token, data.user);
      return data;
    },
    [persist]
  );

  const logout = useCallback(async () => {
    try {
      if (token) await api.logout(token);
    } catch {
      // Even if the network call fails, clear the local session —
      // the user clicked logout and expects to be logged out.
    }
    persist(null, null);
  }, [token, persist]);

  const value = { user, token, isLoading, isAuthenticated: !!token, register, login, logout };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
