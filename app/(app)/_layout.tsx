import { Tabs } from "expo-router";

// Icônes de base sans dépendance externe — à remplacer par @expo/vector-icons si besoin
export default function AppLayout() {
  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: "#1e3a5f",
        tabBarInactiveTintColor: "#9ca3af",
        tabBarStyle: {
          borderTopColor: "#e5e7eb",
        },
        headerStyle: { backgroundColor: "#1e3a5f" },
        headerTintColor: "#ffffff",
        headerTitleStyle: { fontWeight: "bold" },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{ title: "Accueil", tabBarLabel: "Accueil" }}
      />
    </Tabs>
  );
}
