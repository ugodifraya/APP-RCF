import { apiClient } from "./client";
import type { AuthResponse, LoginCredentials, User } from "@/types";

export const authApi = {
  login: (credentials: LoginCredentials) =>
    apiClient.post<AuthResponse>("/auth/login", credentials),

  logout: () => apiClient.post("/auth/logout"),

  me: () => apiClient.get<User>("/auth/me"),
};
