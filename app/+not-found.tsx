import { Link, Stack } from "expo-router";
import { ArrowLeft, Home, MapPin, Search } from "lucide-react-native";
import React, { useEffect, useRef } from "react";
import {
  Animated,
  SafeAreaView,
  StatusBar,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

export default function NotFoundScreen() {
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(50)).current;
  const scaleAnim = useRef(new Animated.Value(0.8)).current;
  const rotateAnim = useRef(new Animated.Value(0)).current;
  const bounceAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    // Entrance animations
    Animated.sequence([
      Animated.parallel([
        Animated.timing(fadeAnim, {
          toValue: 1,
          duration: 800,
          useNativeDriver: true,
        }),
        Animated.timing(slideAnim, {
          toValue: 0,
          duration: 800,
          useNativeDriver: true,
        }),
        Animated.spring(scaleAnim, {
          toValue: 1,
          tension: 50,
          friction: 8,
          useNativeDriver: true,
        }),
      ]),
      // Continuous bounce animation for the house icon
      Animated.loop(
        Animated.sequence([
          Animated.timing(bounceAnim, {
            toValue: -10,
            duration: 1000,
            useNativeDriver: true,
          }),
          Animated.timing(bounceAnim, {
            toValue: 0,
            duration: 1000,
            useNativeDriver: true,
          }),
        ])
      ),
    ]).start();

    // Continuous rotation for decorative elements
    Animated.loop(
      Animated.timing(rotateAnim, {
        toValue: 1,
        duration: 20000,
        useNativeDriver: true,
      })
    ).start();
  }, [fadeAnim, slideAnim, scaleAnim, bounceAnim, rotateAnim]);

  const spin = rotateAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ["0deg", "360deg"],
  });

  return (
    <>
      <Stack.Screen
        options={{
          title: "Page Not Found",
          headerShown: false,
        }}
      />

      <SafeAreaView className="flex-1 bg-gradient-to-br from-rose-50 to-orange-50">
        <StatusBar
          barStyle="dark-content"
          backgroundColor="transparent"
          translucent
        />

        {/* Decorative Background Elements */}
        <View className="absolute inset-0">
          <Animated.View
            className="absolute top-20 right-8 w-16 h-16 bg-rose-100 rounded-full opacity-30"
            style={{ transform: [{ rotate: spin }] }}
          />
          <Animated.View
            className="absolute top-40 left-12 w-12 h-12 bg-orange-100 rounded-full opacity-40"
            style={{ transform: [{ rotate: spin }, { scale: 0.8 }] }}
          />
          <Animated.View
            className="absolute bottom-32 right-16 w-20 h-20 bg-rose-200 rounded-full opacity-20"
            style={{ transform: [{ rotate: spin }] }}
          />
          <Animated.View
            className="absolute bottom-52 left-8 w-8 h-8 bg-orange-200 rounded-full opacity-50"
            style={{ transform: [{ rotate: spin }] }}
          />
        </View>

        <Animated.View
          className="flex-1 px-6 justify-center items-center"
          style={{
            opacity: fadeAnim,
            transform: [{ translateY: slideAnim }, { scale: scaleAnim }],
          }}>
          {/* Main Content */}
          <View className="items-center mb-12">
            {/* Animated House Icon */}
            <Animated.View
              className="mb-8 p-6 bg-white rounded-full shadow-lg"
              style={{ transform: [{ translateY: bounceAnim }] }}>
              <View className="relative">
                <Home size={64} color="#EC4899" />
                <View
                  className="absolute -top-2 -right-2 w-6 h-6 rounded-full items-center justify-center"
                  style={{ backgroundColor: "#0044EA" }}>
                  <Text className="text-white text-xs font-bold">?</Text>
                </View>
              </View>
            </Animated.View>

            {/* 404 Text */}
            <Text
              className="text-6xl font-bold mb-4"
              style={{ color: "#0044EA" }}>
              404
            </Text>

            {/* Title */}
            <Text className="text-2xl font-bold text-gray-900 mb-3 text-center">
              Oops! Property Not Found
            </Text>

            {/* Subtitle */}
            <Text className="text-gray-600 text-center text-lg leading-relaxed px-4 mb-8">
              It looks like this property has moved to a new neighborhood!
              Let&apos;s help you find your way back home.
            </Text>

            {/* Suggestions */}
            <View className="w-full max-w-sm mb-8">
              <Text className="text-gray-800 font-semibold mb-4 text-center">
                What would you like to do?
              </Text>

              <View className="space-y-3">
                <TouchableOpacity className="flex-row items-center p-4 bg-white rounded-xl shadow-sm border border-gray-100">
                  <Search size={20} color="#EC4899" />
                  <Text className="ml-3 text-gray-700 font-medium">
                    Search for properties
                  </Text>
                </TouchableOpacity>

                <TouchableOpacity className="flex-row items-center p-4 bg-white rounded-xl shadow-sm border border-gray-100">
                  <MapPin size={20} color="#EC4899" />
                  <Text className="ml-3 text-gray-700 font-medium">
                    Browse by location
                  </Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>

          {/* Action Buttons */}
          <View className="w-full max-w-sm space-y-4">
            <Link href="/(tabs)" asChild>
              <TouchableOpacity
                className="py-4 px-8 rounded-xl shadow-lg active:scale-95"
                style={{ backgroundColor: "#0044EA" }}>
                <View className="flex-row items-center justify-center">
                  <Home size={20} color="white" />
                  <Text className="text-white font-semibold text-lg ml-2">
                    Go to Home
                  </Text>
                </View>
              </TouchableOpacity>
            </Link>

            <TouchableOpacity
              className="bg-gray-100 py-4 px-8 rounded-xl active:scale-95"
              onPress={() => {
                /* Go back functionality if needed */
              }}>
              <View className="flex-row items-center justify-center">
                <ArrowLeft size={20} color="#374151" />
                <Text className="text-gray-700 font-semibold text-lg ml-2">
                  Go Back
                </Text>
              </View>
            </TouchableOpacity>
          </View>

          {/* Ma Piole Branding */}
          <View className="mt-12 items-center">
            <Text
              className="font-bold text-xl mb-1"
              style={{ color: "#0044EA" }}>
              Ma Piole
            </Text>
            <Text className="text-gray-500 text-sm">
              Your trusted rental partner
            </Text>
          </View>
        </Animated.View>

        {/* Bottom Wave Decoration */}
        <View className="absolute bottom-0 left-0 right-0 h-32">
          <View
            className="absolute bottom-0 w-full h-16 rounded-t-full opacity-5"
            style={{ backgroundColor: "#0044EA", transform: [{ scaleX: 2 }] }}
          />
          <View
            className="absolute bottom-0 w-full h-8 rounded-t-full opacity-10"
            style={{ backgroundColor: "#0044EA", transform: [{ scaleX: 1.5 }] }}
          />
        </View>
      </SafeAreaView>
    </>
  );
}
