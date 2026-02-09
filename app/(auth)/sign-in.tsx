import { LinearGradient } from "expo-linear-gradient";
import { router } from "expo-router";
import { Eye, EyeOff, Lock, Mail, MapPin } from "lucide-react-native";
import React, { useState } from "react";
import {
  ActivityIndicator,
  Alert,
  Image,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function SignIn() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSignIn = async () => {
    if (!email || !password) {
      Alert.alert("Error", "Please fill in all fields");
      return;
    }

    setIsLoading(true);
    // Simulate API call
    setTimeout(() => {
      setIsLoading(false);
      // Navigate to main app
      router.replace("/(tabs)");
    }, 1500);
  };

  return (
    <SafeAreaView className="flex-1 bg-white">
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        className="flex-1">
        <ScrollView
          className="flex-1"
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ flexGrow: 1 }}>
          {/* Hero Image Section */}
          <View className="relative h-80">
            <Image
              source={{
                uri: "https://images.unsplash.com/photo-1582407947304-fd86f028f716?w=800&h=600&fit=crop&crop=center",
              }}
              className="w-full h-full"
              resizeMode="cover"
            />
            {/* Gradient Overlay */}

            <LinearGradient
              colors={["#00000030", "#00000020", "#00000070", "#00000090"]}
              style={{ position: "absolute", inset: 0 }}
            />

            {/* Hero Content */}
            <View className="absolute inset-0 justify-end p-6">
              <View className="flex-row items-center mb-2">
                <MapPin size={16} color="#fff" />
                <Text className="ml-1 text-sm text-white/90">
                  Douala, Cameroon
                </Text>
              </View>
              <Text className="mb-2 text-3xl font-bold text-white">
                Welcome Back to Ma Piole
              </Text>
              <Text className="text-base text-white/90">
                Your gateway to finding the perfect rental home
              </Text>
            </View>
          </View>

          {/* Sign In Form */}
          <View className="flex-1 px-6 py-8">
            <View className="mb-8">
              <Text className="mb-2 text-2xl font-bold text-gray-900">
                Sign In to Your Account
              </Text>
              <Text className="text-base text-gray-600">
                Continue your search for the perfect rental property
              </Text>
            </View>

            {/* Email Input */}
            <View className="mb-4">
              <Text className="mb-2 text-sm font-medium text-gray-700">
                Email Address
              </Text>
              <View className="relative">
                <View className="absolute left-3 top-3.5 z-10">
                  <Mail size={20} color="#9CA3AF" />
                </View>
                <TextInput
                  className="w-full h-12 pl-12 pr-4 text-gray-900 border border-gray-200 rounded-lg bg-gray-50"
                  placeholder="Enter your email"
                  placeholderTextColor="#9CA3AF"
                  value={email}
                  onChangeText={setEmail}
                  keyboardType="email-address"
                  autoCapitalize="none"
                  autoCorrect={false}
                />
              </View>
            </View>

            {/* Password Input */}
            <View className="mb-6">
              <Text className="mb-2 text-sm font-medium text-gray-700">
                Password
              </Text>
              <View className="relative">
                <View className="absolute left-3 top-3.5 z-10">
                  <Lock size={20} color="#9CA3AF" />
                </View>
                <TextInput
                  className="w-full h-12 pl-12 pr-12 text-gray-900 border border-gray-200 rounded-lg bg-gray-50"
                  placeholder="Enter your password"
                  placeholderTextColor="#9CA3AF"
                  value={password}
                  onChangeText={setPassword}
                  secureTextEntry={!showPassword}
                  autoCapitalize="none"
                  autoCorrect={false}
                />
                <TouchableOpacity
                  className="absolute right-3 top-3.5"
                  onPress={() => setShowPassword(!showPassword)}
                  activeOpacity={0.7}>
                  {showPassword ? (
                    <EyeOff size={20} color="#9CA3AF" />
                  ) : (
                    <Eye size={20} color="#9CA3AF" />
                  )}
                </TouchableOpacity>
              </View>
            </View>

            {/* Forgot Password */}
            <View className="flex-row justify-end mb-8">
              <TouchableOpacity
                onPress={() => router.push("/(auth)/forgot-password")}
                activeOpacity={0.7}>
                <Text className="font-medium" style={{ color: "#0044EA" }}>
                  Forgot Password?
                </Text>
              </TouchableOpacity>
            </View>

            {/* Sign In Button */}
            <TouchableOpacity
              className={`w-full h-12 rounded-lg justify-center items-center`}
              style={{ backgroundColor: isLoading ? "#E6F0FF" : "#0044EA" }}
              onPress={handleSignIn}
              disabled={isLoading}
              activeOpacity={0.8}>
              {isLoading ? (
                <ActivityIndicator size="small" color="#fff" />
              ) : (
                <Text className="text-base font-semibold text-white">
                  Sign In
                </Text>
              )}
            </TouchableOpacity>

            {/* Divider */}
            <View className="flex-row items-center my-8">
              <View className="flex-1 h-px bg-gray-200" />
              <Text className="px-4 text-sm text-gray-500">
                Or continue with
              </Text>
              <View className="flex-1 h-px bg-gray-200" />
            </View>

            {/* Social Sign In */}
            <View className="flex-row gap-4 mb-8">
              <TouchableOpacity
                className="flex-row items-center justify-center flex-1 h-12 bg-white border border-gray-200 rounded-lg"
                activeOpacity={0.7}>
                <Text className="mr-2 text-2xl">🇬</Text>
                <Text className="font-medium text-gray-700">Google</Text>
              </TouchableOpacity>
              <TouchableOpacity
                className="flex-row items-center justify-center flex-1 h-12 bg-white border border-gray-200 rounded-lg"
                activeOpacity={0.7}>
                <Text className="mr-2 text-2xl">📱</Text>
                <Text className="font-medium text-gray-700">Phone</Text>
              </TouchableOpacity>
            </View>

            {/* Sign Up Link */}
            <View className="flex-row items-center justify-center">
              <Text className="text-gray-600">Don&apos;t have an account?</Text>
              <TouchableOpacity
                className="ml-1"
                onPress={() => router.push("/(auth)/sign-up")}
                activeOpacity={0.7}>
                <Text className="font-semibold" style={{ color: "#0044EA" }}>
                  Sign Up
                </Text>
              </TouchableOpacity>
            </View>

            {/* Tenant Benefits */}
            <View
              className="p-4 mt-8 rounded-lg"
              style={{ backgroundColor: "#E6F0FF" }}>
              <Text
                className="mb-2 text-sm font-semibold"
                style={{ color: "#0044EA" }}>
                🏠 Why Choose Ma Piole for Renting?
              </Text>
              <View className="space-y-1">
                <Text className="text-sm" style={{ color: "#0044EA" }}>
                  • Verified property listings
                </Text>
                <Text className="text-sm" style={{ color: "#0044EA" }}>
                  • Direct contact with landlords
                </Text>
                <Text className="text-sm" style={{ color: "#0044EA" }}>
                  • Virtual tours available
                </Text>
                <Text className="text-sm" style={{ color: "#0044EA" }}>
                  • Transparent pricing in XAF
                </Text>
                {/* add a trial link to send to home screen directly */}
                {/* <TouchableOpacity
                                    onPress={() => router.push('/(tabs)')}
                                    activeOpacity={0.7}
                                >
                                    <Text className="font-medium text-rose-500">
                                        Try Ma Piole without an account
                                    </Text>
                                </TouchableOpacity> */}
              </View>
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
