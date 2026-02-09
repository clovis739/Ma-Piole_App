import { router } from "expo-router";
import React from "react";
import { Text, TouchableOpacity, View } from "react-native";

export default function BrowseAllSection() {
  return (
    <View className="items-center mb-8">
      <Text className="mb-4 text-base text-center text-gray-600">
        Didn&apos;t find what you&apos;re looking for?
      </Text>
      <TouchableOpacity
        className="px-8 py-4 border-2 rounded-xl"
        style={{ borderColor: "#0044EA" }}
        onPress={() => {
          // Navigate to the properties list screen
          router.push("/(modals)/properties-list");
        }}>
        <Text className="text-lg font-semibold" style={{ color: "#0044EA" }}>
          Browse All Properties
        </Text>
      </TouchableOpacity>
    </View>
  );
}
