import React from "react";
import { Animated, ScrollView, Text, TouchableOpacity } from "react-native";

interface CategoryFilterProps {
  categories: string[];
  selectedCategory: string;
  onCategorySelect: (category: string) => void;
  fadeAnim: Animated.Value;
  slideAnim: Animated.Value;
}

export default function CategoryFilter({
  categories,
  selectedCategory,
  onCategorySelect,
  fadeAnim,
  slideAnim,
}: CategoryFilterProps) {
  return (
    <Animated.View
      className="mb-4"
      style={{
        opacity: fadeAnim,
        transform: [{ translateY: slideAnim }],
      }}>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        className="px-4"
        contentContainerStyle={{ paddingRight: 20 }}>
        {categories.map((category) => (
          <TouchableOpacity
            key={category}
            className={`px-4 py-2 rounded-full mr-2 border ${
              selectedCategory === category ? "" : "bg-white border-gray-300"
            }`}
            style={
              selectedCategory === category
                ? { backgroundColor: "#0044EA", borderColor: "#0044EA" }
                : {}
            }
            onPress={() => onCategorySelect(category)}
            activeOpacity={0.7}>
            <Text
              className={`text-sm font-medium ${
                selectedCategory === category ? "text-white" : "text-gray-700"
              }`}>
              {category}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </Animated.View>
  );
}
