import api, { setAuthToken } from "@/services/api";
import type { LoginResponse, RefreshResponse, RegisterDTO } from "@/types/auth";
import type { User } from "@/types/user";

/**
 * POST /auth/register
 * Untuk dipanggil oleh admin (backend membuat user dan mengembalikan user object).
 */
export async function registerApi(data: RegisterDTO): Promise<{ user: any }> {
  const { data: res } = await api.post("/auth/register", data);
  return res;
}

/**
 * POST /auth/login
 * Backend sets refresh cookie; response contains accessToken and user.
 * If backend returns accessToken, set it on global api instance.
 */
export async function loginApi(
  email: string,
  password: string
): Promise<LoginResponse> {
  const { data } = await api.post("/auth/login", { email, password });
  if (data?.accessToken) setAuthToken(data.accessToken);
  return data as LoginResponse;
}

/**
 * POST /auth/refresh
 * Uses cookie refresh token; returns new access token (and maybe refresh token).
 */
export async function refreshApi(): Promise<RefreshResponse> {
  const { data } = await api.post("/auth/refresh");
  if (data?.accessToken) setAuthToken(data.accessToken);
  return data as RefreshResponse;
}

/**
 * POST /auth/logout
 * Clears refresh cookie server-side and clears local Authorization header.
 */
export async function logoutApi(): Promise<void> {
  await api.post("/auth/logout");
  setAuthToken(null);
}

/**
 * GET /auth/me
 * Mengambil current user (mengandalkan cookie / accessToken yang sudah di-set)
 */
export async function meApi(): Promise<User | null> {
  try {
    const { data } = await api.get("/auth/me");
    return (data as User) ?? null;
  } catch {
    return null;
  }
}
