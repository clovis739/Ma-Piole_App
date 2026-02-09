import { isTablet, responsive } from '@/utils/responsive';
import { useLocalSearchParams, useRouter } from 'expo-router';
import {
  ArrowLeft,
  Bath,
  Bed,
  Car,
  Droplets,
  Heart,
  MapPin,
  MessageCircle,
  Phone,
  Share2,
  Shield,
  Star,
  TreePine,
  Wifi,
  Zap
} from 'lucide-react-native';
import React from 'react';
import {
  Animated,
  Image,
  SafeAreaView,
  ScrollView,
  StatusBar,
  Text,
  TouchableOpacity,
  View,
  useWindowDimensions
} from 'react-native';

interface PropertyDetail {
  id: string;
  title: string;
  location: string;
  price: string;
  priceMonth: string;
  rating: number;
  reviews: number;
  images: string[];
  category: string;
  available: boolean;
  features: string[];
  type: string;
  bedrooms: number;
  bathrooms: number;
  area: string;
  description: string;
  landlord: {
    name: string;
    avatar: string;
    phone: string;
    rating: number;
    properties: number;
  };
  amenities: string[];
  nearbyPlaces: string[];
}

export default function HouseDetailScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();
  const { width: screenWidth, height: screenHeight } = useWindowDimensions();
  const [currentImageIndex, setCurrentImageIndex] = React.useState(0);
  const [isLiked, setIsLiked] = React.useState(false);
  const scrollY = React.useRef(new Animated.Value(0)).current;

  const property: PropertyDetail = {
    id: id || '1',
    title: 'Luxury 3BR Villa with Pool',
    location: 'Bastos, Yaoundé',
    price: '2,500,000 FCFA',
    priceMonth: '2,500,000 FCFA',
    rating: 4.9,
    reviews: 124,
    images: [
      'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=800&h=600&fit=crop',
    ],
    category: 'Villas',
    available: true,
    features: ['electricity', 'water', 'wifi', 'parking', 'pool', 'garden', 'security', 'generator', 'aircon'],
    type: '3BR Villa',
    bedrooms: 3,
    bathrooms: 3,
    area: '250m²',
    description: 'Beautiful luxury villa located in the prestigious Bastos neighborhood. This stunning property features modern amenities, a private pool, and lush garden. Perfect for families looking for comfort and elegance in the heart of Yaoundé.',
    landlord: {
      name: 'Jean-Pierre Mballa',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face',
      phone: '+237 6 77 88 99 00',
      rating: 4.8,
      properties: 12
    },
    amenities: ['Swimming Pool', 'Garden', 'Parking', 'Security', 'Generator', 'Air Conditioning'],
    nearbyPlaces: ['Yaoundé Central Market', 'French School', 'Hilton Hotel', 'University of Yaoundé']
  };

  const getFeatureIcon = (feature: string) => {
    const iconSize = responsive.fontSize.sm;
    switch (feature.toLowerCase()) {
      case 'electricity': return <Zap size={iconSize} color="#10B981" />;
      case 'water': return <Droplets size={iconSize} color="#3B82F6" />;
      case 'wifi': return <Wifi size={iconSize} color="#8B5CF6" />;
      case 'parking': return <Car size={iconSize} color="#6B7280" />;
      case 'security': return <Shield size={iconSize} color="#EF4444" />;
      case 'garden': return <TreePine size={iconSize} color="#22C55E" />;
      default: return null;
    }
  };

  const headerOpacity = scrollY.interpolate({
    inputRange: [0, 200],
    outputRange: [0, 1],
    extrapolate: 'clamp',
  });

  const carouselHeight = isTablet() ? screenHeight * 0.5 : 320;

  return (
    <SafeAreaView className="flex-1 bg-white">
      <StatusBar hidden={true} />

      <Animated.View
        className="absolute top-0 left-0 right-0 z-50 flex-row items-center justify-between px-4 py-3"
        style={{
          backgroundColor: headerOpacity.interpolate({
            inputRange: [0, 1],
            outputRange: ['transparent', 'rgba(255,255,255,0.95)']
          }),
          paddingTop: responsive.padding.md
        }}
      >
        <TouchableOpacity
          style={{ width: responsive.padding.xl, height: responsive.padding.xl }}
          className="bg-black/50 rounded-full items-center justify-center"
          onPress={() => router.back()}
        >
          <ArrowLeft size={responsive.fontSize.base} color="white" />
        </TouchableOpacity>

        <View className="flex-row items-center" style={{ gap: responsive.padding.sm }}>
          <TouchableOpacity style={{ width: responsive.padding.xl, height: responsive.padding.xl }} className="bg-black/50 rounded-full items-center justify-center">
            <Share2 size={responsive.fontSize.sm} color="white" />
          </TouchableOpacity>
          <TouchableOpacity
            style={{ width: responsive.padding.xl, height: responsive.padding.xl }}
            className="bg-black/50 rounded-full items-center justify-center"
            onPress={() => setIsLiked(!isLiked)}
          >
            <Heart size={responsive.fontSize.sm} color={isLiked ? "#EF4444" : "white"} fill={isLiked ? "#EF4444" : "transparent"} />
          </TouchableOpacity>
        </View>
      </Animated.View>

      <Animated.ScrollView
        className="flex-1"
        showsVerticalScrollIndicator={false}
        onScroll={Animated.event(
          [{ nativeEvent: { contentOffset: { y: scrollY } } }],
          { useNativeDriver: false }
        )}
        scrollEventThrottle={16}
      >
        <View style={{ height: carouselHeight }}>
          <ScrollView
            horizontal
            pagingEnabled
            showsHorizontalScrollIndicator={false}
            onMomentumScrollEnd={(event) => {
              const index = Math.round(event.nativeEvent.contentOffset.x / screenWidth);
              setCurrentImageIndex(index);
            }}
          >
            {property.images.map((image, index) => (
              <Image
                key={index}
                source={{ uri: image }}
                style={{ width: screenWidth, height: carouselHeight }}
                resizeMode="cover"
              />
            ))}
          </ScrollView>

          <View className="absolute bottom-4 left-0 right-0 flex-row justify-center" style={{ gap: 8 }}>
            {property.images.map((_, index) => (
              <View
                key={index}
                className={`rounded-full ${index === currentImageIndex ? 'bg-white' : 'bg-white/50'}`}
                style={{ width: index === currentImageIndex ? 16 : 8, height: 8 }}
              />
            ))}
          </View>
        </View>

        <View className="px-4 py-6" style={{ paddingHorizontal: responsive.padding.md }}>
          <View className="flex-row items-start justify-between mb-4">
            <View className="flex-1 mr-4">
              <Text className="font-bold text-gray-900 mb-2" style={{ fontSize: responsive.fontSize.xl }}>
                {property.title}
              </Text>
              <View className="flex-row items-center mb-2">
                <MapPin size={responsive.fontSize.sm} color="#666" />
                <Text className="ml-1 text-gray-600" style={{ fontSize: responsive.fontSize.sm }}>{property.location}</Text>
              </View>
              <View className="flex-row items-center">
                <Star size={responsive.fontSize.sm} color="#F59E0B" fill="#F59E0B" />
                <Text className="ml-1 text-gray-900 font-semibold" style={{ fontSize: responsive.fontSize.sm }}>{property.rating}</Text>
                <Text className="ml-1 text-gray-500" style={{ fontSize: responsive.fontSize.xs }}>({property.reviews} reviews)</Text>
              </View>
            </View>
            <View className="items-end">
              <Text className="font-bold" style={{ color: '#0044EA', fontSize: responsive.fontSize.lg }}>{property.priceMonth}</Text>
              <Text className="text-gray-500" style={{ fontSize: responsive.fontSize.xs }}>/month</Text>
            </View>
          </View>

          <View className="flex-row items-center justify-around mb-6 p-4 bg-gray-50 rounded-xl">
            <View className="items-center">
              <Bed size={responsive.fontSize.lg} color="#666" />
              <Text className="mt-1 text-gray-600" style={{ fontSize: responsive.fontSize.xs }}>{property.bedrooms} Beds</Text>
            </View>
            <View className="items-center">
              <Bath size={responsive.fontSize.lg} color="#666" />
              <Text className="mt-1 text-gray-600" style={{ fontSize: responsive.fontSize.xs }}>{property.bathrooms} Baths</Text>
            </View>
            <View className="items-center">
              <Text className="font-bold text-gray-900" style={{ fontSize: responsive.fontSize.base }}>{property.area}</Text>
              <Text className="text-gray-600" style={{ fontSize: responsive.fontSize.xs }}>Area</Text>
            </View>
          </View>

          <View className="mb-6">
            <Text className="font-semibold text-gray-900 mb-3" style={{ fontSize: responsive.fontSize.base }}>Description</Text>
            <Text className="text-gray-600 leading-6" style={{ fontSize: responsive.fontSize.sm }}>{property.description}</Text>
          </View>

          <View className="mb-6">
            <Text className="font-semibold text-gray-900 mb-3" style={{ fontSize: responsive.fontSize.base }}>Features</Text>
            <View className="flex-row flex-wrap" style={{ gap: responsive.padding.xs }}>
              {property.features.map((feature, index) => (
                <View key={index} className="flex-row items-center px-3 py-2 bg-gray-50 rounded-lg">
                  {getFeatureIcon(feature)}
                  <Text className="ml-2 text-gray-700 capitalize" style={{ fontSize: responsive.fontSize.xs }}>{feature}</Text>
                </View>
              ))}
            </View>
          </View>

          <View className="mb-8">
            <Text className="font-semibold text-gray-900 mb-3" style={{ fontSize: responsive.fontSize.base }}>Landlord</Text>
            <View className="flex-row items-center p-4 bg-gray-50 rounded-xl">
              <Image
                source={{ uri: property.landlord.avatar }}
                style={{ width: responsive.padding.xl * 1.5, height: responsive.padding.xl * 1.5 }}
                className="rounded-full"
              />
              <View className="flex-1 ml-4">
                <Text className="font-semibold text-gray-900" style={{ fontSize: responsive.fontSize.sm }}>{property.landlord.name}</Text>
                <View className="flex-row items-center mt-1">
                  <Star size={12} color="#F59E0B" fill="#F59E0B" />
                  <Text className="ml-1 text-gray-600" style={{ fontSize: responsive.fontSize.xs }}>{property.landlord.rating}</Text>
                  <Text className="ml-1 text-gray-500" style={{ fontSize: responsive.fontSize.xs }}>• {property.landlord.properties} properties</Text>
                </View>
              </View>
              <View className="flex-row" style={{ gap: 8 }}>
                <TouchableOpacity style={{ width: 36, height: 36 }} className="bg-green-500 rounded-full items-center justify-center">
                  <Phone size={18} color="white" />
                </TouchableOpacity>
                <TouchableOpacity style={{ width: 36, height: 36 }} className="bg-blue-500 rounded-full items-center justify-center">
                  <MessageCircle size={18} color="white" />
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </View>
      </Animated.ScrollView>

      <View className="bg-white border-t border-gray-200" style={{ padding: responsive.padding.md }}>
        <View className="flex-row" style={{ gap: responsive.padding.sm }}>
          <TouchableOpacity
            className="flex-1 py-4 rounded-xl items-center"
            style={{ backgroundColor: '#0044EA' }}
            onPress={() => router.push({ pathname: "/reservation/[id]" as any, params: { id: property.id } })}
          >
            <Text className="text-white font-semibold" style={{ fontSize: responsive.fontSize.base }}>Book Now</Text>
          </TouchableOpacity>
          <TouchableOpacity className="flex-1 bg-gray-900 py-4 rounded-xl items-center">
            <Text className="text-white font-semibold" style={{ fontSize: responsive.fontSize.base }}>Contact Landlord</Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
}