import React from 'react';
import { View, Text } from 'react-native';
import PropertyList from '../PropertyList';
import { useProperties } from '@/hooks/useProperties';

export default function NewArrivalsProperties() {
  const { 
    properties, 
    loading, 
    error, 
    refetch 
  } = useProperties({ listingType: 'RENT' }, 3);

  return (
    <PropertyList
      title="New Arrivals"
      properties={properties.slice(0, 3)}
      loading={loading}
      error={error}
      onRetry={refetch}
      horizontal={true}
      showMoreButton={true}
      extraComponent={(item) => (
        <View className="absolute px-2 py-1 rounded-md top-3 left-3 bg-green-500">
          <Text className="text-xs font-medium text-white">
            {item.id === '1' ? 'Added today' : 
             item.id === '2' ? 'Added yesterday' : '2 days ago'}
          </Text>
        </View>
      )}
    />
  );
}
