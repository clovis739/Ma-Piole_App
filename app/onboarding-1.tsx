import { router } from 'expo-router';
import { ArrowRight, CheckCircle, Home, Shield, Star, Verified } from 'lucide-react-native';
import React, { useEffect, useRef } from 'react';
import {
    Animated,
    Image,
    Text,
    TouchableOpacity,
    View
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function Onboarding1() {
    // Animation values
    const fadeAnim = useRef(new Animated.Value(0)).current;
    const slideAnim = useRef(new Animated.Value(60)).current;
    const scaleAnim = useRef(new Animated.Value(0.8)).current;
    const imageSlideAnim = useRef(new Animated.Value(-100)).current;
    const cardSlideAnim = useRef(new Animated.Value(100)).current;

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
                Animated.timing(cardSlideAnim, {
                    toValue: 0,
                    duration: 700,
                    useNativeDriver: true,
                }),
            ]),
        ]).start();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []); // Empty dependency array since animations should only run once on mount

    const handleNext = () => {
        router.push('./onboarding-2');
    };

    const handleBack = () => {
        router.back();
    };

    return (
        <SafeAreaView className="flex-1 bg-gradient-to-br from-green-50 to-emerald-100">
            {/* Background Pattern */}
            <View className="absolute inset-0">
                <View className="absolute w-40 h-40 bg-green-200 rounded-full top-16 right-8 opacity-20" />
                <View className="absolute rounded-full opacity-25 top-60 left-6 w-28 h-28 bg-emerald-300" />
                <View className="absolute w-32 h-32 bg-green-100 rounded-full bottom-40 right-12 opacity-30" />
            </View>

            {/* Header */}
            <View className="flex-row items-center justify-between px-6 py-4">
                <TouchableOpacity 
                    onPress={handleBack}
                    className="items-center justify-center w-10 h-10 rounded-full bg-white/80"
                    activeOpacity={0.7}
                >
                    <Text className="text-lg font-bold text-gray-700">←</Text>
                </TouchableOpacity>

                <View className="flex-row items-center">
                    <Home size={20} color="#059669" />
                    <Text className="ml-2 text-lg font-bold text-gray-900">Ma Piole</Text>
                </View>

                <View className="flex-row items-center">
                    <View className="w-2 h-2 mr-1 bg-gray-300 rounded-full" />
                    <View className="w-2 h-2 mr-1 bg-green-500 rounded-full" />
                    <View className="w-2 h-2 mr-1 bg-gray-300 rounded-full" />
                    <View className="w-2 h-2 bg-gray-300 rounded-full" />
                </View>
            </View>

            {/* Main Content */}
            <View className="flex-1 px-6 py-4">
                {/* Hero Section */}
                <Animated.View 
                    className="items-center mb-8"
                    style={{
                        opacity: fadeAnim,
                        transform: [{ translateX: imageSlideAnim }],
                    }}
                >
                    <View className="relative">
                        {/* Main Property Image */}
                        <Image
                            source={{
                                uri: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=600&h=350&fit=crop&crop=center'
                            }}
                            className="w-full h-48 rounded-3xl"
                            resizeMode="cover"
                        />
                        
                        {/* Verification Badge */}
                        <View className="absolute flex-row items-center px-3 py-2 bg-green-500 rounded-full shadow-lg top-4 left-4">
                            <Verified size={16} color="#fff" />
                            <Text className="ml-1 text-sm font-bold text-white">VERIFIED</Text>
                        </View>

                        {/* Rating Badge */}
                        <View className="absolute flex-row items-center px-3 py-2 rounded-full top-4 right-4 bg-white/95 backdrop-blur-sm">
                            <Star size={14} color="#F59E0B" fill="#F59E0B" />
                            <Text className="ml-1 text-sm font-bold text-gray-800">4.8</Text>
                        </View>

                        {/* Price Badge */}
                        <View className="absolute px-4 py-2 rounded-full bottom-4 right-4 bg-gray-900/80 backdrop-blur-sm">
                            <Text className="font-bold text-white">150,000 XAF/mo</Text>
                        </View>
                    </View>
                </Animated.View>

                {/* Title Section */}
                <Animated.View 
                    className="items-center mb-8"
                    style={{
                        opacity: fadeAnim,
                        transform: [
                            { translateY: slideAnim },
                            { scale: scaleAnim }
                        ],
                    }}
                >
                    <View className="flex-row items-center mb-4">
                        <Shield size={32} color="#059669" />
                        <Text className="ml-3 text-3xl font-bold text-gray-900">
                            Verified Property
                        </Text>
                    </View>
                    
                    <Text className="mb-4 text-3xl font-bold text-green-600">
                        Listings
                    </Text>
                    
                    <Text className="px-2 text-lg leading-7 text-center text-gray-600">
                        Every property on Ma Piole is carefully verified by our team. 
                        No fake listings, no surprises - just genuine homes waiting for you.
                    </Text>
                </Animated.View>

                {/* Verification Features */}
                <Animated.View 
                    className="mb-8"
                    style={{
                        opacity: fadeAnim,
                        transform: [{ translateY: cardSlideAnim }],
                    }}
                >
                    <View className="space-y-4">
                        {/* Feature 1 */}
                        <View className="flex-row items-center p-4 shadow-sm bg-white/80 backdrop-blur-sm rounded-2xl">
                            <View className="items-center justify-center w-12 h-12 mr-4 bg-green-100 rounded-full">
                                <CheckCircle size={24} color="#059669" />
                            </View>
                            <View className="flex-1">
                                <Text className="mb-1 font-semibold text-gray-900">Property Inspection</Text>
                                <Text className="text-sm text-gray-600">Physical verification of every listing</Text>
                            </View>
                        </View>

                        {/* Feature 2 */}
                        <View className="flex-row items-center p-4 shadow-sm bg-white/80 backdrop-blur-sm rounded-2xl">
                            <View className="items-center justify-center w-12 h-12 mr-4 bg-blue-100 rounded-full">
                                <Text className="text-lg">📋</Text>
                            </View>
                            <View className="flex-1">
                                <Text className="mb-1 font-semibold text-gray-900">Document Verification</Text>
                                <Text className="text-sm text-gray-600">Confirmed ownership and legal status</Text>
                            </View>
                        </View>

                        {/* Feature 3 */}
                        <View className="flex-row items-center p-4 shadow-sm bg-white/80 backdrop-blur-sm rounded-2xl">
                            <View className="items-center justify-center w-12 h-12 mr-4 bg-purple-100 rounded-full">
                                <Text className="text-lg">📸</Text>
                            </View>
                            <View className="flex-1">
                                <Text className="mb-1 font-semibold text-gray-900">Authentic Photos</Text>
                                <Text className="text-sm text-gray-600">Real, recent photos of the property</Text>
                            </View>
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
                }}
            >
                {/* Next Button */}
                <TouchableOpacity
                    className="flex-row items-center justify-center mb-4 bg-green-500 shadow-lg h-14 rounded-2xl"
                    onPress={handleNext}
                    activeOpacity={0.8}
                    style={{
                        shadowColor: '#059669',
                        shadowOffset: { width: 0, height: 4 },
                        shadowOpacity: 0.3,
                        shadowRadius: 8,
                        elevation: 8,
                    }}
                >
                    <Text className="mr-2 text-lg font-semibold text-white">
                        That&apos;s Great!
                    </Text>
                    <ArrowRight size={20} color="#fff" />
                </TouchableOpacity>

                {/* Skip Option */}
                <TouchableOpacity
                    className="items-center py-3"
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