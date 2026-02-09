import CustomTabBar from "@/components/CustomTabBar";
import { Tabs } from "expo-router";
import { CircleUserRound, Heart, MapPinned, Search } from "lucide-react-native";
import React, { useMemo } from "react";

export default function TabLayout() {
  // const isAuthenticated = useUserAuth((state) => state.isAuthenticated);

  // Use useMemo to prevent constant re-creation of screen options
  const screenOptions = useMemo(
    () => ({
      headerShown: false,
      tabBarActiveTintColor: "#0044EA",
      tabBarInactiveTintColor: "#9CA3AF",
      lazy: false, // Disable lazy loading for faster tab switching
      tabBarHideOnKeyboard: false,
    }),
    []
  );

  // if (!isAuthenticated) {
  //     return <Redirect href="/onboarding-0" />;
  // }

  return (
    <Tabs
      screenOptions={screenOptions}
      tabBar={(props) => <CustomTabBar {...props} />}>
      <Tabs.Screen
        name="index"
        options={{
          headerShown: false,
          tabBarLabel: "Explore",
          tabBarIcon: ({ color, size }) => <Search size={size} color={color} />,
          lazy: false,
        }}
      />
      <Tabs.Screen
        name="wishlists"
        options={{
          title: "Wishlists",
          tabBarLabel: "Wishlists",
          tabBarIcon: ({ color, size }) => <Heart size={size} color={color} />,
          lazy: false,
        }}
      />
      <Tabs.Screen
        name="visits"
        options={{
          title: "Visits",
          tabBarLabel: "Visits",
          tabBarIcon: ({ color, size }) => (
            <MapPinned size={size} color={color} />
          ),
          lazy: false,
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: "Profile",
          tabBarLabel: "Profile",
          tabBarIcon: ({ color, size }) => (
            <CircleUserRound size={size} color={color} />
          ),
          lazy: false,
        }}
      />
    </Tabs>
  );
}
