import type { User } from "@/types/user";

export type LoginResponse = {
  accessToken?: string;
  user?: User;
  [key: string]: any;
};

export type RefreshResponse = {
  accessToken?: string;
  refreshToken?: string;
  [key: string]: any;
};

export type RegisterDTO = {
  name: string;
  email: string;
  password: string;
  phone?: string;
  role?: string;
};
