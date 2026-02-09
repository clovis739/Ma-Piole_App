import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import { User } from 'lucide-react-native';
import HeaderWrapper from '../HeaderWrapper';
import { useAuth } from '@/hooks/useAuth';
import { responsive } from '@/utils/responsive';

export default function HomeHeader() {
  const { user } = useAuth();

  return (
    <HeaderWrapper>
      <View className="flex-row items-center justify-between w-full">
        <View className="flex-col justify-center">
          <Text
            className="text-base font-medium"
            style={{ color: "#889099", fontSize: responsive.fontSize.base }}>
            Good morning
          </Text>
          <Text 
            className="text-2xl font-bold" 
            style={{ 
              color: "#121212", 
              fontSize: responsive.fontSize['2xl'] 
            }}
          >
            {user?.name || 'Guest'}
          </Text>
        </View>
        <TouchableOpacity className="p-2 rounded-full">
          <User size={responsive.fontSize.lg} color="#889099" />
        </TouchableOpacity>
      </View>
    </HeaderWrapper>
  );
}
