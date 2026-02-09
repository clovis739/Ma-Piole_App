import {
  CreditCard,
  Footprints,
  Home,
  Shield,
  Star,
  Zap,
} from "lucide-react-native";
import React from "react";
import { ScrollView, Text, TouchableOpacity, View } from "react-native";

interface Filter {
  id: string;
  label: string;
  icon?: string;
  active: boolean;
}

interface QuickFiltersProps {
  filters: Filter[];
  activeFilters: string[];
  onFilterToggle: (filterId: string) => void;
}

export default function QuickFilters({
  filters,
  activeFilters,
  onFilterToggle,
}: QuickFiltersProps) {
  const renderIcon = (iconName: string | undefined, isActive: boolean) => {
    const iconColor = isActive ? "#fff" : "#374151";
    switch (iconName) {
      case "Home":
        return <Home size={16} color={iconColor} />;
      case "CreditCard":
        return <CreditCard size={16} color={iconColor} />;
      case "Zap":
        return <Zap size={16} color={iconColor} />;
      case "Shield":
        return <Shield size={16} color={iconColor} />;
      case "Star":
        return <Star size={16} color={iconColor} />;
      case "Footprints":
        return <Footprints size={16} color={iconColor} />;
      default:
        return null;
    }
  };

  return (
    <View className="mb-6">
      <Text className="mb-3 text-lg text-gray-600 font-proxima-light">
        Filter by
      </Text>
      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        <View className="flex-row items-center">
          {filters.map((filter) => (
            <TouchableOpacity
              key={filter.id}
              className={`px-3 py-2 rounded-full border mr-2 flex-row items-center ${
                activeFilters.includes(filter.id)
                  ? "border-blue-600"
                  : "bg-white border-gray-300"
              }`}
              style={
                activeFilters.includes(filter.id)
                  ? { backgroundColor: "#0044EA" }
                  : {}
              }
              onPress={() => onFilterToggle(filter.id)}>
              {filter.icon && (
                <View className="mr-2">
                  {renderIcon(filter.icon, activeFilters.includes(filter.id))}
                </View>
              )}
              <Text
                className={`text-sm font-proxima-normal ${
                  activeFilters.includes(filter.id)
                    ? "text-white"
                    : "text-gray-700"
                }`}>
                {filter.label}
              </Text>
            </TouchableOpacity>
          ))}

          <TouchableOpacity
            className="px-4 py-2 ml-2 bg-white border-2 rounded-full"
            style={{ borderColor: "#0044EA" }}>
            <Text
              className="text-sm font-proxima-light"
              style={{ color: "#0044EA" }}>
              More filters
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  );
}
