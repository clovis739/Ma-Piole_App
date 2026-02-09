import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { Home, Search, Calendar, Heart } from 'lucide-react-native';
import { responsive } from '@/utils/responsive';

interface EmptyStateProps {
  type: 'properties' | 'visits' | 'wishlist' | 'search';
  title: string;
  description: string;
  actionText?: string;
  onAction?: () => void;
}

const icons = {
  properties: Home,
  visits: Calendar,
  wishlist: Heart,
  search: Search,
};

export default function EmptyState({
  type,
  title,
  description,
  actionText,
  onAction,
}: EmptyStateProps) {
  const Icon = icons[type];

  return (
    <View className="flex-1 items-center justify-center px-6 py-12">
      <Icon size={responsive.fontSize['4xl']} color="#D1D5DB" />
      <Text 
        className="mt-4 text-xl font-semibold text-gray-400 text-center"
        style={{ fontSize: responsive.fontSize.xl }}
      >
        {title}
      </Text>
      <Text 
        className="mt-2 text-center text-gray-500"
        style={{ fontSize: responsive.fontSize.base }}
      >
        {description}
      </Text>
      {actionText && onAction && (
        <TouchableOpacity
          className="mt-6 px-6 py-3 bg-blue-500 rounded-lg"
          onPress={onAction}
        >
          <Text className="font-medium text-white">{actionText}</Text>
        </TouchableOpacity>
      )}
    </View>
  );
}
