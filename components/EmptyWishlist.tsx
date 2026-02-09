import { Heart } from 'lucide-react-native';
import React from 'react';
import { Animated, Text, TouchableOpacity } from 'react-native';

interface EmptyWishlistProps {
  selectedCategory: string;
  fadeAnim: Animated.Value;
  scaleAnim: Animated.Value;
  onBrowsePress: () => void;
}

export default function EmptyWishlist({ 
  selectedCategory, 
  fadeAnim, 
  scaleAnim, 
  onBrowsePress 
}: EmptyWishlistProps) {
  return (
    <Animated.View 
      className="items-center justify-center flex-1 py-20"
      style={{
        opacity: fadeAnim,
        transform: [{ scale: scaleAnim }]
      }}
    >
      <Heart size={48} color="#E5E7EB" />
      <Text className="mt-4 mb-2 text-lg font-semibold text-gray-500">
        No rentals saved in {selectedCategory.toLowerCase()}
      </Text>
      <Text className="px-8 mb-6 text-center text-gray-400">
        Start browsing properties and save the ones you&apos;d like to rent long-term
      </Text>
      <TouchableOpacity 
                    className="px-6 py-3 rounded-lg"
            style={{ backgroundColor: '#0044EA' }}
        activeOpacity={0.8}
        onPress={onBrowsePress}
      >
        <Text className="font-medium text-white">Browse Rentals</Text>
      </TouchableOpacity>
    </Animated.View>
  );
}
