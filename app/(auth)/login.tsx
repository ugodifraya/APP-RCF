import { useState } from "react";
import {
  ActivityIndicator,
  Alert,
  KeyboardAvoidingView,
  Platform,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { useRouter } from "expo-router";
import { useAuth } from "@/hooks/useAuth";

export default function LoginScreen() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const { login, loading, error } = useAuth();
  const router = useRouter();

  const handleLogin = async () => {
    if (!email.trim() || !password.trim()) {
      Alert.alert("Champs requis", "Veuillez remplir l'email et le mot de passe.");
      return;
    }
    try {
      await login({ email: email.trim(), password });
      router.replace("/(app)");
    } catch {
      // error already set in useAuth
    }
  };

  return (
    <KeyboardAvoidingView
      className="flex-1 bg-rcf-blue"
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      <View className="flex-1 justify-center px-8">
        {/* En-tête */}
        <View className="items-center mb-12">
          <Text className="text-white text-5xl font-bold tracking-widest">
            RCF
          </Text>
          <Text className="text-rcf-gold text-lg mt-2 tracking-wide">
            Team Manager
          </Text>
        </View>

        {/* Carte formulaire */}
        <View className="bg-white rounded-2xl p-6 shadow-lg">
          <Text className="text-rcf-blue text-2xl font-bold mb-6 text-center">
            Connexion
          </Text>

          {error ? (
            <View className="bg-red-50 border border-red-200 rounded-lg p-3 mb-4">
              <Text className="text-red-600 text-sm text-center">{error}</Text>
            </View>
          ) : null}

          <View className="mb-4">
            <Text className="text-gray-600 text-sm font-medium mb-1">
              Email
            </Text>
            <TextInput
              className="border border-gray-300 rounded-lg px-4 py-3 text-gray-900 bg-gray-50"
              placeholder="vous@exemple.com"
              placeholderTextColor="#9ca3af"
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
              autoCapitalize="none"
              autoCorrect={false}
              editable={!loading}
            />
          </View>

          <View className="mb-6">
            <Text className="text-gray-600 text-sm font-medium mb-1">
              Mot de passe
            </Text>
            <TextInput
              className="border border-gray-300 rounded-lg px-4 py-3 text-gray-900 bg-gray-50"
              placeholder="••••••••"
              placeholderTextColor="#9ca3af"
              value={password}
              onChangeText={setPassword}
              secureTextEntry
              editable={!loading}
            />
          </View>

          <TouchableOpacity
            className={`bg-rcf-blue rounded-lg py-4 items-center ${loading ? "opacity-60" : ""}`}
            onPress={handleLogin}
            disabled={loading}
            activeOpacity={0.8}
          >
            {loading ? (
              <ActivityIndicator color="#ffffff" />
            ) : (
              <Text className="text-white font-bold text-base">
                Se connecter
              </Text>
            )}
          </TouchableOpacity>
        </View>
      </View>
    </KeyboardAvoidingView>
  );
}
