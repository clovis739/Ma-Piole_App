import { useRouter } from 'expo-router';
import { Heart, MapPin, Star } from 'lucide-react-native';
import React from 'react';
import { Animated, Image, Text, TouchableOpacity, View } from 'react-native';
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

interface WishlistGridItemProps {
  item: Property;
  index: number;
  fadeAnim: Animated.Value;
  slideAnim: Animated.Value;
  scaleAnim: Animated.Value;
  onRemove: (propertyId: string) => void;
}

export default function WishlistGridItem({ 
  item, 
  index, 
  fadeAnim, 
  slideAnim, 
  scaleAnim, 
  onRemove 
}: WishlistGridItemProps) {
  const router = useRouter();

  const handlePropertyPress = () => {
    router.push({ pathname: "/property/[id]" as any, params: { id: item.id } });
  };

  return (
    <Animated.View
      style={{
        opacity: fadeAnim,
        transform: [
          { 
            translateY: slideAnim.interpolate({
              inputRange: [0, 30],
              outputRange: [0, 30 + index * 10]
            })
          },
          { scale: scaleAnim }
        ]
      }}
      className="w-[47%] mb-6"
    >
      <TouchableOpacity 
        className="bg-white border border-gray-100 shadow-sm rounded-xl"
        activeOpacity={0.9}
        onPress={handlePropertyPress}
      >
        <View className="relative">
          <Image 
            source={{ uri: item.image }}
            className="w-full h-32 rounded-t-xl"
            resizeMode="cover"
          />
          <TouchableOpacity 
            className="absolute p-2 bg-white rounded-full shadow-sm top-2 right-2"
            activeOpacity={0.7}
            onPress={() => onRemove(item.id)}
          >
            <Heart size={14} color="#EF4444" fill="#EF4444" />
          </TouchableOpacity>
          <View className="absolute px-2 py-1 rounded-md bottom-2 left-2 bg-black/70">
            <Text className="text-xs font-medium text-white">{item.type}</Text>
          </View>
          {!item.available && (
            <View className="absolute inset-0 items-center justify-center bg-black/40 rounded-t-xl">
              <Text className="text-xs font-medium text-white">Not Available</Text>
            </View>
          )}
        </View>
        
        <View className="p-3">
          <Text className="mb-1 text-sm font-semibold text-gray-900" numberOfLines={1}>
            {item.title}
          </Text>
          <View className="flex-row items-center mb-2">
            <MapPin size={10} color="#666" />
            <Text className="ml-1 text-xs text-gray-600" numberOfLines={1}>
              {item.location}
            </Text>
          </View>

          {/* Features Icons */}
          <View className="flex-row flex-wrap items-center mb-2">
            {item.features?.slice(0, 4).map((feature: string, index: number) => (
              <View key={index} className="flex-row items-center mb-1 mr-2">
                {getFeatureIcon(feature)}
              </View>
            ))}
            {item.features?.length > 4 && (
              <Text className="text-xs text-gray-500">+{item.features.length - 4}</Text>
            )}
          </View>
          
          <View className="flex-row items-center justify-between">
            <View className="flex-row items-center">
              <Star size={10} color="#F59E0B" fill="#F59E0B" />
              <Text className="ml-1 text-xs font-medium text-gray-700">{item.rating}</Text>
            </View>
            <View className="items-end">
                              <Text className="text-sm font-bold" style={{ color: '#0044EA' }}>{item.priceMonth}</Text>
              <Text className="text-xs text-gray-500">/month</Text>
            </View>
          </View>
        </View>
      </TouchableOpacity>
    </Animated.View>
  );
}
