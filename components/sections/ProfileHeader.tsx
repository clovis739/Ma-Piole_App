import React from 'react';
import { Animated, Image, Text, TouchableOpacity, View } from 'react-native';
import { Edit } from 'lucide-react-native';
import { useAuth } from '@/hooks/useAuth';
import { responsive } from '@/utils/responsive';

interface ProfileHeaderProps {
  fadeAnim: Animated.Value;
  scaleAnim: Animated.Value;
}

export default function ProfileHeader({ fadeAnim, scaleAnim }: ProfileHeaderProps) {
  const { user } = useAuth();

  const userData = {
    name: user?.name || "Sarah Mbongo",
    email: user?.email || "sarah.mbongo@gmail.com",
    location: "Douala, Cameroon",
    memberSince: "January 2024",
    avatar: user?.avatarUrl || "https://images.unsplash.com/photo-1615453261246-4b32e335a4a0?q=80&w=1472&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    rating: 4.9,
    completedBookings: 8,
    favoriteProperties: 12,
    totalSpent: "2,450,000 FCFA",
  };

  return (
    <Animated.View
      className="p-6 mb-6 bg-white"
      style={{
        opacity: fadeAnim,
        transform: [{ scale: scaleAnim }],
      }}
    >
      <View className="flex-row items-center mb-4">
        <Image
          source={{ uri: userData.avatar }}
          className="w-20 h-20 mr-4 rounded-full"
          resizeMode="cover"
        />
        <View className="flex-1">
          <Text 
            className="mb-1 text-2xl font-proxima-bold text-gray-900"
            style={{ fontSize: responsive.fontSize['2xl'] }}
          >
            {userData.name}
          </Text>
          <Text className="mb-1 font-proxima-normal text-gray-600">
            {userData.email}
          </Text>
          <Text className="text-sm font-proxima-medium text-gray-500">
            {userData.location}
          </Text>
        </View>
        <TouchableOpacity className="p-2 rounded-full" activeOpacity={0.7}>
          <Edit size={20} color="gray" />
        </TouchableOpacity>
      </View>

      {/* Stats Row */}
      <View className="flex-row justify-around pt-4 border-t border-gray-100">
        <View className="items-center">
          <Text 
            className="text-xl font-proxima-bold text-gray-900"
            style={{ fontSize: responsive.fontSize.xl }}
          >
            {userData.rating}
          </Text>
          <Text className="text-sm font-proxima-medium text-gray-500">
            Ratings
          </Text>
        </View>
        <View className="items-center">
          <Text 
            className="text-xl font-proxima-bold text-gray-900"
            style={{ fontSize: responsive.fontSize.xl }}
          >
            {userData.completedBookings}
          </Text>
          <Text className="text-sm font-proxima-medium text-gray-500">
            Stays
          </Text>
        </View>
        <View className="items-center">
          <Text 
            className="text-xl font-proxima-bold text-gray-900"
            style={{ fontSize: responsive.fontSize.xl }}
          >
            {userData.favoriteProperties}
          </Text>
          <Text className="text-sm font-proxima-medium text-gray-500">
            Favorites
          </Text>
        </View>
        <View className="items-center">
          <Text 
            className="text-xl font-proxima-bold text-gray-900"
            style={{ fontSize: responsive.fontSize.xl }}
          >
            1
          </Text>
          <Text className="text-sm font-proxima-medium text-gray-500">
            Active
          </Text>
        </View>
      </View>

      {/* Member Since */}
      <View className="pt-4 mt-4 border-t border-gray-100">
        <Text className="text-sm font-proxima-normal text-center text-gray-500">
          Member since {userData.memberSince}
        </Text>
      </View>
    </Animated.View>
  );
}
