import { Calendar, Share } from 'lucide-react-native';
import React from 'react';
import { Animated, Text, TouchableOpacity, View } from 'react-native';

interface QuickActionsProps {
  fadeAnim: Animated.Value;
  slideAnim: Animated.Value;
  onScheduleTours: () => void;
  onShareFavorites: () => void;
}

export default function QuickActions({ 
  fadeAnim, 
  slideAnim, 
  onScheduleTours, 
  onShareFavorites 
}: QuickActionsProps) {
  return (
    <Animated.View 
      className="mx-4 mt-6 mb-8"
      style={{
        opacity: fadeAnim,
        transform: [{ translateY: slideAnim }]
      }}
    >
      <View className="flex-row gap-3">
        <TouchableOpacity 
          className="flex-row items-center justify-center flex-1 p-4 bg-white shadow-sm rounded-xl"
          activeOpacity={0.7}
          onPress={onScheduleTours}
        >
          <Calendar size={18} color="#666" />
          <Text className="ml-2 font-medium text-gray-700">Schedule Tours</Text>
        </TouchableOpacity>
        <TouchableOpacity 
          className="flex-row items-center justify-center flex-1 p-4 bg-white shadow-sm rounded-xl"
          activeOpacity={0.7}
          onPress={onShareFavorites}
        >
          <Share size={18} color="#666" />
          <Text className="ml-2 font-medium text-gray-700">Share Favorites</Text>
        </TouchableOpacity>
      </View>
    </Animated.View>
  );
}
