import { useEffect, useState } from "react";
import { Slot, useRouter, useSegments } from "expo-router";
import * as SecureStore from "expo-secure-store";
import { TOKEN_KEY } from "@/api/client";
import "../global.css";

export default function RootLayout() {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean | null>(null);
  const router = useRouter();
  const segments = useSegments();

  useEffect(() => {
    SecureStore.getItemAsync(TOKEN_KEY).then((token) => {
      setIsAuthenticated(!!token);
    });
  }, []);

  useEffect(() => {
    if (isAuthenticated === null) return;

    const inAuthGroup = segments[0] === "(auth)";

    if (!isAuthenticated && !inAuthGroup) {
      router.replace("/(auth)/login");
    } else if (isAuthenticated && inAuthGroup) {
      router.replace("/(app)");
    }
  }, [isAuthenticated, segments]);

  // Attend que le check du token soit fait avant de rendre quoi que ce soit
  if (isAuthenticated === null) return null;

  return <Slot />;
}
