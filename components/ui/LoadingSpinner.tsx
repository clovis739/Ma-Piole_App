import React from 'react';
import { ActivityIndicator, View, Text } from 'react-native';
import { responsive } from '@/utils/responsive';

interface LoadingSpinnerProps {
  size?: 'small' | 'large';
  color?: string;
  message?: string;
  fullScreen?: boolean;
}

export default function LoadingSpinner({
  size = 'large',
  color = '#0044EA',
  message,
  fullScreen = false,
}: LoadingSpinnerProps) {
  const content = (
    <View className={`items-center justify-center ${fullScreen ? 'flex-1' : 'py-4'}`}>
      <ActivityIndicator size={size} color={color} />
      {message && (
        <Text 
          className="mt-2 text-gray-600 text-center"
          style={{ fontSize: responsive.fontSize.sm }}
        >
          {message}
        </Text>
      )}
    </View>
  );

  return content;
}
