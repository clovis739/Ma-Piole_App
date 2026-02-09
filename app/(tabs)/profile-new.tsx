import HeaderWrapper from "@/components/HeaderWrapper";
import { Animated } from "react-native";
import React from "react";
import { ScrollView, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import ProfileHeader from "@/components/sections/ProfileHeader";
import ProfileMenu from "@/components/sections/ProfileMenu";
import { useAuth } from "@/hooks/useAuth";

export default function Profile() {
  // Animation values
  const fadeAnim = React.useRef(new Animated.Value(0)).current;
  const slideAnim = React.useRef(new Animated.Value(30)).current;
  const scaleAnim = React.useRef(new Animated.Value(0.9)).current;

  const { logout } = useAuth();

  const appVersion = {
    appName: "Ma Piole",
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
  }, []);

  const handleMenuItemPress = (item: any) => {
    console.log('Menu item pressed:', item.title);
    // Handle navigation based on item.id
    switch (item.id) {
      case 1: // Current Rentals
        // Navigate to current rentals
        break;
      case 2: // Booking History
        // Navigate to booking history
        break;
      case 3: // Favorites
        // Navigate to favorites
        break;
      case 4: // Reviews & Ratings
        // Navigate to reviews
        break;
      case 5: // Wallet
        // Navigate to wallet
        break;
      case 6: // Payment Methods
        // Navigate to payment methods
        break;
      case 7: // Account Settings
        // Navigate to account settings
        break;
      case 8: // Notifications
        // Navigate to notifications
        break;
      case 9: // Security
        // Navigate to security
        break;
      case 10: // Help Center
        // Navigate to help center
        break;
      default:
        break;
    }
  };

  const handleLogout = () => {
    logout();
  };

  return (
    <SafeAreaView className="flex-1 bg-gray-50" edges={["top"]}>
      {/* Fixed Header */}
      <HeaderWrapper>
        <View className="flex-row items-center justify-between w-full">
          <Text className="text-2xl font-proxima-bold text-gray-800">
            Profile
          </Text>
        </View>
      </HeaderWrapper>

      {/* Scrollable Content */}
      <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>
        <ProfileHeader fadeAnim={fadeAnim} scaleAnim={scaleAnim} />
        <ProfileMenu 
          fadeAnim={fadeAnim} 
          slideAnim={slideAnim}
          onMenuItemPress={handleMenuItemPress}
          onLogout={handleLogout}
        />

        {/* App Version */}
        <Animated.View
          className="items-center pb-6"
          style={{
            opacity: fadeAnim.interpolate({
              inputRange: [0, 1],
              outputRange: [0, 0.5],
            }),
          }}
        >
          <Text className="text-xs font-proxima-light text-gray-400 absolute left-32">
            {appVersion.appName}
          </Text>
          <Text className="text-xs font-proxima-light right-0 text-gray-400 capitalize mr-6">
            {appVersion.appVersion}
          </Text>
        </Animated.View>
      </ScrollView>
    </SafeAreaView>
  );
}
