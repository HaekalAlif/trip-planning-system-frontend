"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { loginApi, meApi } from "@/services/auth";
import { useAuthContext } from "@/context/AuthContext";
import type { LoginResponse } from "@/types/auth";
import type { User } from "@/types/user";

export function useLogin() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();
  const { setUser } = useAuthContext();

  const login = async (email: string, password: string) => {
    setLoading(true);
    setError(null);
    try {
      const res: LoginResponse = await loginApi(email, password);
      // backend may return user in response; otherwise call meApi
      const current: User | null = (res?.user as User) ?? (await meApi());
      if (current) setUser(current);
      // route by role
      if (current?.role === "driver") router.push("/driver");
      else router.push("/admin");
      return current;
    } catch (err: any) {
      setError(err?.response?.data?.message || err?.message || "Login failed");
      throw err;
    } finally {
      setLoading(false);
    }
  };

  return { login, loading, error };
}
