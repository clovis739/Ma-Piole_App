import { router } from 'expo-router';
import { ArrowLeft, Home, KeyRound, Mail } from 'lucide-react-native';
import React, { useState } from 'react';
import {
    Alert,
    Image,
    KeyboardAvoidingView,
    Platform,
    ScrollView,
    Text,
    TextInput,
    TouchableOpacity,
    View
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function ForgotPassword() {
    const [email, setEmail] = useState('');
    const [isLoading, setIsLoading] = useState(false);

    // Define stable style objects
    const scrollViewContentStyle = { flexGrow: 1 };

    const handleSendReset = async () => {
        if (!email) {
            Alert.alert('Error', 'Please enter your email address');
            return;
        }

        // Basic email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            Alert.alert('Error', 'Please enter a valid email address');
            return;
        }

        setIsLoading(true);
        // Simulate API call
        setTimeout(() => {
            setIsLoading(false);
            Alert.alert(
                'Reset Link Sent',
                `A password reset link has been sent to ${email}. Please check your inbox and spam folder.`,
                [
                    {
                        text: 'OK',
                        onPress: () => router.back()
                    }
                ]
            );
        }, 2000);
    };

    const handleBackToSignIn = () => {
        router.back();
    };

    return (
        <SafeAreaView className="flex-1 bg-white">
            <KeyboardAvoidingView
                behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                className="flex-1"
            >
                <ScrollView
                    className="flex-1"
                    showsVerticalScrollIndicator={false}
                    contentContainerStyle={scrollViewContentStyle}
                >
                    {/* Header */}
                    <View className="flex-row items-center justify-between px-6 py-4">
                        <TouchableOpacity
                            onPress={handleBackToSignIn}
                            className="items-center justify-center w-10 h-10 bg-gray-100 rounded-full"
                            activeOpacity={0.7}
                        >
                            <ArrowLeft size={20} color="#374151" />
                        </TouchableOpacity>

                        <View className="flex-row items-center">
                            <Home size={20} color="#F43F5E" />
                            <Text className="ml-2 text-lg font-bold text-gray-900">Ma Piole</Text>
                        </View>

                        <View className="w-10" />
                    </View>

                    {/* Hero Image Section */}
                    <View className="relative h-56 mx-6 mb-8">
                        <Image
                            source={{
                                uri: 'https://images.unsplash.com/photo-1555421689-491a97ff2040?w=600&h=400&fit=crop&crop=center'
                            }}
                            className="w-full h-full rounded-2xl"
                            resizeMode="cover"
                        />
                        {/* Gradient Overlay */}
                        <View className="absolute inset-0 bg-gradient-to-b from-black/20 via-black/10 to-black/50 rounded-2xl" />

                        {/* Hero Content */}
                        <View className="absolute inset-0 justify-end p-6">
                            <View className="flex-row items-center mb-2">
                                <KeyRound size={16} color="#fff" />
                                <Text className="ml-1 text-sm text-white/90">Account Recovery</Text>
                            </View>
                            <Text className="mb-2 text-2xl font-bold text-white">
                                Reset Your Password
                            </Text>
                            <Text className="text-base text-white/90">
                                We&apos;ll send you a secure link to reset it
                            </Text>
                        </View>
                    </View>

                    {/* Form Section */}
                    <View className="flex-1 px-6">
                        <View className="mb-8">
                            <Text className="mb-2 text-xl font-bold text-gray-900">
                                Enter Your Email
                            </Text>
                            <Text className="text-base leading-6 text-gray-600">
                                Enter your email address and we&apos;ll send you a secure link to reset your password.
                            </Text>
                        </View>

                        {/* Email Input */}
                        <View className="mb-8">
                            <Text className="mb-2 text-sm font-medium text-gray-700">
                                Email Address
                            </Text>
                            <View className="relative">
                                <View className="absolute left-3 top-3.5 z-10">
                                    <Mail size={20} color="#9CA3AF" />
                                </View>
                                <TextInput
                                    className="w-full h-12 pl-12 pr-4 text-gray-900 border border-gray-200 rounded-lg bg-gray-50"
                                    placeholder="Enter your email address"
                                    placeholderTextColor="#9CA3AF"
                                    value={email}
                                    onChangeText={setEmail}
                                    keyboardType="email-address"
                                    autoCapitalize="none"
                                    autoCorrect={false}
                                    autoFocus={true}
                                />
                            </View>
                        </View>

                        {/* Send Reset Button */}
                        <TouchableOpacity
                            className={`w-full h-12 rounded-lg justify-center items-center mb-6 ${isLoading ? 'bg-rose-400' : 'bg-rose-500'
                                }`}
                            onPress={handleSendReset}
                            disabled={isLoading}
                            activeOpacity={0.8}
                        >
                            <Text className="text-base font-semibold text-white">
                                {isLoading ? 'Sending Link...' : 'Send Reset Link'}
                            </Text>
                        </TouchableOpacity>

                        {/* Back to Sign In */}
                        <TouchableOpacity
                            className="items-center py-3 mb-8"
                            onPress={handleBackToSignIn}
                            activeOpacity={0.7}
                        >
                            <Text className="text-gray-600">
                                Remember your password?{' '}
                                <Text className="font-semibold text-rose-500">Back to Sign In</Text>
                            </Text>
                        </TouchableOpacity>

                        {/* Info Section */}
                        <View className="p-4 rounded-lg bg-gray-50">
                            <Text className="mb-2 text-sm font-semibold text-gray-900">
                                � What happens next?
                            </Text>
                            <View className="space-y-1">
                                <Text className="text-sm text-gray-600">• Check your email inbox for the reset link</Text>
                                <Text className="text-sm text-gray-600">• Don&apos;t forget to check your spam folder</Text>
                                <Text className="text-sm text-gray-600">• Click the link to create a new password</Text>
                                <Text className="text-sm text-gray-600">• The link will expire in 15 minutes</Text>
                            </View>
                        </View>
                    </View>
                </ScrollView>
            </KeyboardAvoidingView>
        </SafeAreaView>
    );
}