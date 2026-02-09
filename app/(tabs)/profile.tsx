import HeaderWrapper from "@/components/HeaderWrapper";
import {
  Bell,
  ChevronRight,
  CreditCard,
  Edit,
  Heart,
  HelpCircle,
  Home,
  LogOut,
  MapPin,
  Settings,
  Shield,
  Star,
  Wallet,
} from "lucide-react-native";
import React from "react";
import {
  Animated,
  Image,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Profile() {
  // Animation values
  const fadeAnim = React.useRef(new Animated.Value(0)).current;
  const slideAnim = React.useRef(new Animated.Value(30)).current;
  const scaleAnim = React.useRef(new Animated.Value(0.9)).current;

// app version data
const appVersion = {
  appName : "Ma Piole",
  appVersion: "v1.0.0"
};

  React.useEffect(() => {
    // Entrance animations
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 600,
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 500,
        useNativeDriver: true,
      }),
      Animated.timing(scaleAnim, {
        toValue: 1,
        duration: 400,
        useNativeDriver: true,
      }),
    ]).start();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []); // Empty dependency array since animations should only run once on mount

  // Mock user data for a house renter
  const userData = {
    name: "Sarah Mbongo",
    email: "sarah.mbongo@gmail.com",
    phone: "+237 674 123 456",
    location: "Douala, Cameroon",
    memberSince: "January 2024",
    avatar:
      "https://images.unsplash.com/photo-1615453261246-4b32e335a4a0?q=80&w=1472&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    rating: 4.9,
    completedBookings: 8,
    favoriteProperties: 12,
    totalSpent: "2,450,000 FCFA",
  };

  // Profile menu items for renters
  const menuSections = [
    {
      title: "Rentals",
      items: [
        {
          id: 1,
          title: "Current Rentals",
          subtitle: "Active bookings & stays",
          icon: Home,
          count: 1,
        },
        {
          id: 2,
          title: "Booking History",
          subtitle: "Past reservations",
          icon: MapPin,
          count: userData.completedBookings,
        },
        {
          id: 3,
          title: "Favorites",
          subtitle: "Saved properties",
          icon: Heart,
          count: userData.favoriteProperties,
        },
        {
          id: 4,
          title: "Reviews & Ratings",
          subtitle: "Your feedback on stays",
          icon: Star,
        },
      ],
    },
    {
      title: "Wallet & Payments",
      items: [
        {
          id: 5,
          title: "Wallet",
          subtitle: `Balance: ${userData.totalSpent}`,
          icon: Wallet,
        },
        {
          id: 6,
          title: "Payment Methods",
          subtitle: "Cards & Mobile Money",
          icon: CreditCard,
        },
      ],
    },
    {
      title: "Settings",
      items: [
        {
          id: 7,
          title: "Account Settings",
          subtitle: "Personal info & preferences",
          icon: Settings,
        },
        {
          id: 8,
          title: "Notifications",
          subtitle: "Booking alerts & updates",
          icon: Bell,
        },
        {
          id: 9,
          title: "Security",
          subtitle: "Password & verification",
          icon: Shield,
        },
      ],
    },
    {
      title: "Support",
      items: [
        {
          id: 10,
          title: "Help Center",
          subtitle: "FAQs & renter support",
          icon: HelpCircle,
        },
      ],
    },
  ];

  const renderMenuItem = (item: any, index: number) => (
    <Animated.View
      key={item.id}
      style={{
        opacity: fadeAnim,
        transform: [
          {
            translateY: slideAnim.interpolate({
              inputRange: [0, 30],
              outputRange: [0, 30 + index * 5],
            }),
          },
        ],
      }}>
      <TouchableOpacity
        className="flex-row items-center justify-between p-4 bg-white border-b border-gray-100"
        activeOpacity={0.7}>
        <View className="flex-row items-center flex-1">
          <View className="items-center justify-center w-10 h-10 mr-3 bg-gray-100 rounded-full">
            <item.icon size={20} color="#666" />
          </View>
          <View className="flex-1">
            <View className="flex-row items-center">
              <Text className="text-base font-proxima-medium text-gray-900">
                {item.title}
              </Text>
              {item.count && (
                <View
                  className="ml-2 px-2 py-0.5 rounded-full"
                  style={{ backgroundColor: "#0044EA" }}>
                  <Text className="text-xs font-medium text-white">
                    {item.count}
                  </Text>
                </View>
              )}
            </View>
            <Text className="text-sm font-proxima-normal text-gray-500 mt-0.5">
              {item.subtitle}
            </Text>
          </View>
        </View>
        <ChevronRight size={20} color="#999" />
      </TouchableOpacity>
    </Animated.View>
  );

  return (
    <SafeAreaView className="flex-1 bg-gray-50" edges={["top"]}>
      {/* Fixed Header */}
      <HeaderWrapper>
        <View className="flex-row items-center justify-between w-full">
          <Text className="text-2xl font-proxima-bold text-gray-800">
            Profile
          </Text>
          <TouchableOpacity className="p-2 rounded-full" activeOpacity={0.7}>
            <Edit size={20} color="gray" />
          </TouchableOpacity>
        </View>
      </HeaderWrapper>

      {/* Scrollable Content */}
      <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>
        {/* Profile Header */}
        <Animated.View
          className="p-6 mb-6 bg-white"
          style={{
            opacity: fadeAnim,
            transform: [{ scale: scaleAnim }],
          }}>
          <View className="flex-row items-center mb-4">
            <Image
              source={{ uri: userData.avatar }}
              className="w-20 h-20 mr-4 rounded-full"
              resizeMode="cover"
            />
            <View className="flex-1">
              <Text className="mb-1 text-2xl font-proxima-bold text-gray-900">
                {userData.name}
              </Text>
              <Text className="mb-1 font-proxima-normal text-gray-600">
                {userData.email}
              </Text>
              <Text className="text-sm font-proxima-medium text-gray-500">
                {userData.location}
              </Text>
            </View>
          </View>

          {/* Stats Row */}
          <View className="flex-row justify-around pt-4 border-t border-gray-100">
            <View className="items-center">
              <Text className="text-xl font-proxima-bold text-gray-900">
                {userData.rating}
              </Text>
              <Text className="text-sm font-proxima-medium text-gray-500">
                Ratings
              </Text>
            </View>
            <View className="items-center">
              <Text className="text-xl font-proxima-bold text-gray-900">
                {userData.completedBookings}
              </Text>
              <Text className="text-sm font-proxima-medium text-gray-500">
                Stays
              </Text>
            </View>
            <View className="items-center">
              <Text className="text-xl font-proxima-bold text-gray-900">
                {userData.favoriteProperties}
              </Text>
              <Text className="text-sm font-proxima-medium text-gray-500">
                Favorites
              </Text>
            </View>
            <View className="items-center">
              <Text className="text-xl font-proxima-bold text-gray-900">1</Text>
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

        {/* Menu Sections */}
        {menuSections.map((section, sectionIndex) => (
          <Animated.View
            key={section.title}
            className="mb-6"
            style={{
              opacity: fadeAnim,
              transform: [
                {
                  translateY: slideAnim.interpolate({
                    inputRange: [0, 30],
                    outputRange: [0, 30 + sectionIndex * 10],
                  }),
                },
              ],
            }}>
            <Text className="px-4 mb-2 text-sm font-proxima-semibold tracking-wide text-gray-500 uppercase">
              {section.title}
            </Text>
            <View className="mx-4 bg-white rounded-lg shadow-sm">
              {section.items.map((item, index) => renderMenuItem(item, index))}
            </View>
          </Animated.View>
        ))}

        {/* Logout Button */}
        <Animated.View
          className="mx-4 mb-8"
          style={{
            opacity: fadeAnim,
            transform: [{ translateY: slideAnim }],
          }}>
          <TouchableOpacity
            className="flex-row items-center justify-center p-4 bg-white rounded-lg shadow-sm"
            activeOpacity={0.7}>
            <LogOut size={20} color="#0044EA" />
            <Text
              className="ml-2 text-base font-proxima-medium capitalize"
              style={{ color: "#0044EA" }}>
              Sign out
            </Text>
          </TouchableOpacity>
        </Animated.View>

        {/* App Version */}
        <Animated.View
          className="items-center pb-6"
          style={{
            opacity: fadeAnim.interpolate({
              inputRange: [0, 1],
              outputRange: [0, 0.5],
            }),
          }}>
          <Text className="text-xs font-proxima-light text-gray-400 capitalize absolute left-32 ">
            {appVersion.appName} 
          </Text>
          <Text className="text-xs font-proxima-light right-0 text-gray-400 capitalize mr-6 ">
              {appVersion.appVersion}
          </Text>
        </Animated.View>
      </ScrollView>
    </SafeAreaView>
  );
}
