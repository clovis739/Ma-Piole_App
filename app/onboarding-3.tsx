import { router } from 'expo-router';
import { ArrowRight, CheckCircle, DollarSign, Home, Shield, X } from 'lucide-react-native';
import React, { useEffect, useRef } from 'react';
import {
    Animated,
    Text,
    TouchableOpacity,
    View
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function Onboarding3() {
    // Animation values
    const fadeAnim = useRef(new Animated.Value(0)).current;
    const slideAnim = useRef(new Animated.Value(60)).current;
    const scaleAnim = useRef(new Animated.Value(0.8)).current;
    const priceCardAnim = useRef(new Animated.Value(100)).current;
    const comparisonAnim = useRef(new Animated.Value(-50)).current;
    const checkmarkAnim = useRef(new Animated.Value(0)).current;

    useEffect(() => {
        // Entrance animations
        Animated.sequence([
            Animated.parallel([
                Animated.timing(fadeAnim, {
                    toValue: 1,
                    duration: 800,
                    useNativeDriver: true,
                }),
                Animated.timing(priceCardAnim, {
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
                Animated.timing(comparisonAnim, {
                    toValue: 0,
                    duration: 700,
                    useNativeDriver: true,
                }),
            ]),
            Animated.timing(checkmarkAnim, {
                toValue: 1,
                duration: 600,
                useNativeDriver: true,
            }),
        ]).start();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []); // Empty dependency array since animations should only run once on mount

    const handleGetStarted = () => {
        router.replace('/(auth)/sign-up');
    };

    const handleBack = () => {
        router.back();
    };

    return (
        <SafeAreaView className="flex-1 bg-gradient-to-br from-orange-50 to-amber-100">
            {/* Background Pattern */}
            <View className="absolute inset-0">
                <View className="absolute w-40 h-40 bg-orange-200 rounded-full top-16 right-12 opacity-20" />
                <View className="absolute w-32 h-32 rounded-full opacity-25 top-96 left-10 bg-amber-300" />
                <View className="absolute w-24 h-24 bg-orange-100 rounded-full bottom-24 right-8 opacity-30" />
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
                    <Home size={20} color="#F97316" />
                    <Text className="ml-2 text-lg font-bold text-gray-900">Ma Piole</Text>
                </View>

                <View className="flex-row items-center">
                    <View className="w-2 h-2 mr-1 bg-gray-300 rounded-full" />
                    <View className="w-2 h-2 mr-1 bg-gray-300 rounded-full" />
                    <View className="w-2 h-2 mr-1 bg-gray-300 rounded-full" />
                    <View className="w-2 h-2 bg-orange-500 rounded-full" />
                </View>
            </View>

            {/* Main Content */}
            <View className="flex-1 px-6 py-4">
                {/* Price Comparison Cards */}
                <Animated.View 
                    className="mb-8"
                    style={{
                        opacity: fadeAnim,
                        transform: [{ translateY: priceCardAnim }],
                    }}
                >
                    <View className="flex-row space-x-4 gap-x-2">
                        {/* Other Platforms */}
                        <View className="flex-1 p-4 bg-gray-100 border-2 border-gray-200 rounded-2xl">
                            <View className="items-center mb-3">
                                <X size={24} color="#EF4444" />
                                <Text className="mt-2 font-bold text-gray-700">Other Platforms</Text>
                            </View>
                            <View className="space-y-2">
                                <Text className="text-sm text-gray-600">• Commission fees</Text>
                                <Text className="text-sm text-gray-600">• Hidden charges</Text>
                                <Text className="text-sm text-gray-600">• Service fees</Text>
                                <Text className="text-sm text-gray-600">• Processing costs</Text>
                            </View>
                            <View className="p-3 mt-4 bg-red-100 rounded-lg">
                                <Text className="font-bold text-center text-red-700">+ Extra Fees</Text>
                            </View>
                        </View>

                        {/* Ma Piole */}
                        <View className="flex-1 p-4 bg-white border-2 border-orange-300 shadow-lg rounded-2xl">
                            <View className="items-center mb-3">
                                <Shield size={24} color="#059669" />
                                <Text className="mt-2 font-bold text-gray-900">Ma Piole</Text>
                            </View>
                            <View className="space-y-2">
                                <View className="flex-row items-center">
                                    <Animated.View style={{ opacity: checkmarkAnim }}>
                                        <CheckCircle size={16} color="#059669" />
                                    </Animated.View>
                                    <Text className="ml-2 text-sm text-gray-700">No commission</Text>
                                </View>
                                <View className="flex-row items-center">
                                    <Animated.View style={{ opacity: checkmarkAnim }}>
                                        <CheckCircle size={16} color="#059669" />
                                    </Animated.View>
                                    <Text className="ml-2 text-sm text-gray-700">No hidden fees</Text>
                                </View>
                                <View className="flex-row items-center">
                                    <Animated.View style={{ opacity: checkmarkAnim }}>
                                        <CheckCircle size={16} color="#059669" />
                                    </Animated.View>
                                    <Text className="ml-2 text-sm text-gray-700">Clear pricing</Text>
                                </View>
                                <View className="flex-row items-center">
                                    <Animated.View style={{ opacity: checkmarkAnim }}>
                                        <CheckCircle size={16} color="#059669" />
                                    </Animated.View>
                                    <Text className="ml-2 text-sm text-gray-700">XAF transparency</Text>
                                </View>
                            </View>
                            <View className="p-3 mt-4 bg-green-100 rounded-lg">
                                <Text className="font-bold text-center text-green-700">Always Free</Text>
                            </View>
                        </View>
                    </View>
                </Animated.View>

                {/* Title Section */}
                <Animated.View 
                    className="items-center mb-4"
                    style={{
                        opacity: fadeAnim,
                        transform: [
                            { translateY: slideAnim },
                            { scale: scaleAnim }
                        ],
                    }}
                >
                    <View className="flex-row items-center mb-3">
                        <DollarSign size={32} color="#F97316" />
                        <Text className="ml-3 text-2xl font-bold text-gray-900">
                            Transparent Pricing
                        </Text>
                    </View>
                    
                    <Text className="mb-4 text-2xl font-bold text-center text-orange-600">
                        with No Hidden Fees
                    </Text>
                    
                    <Text className="px-2 text-lg leading-7 text-center text-gray-600">
                        What you see is what you pay. No surprise charges, no commission fees. 
                        Just honest, transparent pricing in XAF for every property.
                    </Text>
                </Animated.View>

                {/* Pricing Benefits */}
                <Animated.View 
                    className="mb-8"
                    style={{
                        opacity: fadeAnim,
                        transform: [{ translateY: comparisonAnim }],
                    }}
                >
                    <View className="p-6 shadow-sm bg-white/80 backdrop-blur-sm rounded-2xl">
                        <Text className="mb-4 text-lg font-bold text-center text-gray-900">
                            💰 What This Means for You
                        </Text>
                        
                        <View className="space-y-3">
                            <View className="flex-row items-center">
                                <View className="items-center justify-center w-8 h-8 mr-3 bg-orange-100 rounded-full">
                                    <Text className="text-sm font-bold text-orange-600">✓</Text>
                                </View>
                                <Text className="flex-1 text-gray-700">
                                    <Text className="font-semibold">No Commission:</Text> Connect directly without extra costs
                                </Text>
                            </View>
                            
                            <View className="flex-row items-center">
                                <View className="items-center justify-center w-8 h-8 mr-3 bg-blue-100 rounded-full">
                                    <Text className="text-sm font-bold text-blue-600">✓</Text>
                                </View>
                                <Text className="flex-1 text-gray-700">
                                    <Text className="font-semibold">Clear XAF Pricing:</Text> All costs displayed upfront
                                </Text>
                            </View>
                            
                            <View className="flex-row items-center">
                                <View className="items-center justify-center w-8 h-8 mr-3 bg-green-100 rounded-full">
                                    <Text className="text-sm font-bold text-green-600">✓</Text>
                                </View>
                                <Text className="flex-1 text-gray-700">
                                    <Text className="font-semibold">No Surprises:</Text> Budget confidently for your move
                                </Text>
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
                {/* Get Started Button */}
                <TouchableOpacity
                    className="flex-row items-center justify-center mb-4 bg-orange-500 shadow-lg h-14 rounded-2xl"
                    onPress={handleGetStarted}
                    activeOpacity={0.8}
                    style={{
                        shadowColor: '#F97316',
                        shadowOffset: { width: 0, height: 4 },
                        shadowOpacity: 0.3,
                        shadowRadius: 8,
                        elevation: 8,
                    }}
                >
                    <Text className="mr-2 text-lg font-semibold text-white">
                        Get Started Now!
                    </Text>
                    <ArrowRight size={20} color="#fff" />
                </TouchableOpacity>

                {/* Sign In Option */}
                <TouchableOpacity
                    className="items-center py-3"
                    onPress={() => router.replace('/(auth)/sign-in')}
                    activeOpacity={0.7}
                >
                    <Text className="text-gray-600">
                        Already have an account?{' '}
                        <Text className="font-semibold text-orange-500">Sign In</Text>
                    </Text>
                </TouchableOpacity>
            </Animated.View>
        </SafeAreaView>
    );
}