import { useProperties } from '@/hooks/useProperties';
import React from 'react';
import { Text, View } from 'react-native';
import PropertyList from '../PropertyList';

export default function RecentlyViewedProperties() {
  // Mock recently viewed properties - in real app, this would come from AsyncStorage or API
  const recentlyViewedIds = ['1', '2', '3']; // Example IDs
  const {
    properties,
    loading,
    error,
    refetch
  } = useProperties({}, 3);

  return (
    <PropertyList
      title="Recently Viewed"
      properties={properties.slice(0, 3)}
      loading={loading}
      error={error}
      onRetry={refetch}
      horizontal={true}
      showMoreButton={false}
      extraComponent={(item) => (
        <View className="absolute px-2 py-1 rounded-md top-3 left-3 bg-blue-500">
          <Text className="text-xs font-medium text-white">
            {item.id === '1' ? '2 hours ago' :
              item.id === '2' ? '1 day ago' : '3 days ago'}
          </Text>
        </View>
      )}
    />
  );
}
