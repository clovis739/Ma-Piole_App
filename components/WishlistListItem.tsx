import { Heart, MapPin, Star } from 'lucide-react-native';
import React from 'react';
import { Animated, Image, Text, View } from 'react-native';
import { getFeatureIcon } from './FeatureIcon';

interface Property {
  id: string;
  title: string;
  location: string;
  priceMonth: string;
  rating: number;
  reviews: number;
  image: string;
  type: string;
  available: boolean;
  features: string[];
}

interface WishlistListItemProps {
  item: Property;
  index: number;
  fadeAnim: Animated.Value;
  slideAnim: Animated.Value;
  onRemove: (propertyId: string) => void;
}

export default function WishlistListItem({ 
  item, 
  index, 
  fadeAnim, 
  slideAnim, 
  onRemove 
}: WishlistListItemProps) {
  return (
    <Animated.View
      style={{
        opacity: fadeAnim,
        transform: [
          { 
            translateY: slideAnim.interpolate({
              inputRange: [0, 30],
              outputRange: [0, 30 + index * 5]
            })
          }
        ]
      }}
      className="mb-6"
    >
      <View 
        className="flex-row bg-white shadow-md rounded-xl overflow-hidden"
        style={{ 
          shadowColor: "#000",
          shadowOffset: { width: 0, height: 2 },
          shadowOpacity: 0.1,
          shadowRadius: 3,
          elevation: 3,
        }}
      >
        <View className="relative">
          <Image 
            source={{ uri: item.image }}
            className="w-28 h-28 rounded-l-xl"
            resizeMode="cover"
          />
          <View className="absolute px-2 py-1 rounded bottom-2 left-2 bg-black/70">
            <Text className="text-xs font-medium text-white">{item.type}</Text>
          </View>
          {!item.available && (
            <View className="absolute inset-0 items-center justify-center bg-black/40 rounded-l-xl">
              <Text className="text-xs font-medium text-white">N/A</Text>
            </View>
          )}
        </View>
        
        <View className="flex-1 p-4">
          <View className="flex-row items-start justify-between mb-2">
            <Text className="flex-1 text-base font-semibold text-gray-900 mr-2" numberOfLines={1}>
              {item.title}
            </Text>
            <View 
              className="p-1 bg-red-50 rounded-full"
            >
              <Heart size={14} color="#EF4444" fill="#EF4444" />
            </View>
          </View>
          
          <View className="flex-row items-center mb-3">
            <MapPin size={12} color="#666" />
            <Text className="ml-1 text-sm text-gray-600" numberOfLines={1}>{item.location}</Text>
          </View>

          {/* Features Icons */}
          <View className="flex-row flex-wrap items-center mb-3">
            {item.features?.slice(0, 5).map((feature: string, index: number) => (
              <View key={index} className="flex-row items-center mb-1 mr-4">
                {getFeatureIcon(feature)}
                <Text className="ml-1 text-xs text-gray-600">{feature}</Text>
              </View>
            ))}
            {item.features?.length > 5 && (
              <Text className="text-xs text-gray-400">+{item.features.length - 5}</Text>
            )}
          </View>
          
          <View className="flex-row items-center justify-between">
            <View className="flex-row items-center">
              <Star size={12} color="#F59E0B" fill="#F59E0B" />
              <Text className="ml-1 text-sm font-medium text-gray-700">{item.rating}</Text>
              <Text className="ml-1 text-sm text-gray-500">({item.reviews})</Text>
            </View>
            <View className="items-end">
                              <Text className="text-lg font-bold" style={{ color: '#0044EA' }}>{item.priceMonth}</Text>
              <Text className="text-xs text-gray-500">/month</Text>
            </View>
          </View>
        </View>
      </View>
    </Animated.View>
  );
}
