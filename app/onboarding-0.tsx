import { router } from "expo-router";
import { ArrowRight, Home, MapPin } from "lucide-react-native";
import React, { useEffect, useRef } from "react";
import { Animated, Image, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Onboarding0() {
  // Animation values
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(50)).current;
  const scaleAnim = useRef(new Animated.Value(0.8)).current;
  const imageScaleAnim = useRef(new Animated.Value(0.9)).current;

  useEffect(() => {
    // Entrance animations
    Animated.sequence([
      Animated.parallel([
        Animated.timing(fadeAnim, {
          toValue: 1,
          duration: 800,
          useNativeDriver: true,
        }),
        Animated.timing(imageScaleAnim, {
          toValue: 1,
          duration: 1000,
          useNativeDriver: true,
        }),
      ]),
      Animated.parallel([
        Animated.timing(slideAnim, {
          toValue: 0,
          duration: 600,
          useNativeDriver: true,
        }),
        Animated.timing(scaleAnim, {
          toValue: 1,
          duration: 500,
          useNativeDriver: true,
        }),
      ]),
    ]).start();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []); // Empty dependency array since animations should only run once on mount

  const handleNext = () => {
    router.push("./onboarding-1");
  };

  return (
    <SafeAreaView className="flex-1 bg-white">
      {/* Background Pattern */}
      <View className="absolute inset-0">
        <View
          className="absolute w-32 h-32 rounded-full top-20 right-10 opacity-30"
          style={{ backgroundColor: "#E6F0FF" }}
        />
        <View
          className="absolute w-20 h-20 rounded-full top-40 left-8 opacity-40"
          style={{ backgroundColor: "#CCE0FF" }}
        />
        <View
          className="absolute w-24 h-24 rounded-full opacity-50 bottom-32 right-6"
          style={{ backgroundColor: "#F0F6FF" }}
        />
      </View>

      {/* Header */}
      <View className="flex-row items-center justify-between px-6 py-4">
        <View className="flex-row items-center">
          <Home size={24} color="#F43F5E" />
          <Text className="ml-2 text-xl font-bold text-gray-900">Ma Piole</Text>
        </View>
        <View className="flex-row items-center">
          <View
            className="w-2 h-2 mr-1 rounded-full"
            style={{ backgroundColor: "#0044EA" }}
          />
          <View className="w-2 h-2 mr-1 bg-gray-300 rounded-full" />
          <View className="w-2 h-2 mr-1 bg-gray-300 rounded-full" />
          <View className="w-2 h-2 bg-gray-300 rounded-full" />
        </View>
      </View>

      {/* Main Content */}
      <View className="flex-1 px-6 py-8">
        {/* Hero Image */}
        <Animated.View
          className="items-center mb-8"
          style={{
            opacity: fadeAnim,
            transform: [{ scale: imageScaleAnim }],
          }}>
          <View className="relative">
            <Image
              source={{
                uri: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=600&h=400&fit=crop&crop=center",
              }}
              className="h-64 w-80 rounded-3xl"
              resizeMode="cover"
            />
            {/* Gradient Overlay */}
            <View className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/20 rounded-3xl" />

            {/* Floating Location Badge */}
            <View className="absolute flex-row items-center px-3 py-2 rounded-full top-4 left-4 bg-white/90 backdrop-blur-sm">
              <MapPin size={14} color="#F43F5E" />
              <Text className="ml-1 text-sm font-medium text-gray-700">
                Cameroon
              </Text>
            </View>

            {/* Floating Stats */}
            <View className="absolute px-3 py-2 rounded-full bottom-4 right-4 bg-white/90 backdrop-blur-sm">
              <Text className="text-sm font-semibold text-gray-800">
                1000+ Properties
              </Text>
            </View>
          </View>
        </Animated.View>

        {/* Question Section */}
        <Animated.View
          className="items-center mb-8"
          style={{
            opacity: fadeAnim,
            transform: [{ translateY: slideAnim }, { scale: scaleAnim }],
          }}>
          <Text className="mb-4 text-3xl font-bold leading-10 text-center text-gray-900">
            Why Choose <Text style={{ color: "#0044EA" }}>Ma Piole</Text>
            {"\n"}for Renting?
          </Text>

          <Text className="px-4 text-lg leading-7 text-center text-gray-600">
            Discover the easiest way to find your perfect rental home in
            Cameroon
          </Text>
        </Animated.View>

        {/* Features Preview */}
        <Animated.View
          className="mb-8"
          style={{
            opacity: fadeAnim,
            transform: [{ translateY: slideAnim }],
          }}>
          <View className="flex-row justify-around">
            <View className="items-center">
              <View
                className="items-center justify-center w-12 h-12 mb-2 rounded-full"
                style={{ backgroundColor: "#E6F0FF" }}>
                <Text className="text-lg">🏠</Text>
              </View>
              <Text className="text-sm font-medium text-gray-700">
                Verified
              </Text>
              <Text className="text-xs text-gray-500">Properties</Text>
            </View>

            <View className="items-center">
              <View className="items-center justify-center w-12 h-12 mb-2 bg-blue-100 rounded-full">
                <Text className="text-lg">💬</Text>
              </View>
              <Text className="text-sm font-medium text-gray-700">Direct</Text>
              <Text className="text-xs text-gray-500">Contact</Text>
            </View>

            <View className="items-center">
              <View className="items-center justify-center w-12 h-12 mb-2 bg-green-100 rounded-full">
                <Text className="text-lg">⚡</Text>
              </View>
              <Text className="text-sm font-medium text-gray-700">Instant</Text>
              <Text className="text-xs text-gray-500">Tours</Text>
            </View>
          </View>
        </Animated.View>
      </View>

      {/* Bottom Navigation */}
      <Animated.View
        className="px-6 pb-6"
        style={{
          opacity: fadeAnim,
          transform: [{ translateY: slideAnim }],
        }}>
        {/* Next Button */}
        <TouchableOpacity
          className="flex-row items-center justify-center mb-4 shadow-lg h-14 rounded-2xl"
          style={{ backgroundColor: "#0044EA" }}
          onPress={handleNext}
          activeOpacity={0.8}
          style={{
            shadowColor: "#0044EA",
            shadowOffset: { width: 0, height: 4 },
            shadowOpacity: 0.3,
            shadowRadius: 8,
            elevation: 8,
          }}>
          <Text className="mr-2 text-lg font-semibold text-white">
            Let&apos;s Find Out
          </Text>
          <ArrowRight size={20} color="#fff" />
        </TouchableOpacity>

        {/* Skip Option */}
        <TouchableOpacity
          className="items-center py-3"
          onPress={() => router.replace("/(auth)/sign-in")}
          activeOpacity={0.7}>
          <Text className="font-medium text-gray-500">Skip for now</Text>
        </TouchableOpacity>
      </Animated.View>
    </SafeAreaView>
  );
}
