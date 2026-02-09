import React from 'react';
import { Animated, Text } from 'react-native';

interface WishlistSummaryProps {
  count: number;
  fadeAnim: Animated.Value;
  scaleAnim: Animated.Value;
}

export default function WishlistSummary({ count, fadeAnim, scaleAnim }: WishlistSummaryProps) {
  return (
    <Animated.View 
      className="p-4 mx-4 mt-4 mb-4 bg-white shadow-sm rounded-xl"
      style={{
        opacity: fadeAnim,
        transform: [{ scale: scaleAnim }]
      }}
    >
      <Text className="mb-2 text-lg font-semibold text-gray-900">
        {count} Saved Rentals
      </Text>
      <Text className="text-gray-600">
        Your shortlisted properties for long-term rental in Cameroon
      </Text>
    </Animated.View>
  );
}
