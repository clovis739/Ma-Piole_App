import React from 'react';
import { View } from 'react-native';
import PropertyList from '../PropertyList';
import { useProperties } from '@/hooks/useProperties';

export default function FeaturedProperties() {
  const { 
    properties, 
    loading, 
    error, 
    refetch,
    onLoadMore 
  } = useProperties({ listingType: 'RENT' }, 6);

  return (
    <PropertyList
      title="Featured Properties"
      properties={properties}
      loading={loading}
      error={error}
      onRetry={refetch}
      onLoadMore={onLoadMore}
      horizontal={true}
      showMoreButton={true}
      onMorePress={() => {
        // Navigate to all properties screen
        console.log('Navigate to all properties');
      }}
    />
  );
}
