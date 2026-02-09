import { Property } from '@/types/property';
import { isTablet, responsive } from '@/utils/responsive';
import { useRouter } from 'expo-router';
import { Car, Droplets, Fan, Heart, MapPin, Shield, Star, TreePine, Wifi, Zap } from 'lucide-react-native';
import React from 'react';
import { Dimensions, FlatList, Image, Text, TouchableOpacity, View } from 'react-native';
import ErrorMessage from './ui/ErrorMessage';
import LoadingSpinner from './ui/LoadingSpinner';

interface PropertyListProps {
  title: string;
  properties: Property[];
  loading?: boolean;
  error?: string | null;
  onRetry?: () => void;
  showMoreButton?: boolean;
  onMorePress?: () => void;
  extraComponent?: (item: Property) => React.ReactNode;
  onLoadMore?: () => void;
  hasMore?: boolean;
  horizontal?: boolean;
}

export default function PropertyList({
  title,
  properties = [],
  loading = false,
  error = null,
  onRetry,
  showMoreButton = true,
  onMorePress,
  extraComponent,
  onLoadMore,
  horizontal = true,
}: PropertyListProps) {
  const router = useRouter();
  const { width: screenWidth } = Dimensions.get('window');

  const formatCurrency = (value: number) => {
    if (typeof Intl !== 'undefined' && Intl.NumberFormat) {
      return new Intl.NumberFormat('fr-CM', {
        style: 'currency',
        currency: 'XAF',
        maximumFractionDigits: 0
      }).format(value);
    }
    return `${value.toLocaleString()} FCFA`;
  };

  const getFeatureIcon = (feature: string) => {
    const size = responsive?.fontSize?.sm || 12;
    switch (feature) {
      case 'electricity': return <Zap size={size} color="#10B981" />;
      case 'water': return <Droplets size={size} color="#3B82F6" />;
      case 'wifi': return <Wifi size={size} color="#8B5CF6" />;
      case 'parking': return <Car size={size} color="#6B7280" />;
      case 'pool': return <Text style={{ fontSize: size }}>🏊</Text>;
      case 'security': return <Shield size={size} color="#EF4444" />;
      case 'generator': return <Zap size={size} color="#F59E0B" />;
      case 'aircon': return <Fan size={size} color="#06B6D4" />;
      case 'garden': return <TreePine size={size} color="#22C55E" />;
      default: return null;
    }
  };

  const getCardWidth = () => {
    if (isTablet()) return screenWidth * 0.4;
    return screenWidth * 0.85;
  };

  const renderProperty = ({ item }: { item: Property }) => {
    const cardWidth = getCardWidth();
    return (
      <TouchableOpacity
        className="mr-4 bg-white border border-gray-100 shadow-sm rounded-xl"
        style={{ width: cardWidth }}
        onPress={() => router.push({ pathname: "/property/[id]" as any, params: { id: item.id } })}
      >
        <View className="relative">
          <Image
            source={{ uri: item.images?.[0]?.url || 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=300&h=200&fit=crop' }}
            className="w-full h-48 rounded-t-xl"
            resizeMode="cover"
          />
          <TouchableOpacity className="absolute p-2 bg-white rounded-full shadow-sm top-3 right-3">
            <Heart size={responsive?.fontSize?.base || 16} color="#666" />
          </TouchableOpacity>
          <View className="absolute px-2 py-1 rounded-md bottom-3 left-3 bg-black/70">
            <Text className="text-xs font-medium text-white">{item.type}</Text>
          </View>
          {extraComponent && extraComponent(item)}
        </View>

        <View className="p-4">
          <Text className="mb-1 text-lg font-semibold text-gray-900">{item.title}</Text>
          <View className="flex-row items-center mb-2">
            <MapPin size={responsive?.fontSize?.sm || 12} color="#666" />
            <Text className="ml-1 text-sm text-gray-600">{item.location}</Text>
          </View>

          <View className="flex-row items-center mb-3 flex-wrap">
            {item.features?.slice(0, 6).map((feature, index) => {
              const icon = getFeatureIcon(feature);
              if (!icon) return null;
              return (
                <View key={index} className="flex-row items-center mr-3 mb-1">
                  {icon}
                </View>
              );
            })}
          </View>

          <View className="flex-row items-center justify-between mb-3">
            <View className="flex-row items-center">
              <Star size={responsive?.fontSize?.sm || 12} color="#F59E0B" fill="#F59E0B" />
              <Text className="ml-1 text-sm font-medium text-gray-700">{item.averageRating || 0}</Text>
              <Text className="ml-1 text-sm text-gray-500">({item.totalReviews || 0})</Text>
            </View>
            <Text className="text-lg font-bold" style={{ color: '#0044EA' }}>
              {formatCurrency(item.price)}/mo
            </Text>
          </View>

          <TouchableOpacity
            className="py-2 px-4 rounded-lg"
            style={{ backgroundColor: '#0044EA' }}
            onPress={(e) => {
              e.stopPropagation();
              router.push({ pathname: "/reservation/[id]" as any, params: { id: item.id } });
            }}
          >
            <Text className="text-white font-semibold text-center text-sm">Reserve Now</Text>
          </TouchableOpacity>
        </View>
      </TouchableOpacity>
    );
  };

  if (loading && properties.length === 0) {
    return (
      <View className="mb-6">
        <Text className="mb-3 text-lg font-semibold text-gray-800">{title}</Text>
        <LoadingSpinner message="Loading properties..." />
      </View>
    );
  }

  if (error) {
    return (
      <View className="mb-6">
        <Text className="mb-3 text-lg font-semibold text-gray-800">{title}</Text>
        <ErrorMessage message={error} onRetry={onRetry} />
      </View>
    );
  }

  return (
    <View className="mb-6">
      <View className="flex-row items-center justify-between mb-3">
        <Text className="text-lg font-semibold text-gray-800">{title}</Text>
        {showMoreButton && onMorePress && (
          <TouchableOpacity onPress={onMorePress}>
            <Text className="font-medium" style={{ color: '#0044EA' }}>View all</Text>
          </TouchableOpacity>
        )}
      </View>

      <FlatList
        data={properties}
        renderItem={renderProperty}
        keyExtractor={item => item.id}
        horizontal={horizontal}
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{ paddingHorizontal: responsive?.padding?.sm || 16 }}
        onEndReached={onLoadMore}
        onEndReachedThreshold={0.5}
        ListFooterComponent={() => loading && properties.length > 0 ? (
          <View className="py-4">
            <LoadingSpinner size="small" />
          </View>
        ) : null}
      />
    </View>
  );
}