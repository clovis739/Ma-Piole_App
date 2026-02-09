import { router } from 'expo-router';
import { ArrowRight, Home, MessageCircle, Phone, Video } from 'lucide-react-native';
import React, { useEffect, useRef } from 'react';
import {
    Animated,
    Image,
    ScrollView,
    Text,
    TouchableOpacity,
    View
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function Onboarding2() {
    // Animation values
    const fadeAnim = useRef(new Animated.Value(0)).current;
    const slideAnim = useRef(new Animated.Value(60)).current;
    const scaleAnim = useRef(new Animated.Value(0.8)).current;
    const imageSlideAnim = useRef(new Animated.Value(100)).current;
    const chatBubbleAnim = useRef(new Animated.Value(-30)).current;
    const phoneIconAnim = useRef(new Animated.Value(30)).current;

    useEffect(() => {
        // Entrance animations
        Animated.sequence([
            Animated.parallel([
                Animated.timing(fadeAnim, {
                    toValue: 1,
                    duration: 800,
                    useNativeDriver: true,
                }),
                Animated.timing(imageSlideAnim, {
                    toValue: 0,
                    duration: 900,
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
                Animated.timing(chatBubbleAnim, {
                    toValue: 0,
                    duration: 700,
                    useNativeDriver: true,
                }),
                Animated.timing(phoneIconAnim, {
                    toValue: 0,
                    duration: 800,
                    useNativeDriver: true,
                }),
            ]),
        ]).start();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []); // Empty dependency array since animations should only run once on mount

    const handleNext = () => {
        router.push('./onboarding-3');
    };

    const handleBack = () => {
        router.back();
    };

    return (
        <SafeAreaView className="flex-1 bg-gradient-to-br from-blue-50 to-indigo-100">
            {/* Background Pattern */}
            <View className="absolute inset-0">
                <View className="absolute w-32 h-32 bg-blue-200 rounded-full top-16 right-8 opacity-15" />
                <View className="absolute w-20 h-20 bg-indigo-300 rounded-full opacity-20 top-60 left-6" />
                <View className="absolute w-24 h-24 bg-blue-100 rounded-full opacity-25 bottom-20 right-4" />
            </View>

            {/* Header */}
            <View className="flex-row items-center justify-between px-6 py-3">
                <TouchableOpacity 
                    onPress={handleBack}
                    className="items-center justify-center w-10 h-10 rounded-full bg-white/80"
                    activeOpacity={0.7}
                >
                    <Text className="text-lg font-bold text-gray-700">←</Text>
                </TouchableOpacity>

                <View className="flex-row items-center">
                    <Home size={18} color="#3B82F6" />
                    <Text className="ml-2 text-lg font-bold text-gray-900">Ma Piole</Text>
                </View>

                <View className="flex-row items-center">
                    <View className="w-2 h-2 mr-1 bg-gray-300 rounded-full" />
                    <View className="w-2 h-2 mr-1 bg-gray-300 rounded-full" />
                    <View className="w-2 h-2 mr-1 bg-blue-500 rounded-full" />
                    <View className="w-2 h-2 bg-gray-300 rounded-full" />
                </View>
            </View>

            {/* Scrollable Content */}
            <ScrollView 
                className="flex-1"
                showsVerticalScrollIndicator={false}
                contentContainerStyle={{ paddingBottom: 120 }}
            >
                <View className="px-6">
                    {/* Hero Section with Chat Interface */}
                    <Animated.View 
                        className="items-center mt-2 mb-6"
                        style={{
                            opacity: fadeAnim,
                            transform: [{ translateY: imageSlideAnim }],
                        }}
                    >
                        <View className="relative w-full">
                            {/* Landlord Profile */}
                            <Image
                                source={{
                                    uri: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face'
                                }}
                                className="w-16 h-16 mx-auto mb-3 border-white rounded-full shadow-md border-3"
                                resizeMode="cover"
                            />
                            
                            {/* Landlord Info */}
                            <View className="items-center mb-4">
                                <Text className="text-lg font-bold text-gray-900">Jean-Paul Mbongo</Text>
                                <Text className="text-sm text-gray-600">Property Owner • Douala</Text>
                                <View className="flex-row items-center mt-1">
                                    <View className="w-2 h-2 mr-2 bg-green-400 rounded-full" />
                                    <Text className="text-xs font-medium text-green-600">Online now</Text>
                                </View>
                            </View>

                            {/* Chat Bubbles */}
                            <Animated.View 
                                className="space-y-2"
                                style={{
                                    transform: [{ translateY: chatBubbleAnim }],
                                }}
                            >
                                {/* Landlord Message */}
                                <View className="flex-row items-end mb-2">
                                    <View className="max-w-xs p-3 bg-white shadow-sm rounded-xl rounded-bl-md">
                                        <Text className="text-sm leading-5 text-gray-800">
                                            Hello! The apartment is available for viewing this weekend. When would be convenient?
                                        </Text>
                                        <Text className="mt-1 text-xs text-gray-500">2 min ago</Text>
                                    </View>
                                </View>

                                {/* User Message */}
                                <View className="flex-row items-end justify-end">
                                    <View className="max-w-xs p-3 bg-blue-500 shadow-sm rounded-xl rounded-br-md">
                                        <Text className="text-sm leading-5 text-white">
                                            Saturday afternoon works! Can we schedule around 2 PM?
                                        </Text>
                                        <Text className="mt-1 text-xs text-blue-100">Just now</Text>
                                    </View>
                                </View>
                            </Animated.View>
                        </View>
                    </Animated.View>

                    {/* Title Section */}
                    <Animated.View 
                        className="items-center mb-6"
                        style={{
                            opacity: fadeAnim,
                            transform: [
                                { translateY: slideAnim },
                                { scale: scaleAnim }
                            ],
                        }}
                    >
                        <View className="flex-row items-center justify-center mb-3">
                            <MessageCircle size={28} color="#3B82F6" />
                            <View className="flex-row items-center gap-1">
                                <Text className="ml-2 text-2xl font-bold text-gray-900">
                                    Direct Contact
                                </Text>
                                <Text className="text-2xl font-bold text-blue-600">
                                    with Landlords
                                </Text>
                            </View>
                        </View>
                        
                        <Text className="px-4 text-base leading-6 text-center text-gray-600">
                            Skip the middleman and connect directly with property owners. 
                            Get instant responses and build genuine relationships.
                        </Text>
                    </Animated.View>

                    {/* Communication Features */}
                    <Animated.View 
                        className="mb-6"
                        style={{
                            opacity: fadeAnim,
                            transform: [{ translateY: phoneIconAnim }],
                        }}
                    >
                        <View className="space-y-3">
                            {/* Feature 1 */}
                            <View className="flex-row items-center p-4 shadow-sm bg-white/90 backdrop-blur-sm rounded-xl">
                                <View className="items-center justify-center mr-3 bg-blue-100 rounded-full w-11 h-11">
                                    <MessageCircle size={22} color="#3B82F6" />
                                </View>
                                <View className="flex-1">
                                    <Text className="mb-1 font-semibold text-gray-900">Instant Messaging</Text>
                                    <Text className="text-sm text-gray-600">Real-time chat with property owners</Text>
                                </View>
                            </View>

                            {/* Feature 2 */}
                            <View className="flex-row items-center p-4 shadow-sm bg-white/90 backdrop-blur-sm rounded-xl">
                                <View className="items-center justify-center mr-3 bg-green-100 rounded-full w-11 h-11">
                                    <Phone size={22} color="#059669" />
                                </View>
                                <View className="flex-1">
                                    <Text className="mb-1 font-semibold text-gray-900">Direct Calling</Text>
                                    <Text className="text-sm text-gray-600">One-tap calling to schedule visits</Text>
                                </View>
                            </View>

                            {/* Feature 3 */}
                            <View className="flex-row items-center p-4 shadow-sm bg-white/90 backdrop-blur-sm rounded-xl">
                                <View className="items-center justify-center mr-3 bg-purple-100 rounded-full w-11 h-11">
                                    <Video size={22} color="#7C3AED" />
                                </View>
                                <View className="flex-1">
                                    <Text className="mb-1 font-semibold text-gray-900">Video Tours</Text>
                                    <Text className="text-sm text-gray-600">Live virtual property walkthroughs</Text>
                                </View>
                            </View>
                        </View>
                    </Animated.View>
                </View>
            </ScrollView>

            {/* Fixed Bottom Navigation */}
            <Animated.View 
                className="absolute bottom-0 left-0 right-0 px-6 pt-4 pb-6 bg-gradient-to-t from-indigo-100 via-indigo-50/80 to-transparent"
                style={{
                    opacity: fadeAnim,
                }}
            >
                {/* Next Button */}
                <TouchableOpacity
                    className="flex-row items-center justify-center h-12 mb-3 bg-blue-500 shadow-lg rounded-xl"
                    onPress={handleNext}
                    activeOpacity={0.8}
                    style={{
                        shadowColor: '#3B82F6',
                        shadowOffset: { width: 0, height: 3 },
                        shadowOpacity: 0.25,
                        shadowRadius: 6,
                        elevation: 6,
                    }}
                >
                    <Text className="mr-2 text-lg font-semibold text-white">
                        Perfect for Me!
                    </Text>
                    <ArrowRight size={18} color="#fff" />
                </TouchableOpacity>

                {/* Skip Option */}
                <TouchableOpacity
                    className="items-center py-2"
                    onPress={() => router.replace('/(auth)/sign-in')}
                    activeOpacity={0.7}
                >
                    <Text className="font-medium text-gray-500">
                        Skip onboarding
                    </Text>
                </TouchableOpacity>
            </Animated.View>
        </SafeAreaView>
    );
}