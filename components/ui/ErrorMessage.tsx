import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { AlertCircle, RefreshCw } from 'lucide-react-native';
import { responsive } from '@/utils/responsive';

interface ErrorMessageProps {
  message: string;
  onRetry?: () => void;
  retryText?: string;
  fullScreen?: boolean;
}

export default function ErrorMessage({
  message,
  onRetry,
  retryText = 'Try Again',
  fullScreen = false,
}: ErrorMessageProps) {
  const content = (
    <View className={`items-center justify-center ${fullScreen ? 'flex-1 px-6' : 'py-4'}`}>
      <AlertCircle size={responsive.fontSize['3xl']} color="#EF4444" />
      <Text 
        className="mt-3 text-center text-gray-700"
        style={{ fontSize: responsive.fontSize.base }}
      >
        {message}
      </Text>
      {onRetry && (
        <TouchableOpacity
          className="mt-4 flex-row items-center px-4 py-2 bg-blue-500 rounded-lg"
          onPress={onRetry}
        >
          <RefreshCw size={responsive.fontSize.base} color="white" />
          <Text className="ml-2 text-white font-medium">{retryText}</Text>
        </TouchableOpacity>
      )}
    </View>
  );

  return content;
}
