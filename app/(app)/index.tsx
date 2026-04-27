import { Text, View } from "react-native";

export default function HomeScreen() {
  return (
    <View className="flex-1 items-center justify-center bg-white">
      <Text className="text-rcf-blue text-2xl font-bold">
        Bienvenue sur RCF Team Manager
      </Text>
      <Text className="text-gray-500 mt-2">
        Navigation vers les autres écrans à venir
      </Text>
    </View>
  );
}
