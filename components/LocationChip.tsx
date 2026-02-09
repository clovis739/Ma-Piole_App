import { MapPin } from 'lucide-react-native';
import React from 'react';
import { Text, View } from 'react-native';

export default function LocationChip() {
  return (
    <View className="flex-row items-center mb-4">
      <View 
        className="flex-row items-center px-3 py-2 rounded-full"
        style={{ backgroundColor: '#E6F0FF' }}
      >
        <MapPin size={14} style={{ color: '#0044EA' }} />
        <Text className="ml-1 text-sm font-medium" style={{ color: '#0044EA' }}>Douala Center • 5km</Text>
      </View>
    </View>
  );
}
