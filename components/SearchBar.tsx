import { Calendar, Home, LocationEdit, Search } from "lucide-react-native";
import React from "react";
import { Text, TextInput, TouchableOpacity, View } from "react-native";

export default function SearchBar() {
  return (
    <View className="p-4 mb-6 bg-gray-100 rounded-lg">
      <View className="flex-row items-center mt-2">
        <TextInput
          className="flex-1 w-full h-12 p-2 bg-white border border-gray-300 rounded-lg font-proxima-light"
          placeholder="Search for areas, neighborhoods or property types..."
          placeholderTextColor="#9CA3AF"
          numberOfLines={1}
        />
        <TouchableOpacity
          className="flex flex-row items-center justify-center h-12 p-2 ml-2 rounded-lg"
          style={{ backgroundColor: "#0044EA" }}>
          <Search size={24} color="#fff" />
        </TouchableOpacity>
      </View>

      {/* Quick Search Options */}
      <View className="flex-row gap-2 mt-3">
        <TouchableOpacity
          className="flex-row items-center px-3 py-2 bg-white border border-gray-200 rounded-full"
          onPress={() => {
            // TODO: Implement dropdown logic (e.g., open a modal or action sheet)
          }}>
          <LocationEdit size={16} color="#666" />
          <Text className="ml-2 text-sm text-gray-600 font-proxima-light">
            Location
          </Text>
          <Text className="ml-1 text-xs text-gray-500 font-proxima-light">
            ▼
          </Text>
        </TouchableOpacity>
        <TouchableOpacity className="flex-row items-center px-3 py-2 bg-white border border-gray-200 rounded-full">
          <Calendar size={16} color="#666" />
          <Text className="ml-2 text-sm text-gray-600 font-proxima-light">
            Move-in Date
          </Text>
        </TouchableOpacity>
        <TouchableOpacity className="flex-row items-center px-3 py-2 bg-white border border-gray-200 rounded-full">
          <Home size={16} color="#666" />
          <Text className="ml-2 text-sm text-gray-600 font-proxima-light">
            Bedrooms
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}
