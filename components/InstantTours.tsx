import { useRouter } from 'expo-router';
import { Star } from 'lucide-react-native';
import React from 'react';
import { FlatList, Image, Text, TouchableOpacity, View } from 'react-native';

interface InstantTour {
  id: string;
  timeSlot: string;
  price: string;
  location: string;
  rating: number;
  reviews: number;
  image: string;
}

interface InstantToursProps {
  tours: InstantTour[];
}

export default function InstantTours({ tours }: InstantToursProps) {
  const router = useRouter();

  const handleTourPress = (tourId: string) => {
    router.push({ pathname: "/property/[id]" as any, params: { id: tourId } });
  };

  return (
    <View className="mb-6">
      <View className="flex-row items-center justify-between mb-3">
        <Text className="text-lg font-semibold text-gray-800">Instant Tours</Text>
        <TouchableOpacity>
          <Text className="font-medium" style={{ color: '#0044EA' }}>See All</Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={tours}
        renderItem={({ item }) => (
          <TouchableOpacity 
            className="w-64 mr-4 bg-white border border-gray-100 shadow-sm rounded-xl"
            onPress={() => handleTourPress(item.id)}
          >
            <View className="relative">
              <Image
                source={{ uri: item.image }}
                className="w-full h-32 rounded-t-xl"
                resizeMode="cover"
              />
              <View 
                className="absolute px-2 py-1 rounded-md top-2 left-2"
                style={{ backgroundColor: '#0044EA' }}
              >
                <Text className="text-xs font-medium text-white">{item.timeSlot}</Text>
              </View>
            </View>

            <View className="p-3">
              <Text className="mb-1 text-base font-bold text-gray-900">{item.price}</Text>
              <Text className="mb-2 text-sm text-gray-600">{item.location}</Text>

              <View className="flex-row items-center">
                <Star size={12} color="#F59E0B" fill="#F59E0B" />
                <Text className="ml-1 text-sm text-gray-700">{item.rating}</Text>
                <Text className="ml-1 text-sm text-gray-500">({item.reviews} reviews)</Text>
              </View>
            </View>
          </TouchableOpacity>
        )}
        keyExtractor={item => item.id}
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{ paddingHorizontal: 4 }}
      />
    </View>
  );
}
