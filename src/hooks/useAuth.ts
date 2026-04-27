import { useState } from "react";
import * as SecureStore from "expo-secure-store";
import { authApi } from "@/api/auth";
import { TOKEN_KEY } from "@/api/client";
import type { LoginCredentials, User } from "@/types";

export function useAuth() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const login = async (credentials: LoginCredentials): Promise<User> => {
    setLoading(true);
    setError(null);
    try {
      const { data } = await authApi.login(credentials);
      await SecureStore.setItemAsync(TOKEN_KEY, data.token);
      return data.user;
    } catch (err: any) {
      const message = err.response?.data?.message ?? "Identifiants incorrects";
      setError(message);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const logout = async () => {
    await SecureStore.deleteItemAsync(TOKEN_KEY);
  };

  return { login, logout, loading, error };
}
