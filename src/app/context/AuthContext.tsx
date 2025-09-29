// ...existing code...
"use client";
import React, { createContext, useContext, useEffect, useState } from "react";
import type { User } from "@/types/user";
import type { RegisterDTO } from "@/types/auth";
import api, { setAuthToken } from "@/services/api";
import {
  loginApi,
  refreshApi,
  logoutApi,
  registerApi,
  meApi,
} from "@/services/auth";

type AuthContextType = {
  user: User | null;
  loading: boolean;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<User | null>;
  logout: () => Promise<void>;
  register: (data: RegisterDTO) => Promise<User | null>;
  refresh: () => Promise<User | null>;
  setUser: (u: User | null) => void;
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    let mounted = true;
    (async () => {
      try {
        // Try refresh first (backend uses refresh cookie)
        await refreshApi();
        // Then fetch current user via meApi
        const current = await meApi();
        if (!mounted) return;
        setUser(current);
      } catch {
        if (!mounted) return;
        setUser(null);
      } finally {
        if (!mounted) return;
        setLoading(false);
      }
    })();
    return () => {
      mounted = false;
    };
  }, []);

  const login = async (email: string, password: string) => {
    setLoading(true);
    try {
      const res = await loginApi(email, password);
      let current: User | null = null;
      if (res?.user) current = res.user as User;
      else current = await meApi();
      setUser(current);
      return current;
    } finally {
      setLoading(false);
    }
  };

  const logout = async () => {
    setLoading(true);
    try {
      await logoutApi();
    } finally {
      setAuthToken(null);
      setUser(null);
      setLoading(false);
    }
  };

  const register = async (data: RegisterDTO) => {
    setLoading(true);
    try {
      const res = await registerApi(data);
      const created = (res as any)?.user ?? null;
      return created as User | null;
    } finally {
      setLoading(false);
    }
  };

  const refresh = async () => {
    setLoading(true);
    try {
      const res = await refreshApi();
      if (res?.accessToken) {
        const current = await meApi();
        setUser(current);
        return current;
      }
      setUser(null);
      return null;
    } catch {
      setUser(null);
      return null;
    } finally {
      setLoading(false);
    }
  };

  const value: AuthContextType = {
    user,
    loading,
    isAuthenticated: Boolean(user),
    login,
    logout,
    register,
    refresh,
    setUser,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export function useAuthContext(): AuthContextType {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuthContext must be used within AuthProvider");
  return ctx;
}
