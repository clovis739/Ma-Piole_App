import { router } from 'expo-router';
import { ArrowLeft, Home, Mail, RefreshCw, Send } from 'lucide-react-native';
import React, { useEffect, useState } from 'react';
import {
    Alert,
    Image,
    KeyboardAvoidingView,
    Platform,
    ScrollView,
    Text,
    TouchableOpacity,
    View
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function VerifyEmail() {
    // This would typically come from props or route params
    const [userEmail] = useState('user@example.com'); // Replace with actual email
    const [isLoading, setIsLoading] = useState(false);
    const [isResending, setIsResending] = useState(false);
    const [resendCooldown, setResendCooldown] = useState(0);
    const [verificationSent, setVerificationSent] = useState(false);

    // Define stable style objects
    const scrollViewContentStyle = { flexGrow: 1 };

    // Cooldown timer for resend button
    useEffect(() => {
        let interval: ReturnType<typeof setInterval> | undefined;
        if (resendCooldown > 0) {
            interval = setInterval(() => {
                setResendCooldown((prev) => prev - 1);
            }, 1000);
        }
        return () => {
            if (interval) clearInterval(interval);
        };
    }, [resendCooldown]);

    const handleSendVerification = async () => {
        setIsLoading(true);
        // Simulate API call
        setTimeout(() => {
            setIsLoading(false);
            setVerificationSent(true);
            setResendCooldown(60); // 60 second cooldown
            Alert.alert(
                'Verification Email Sent',
                `We've sent a verification link to ${userEmail}. Please check your inbox and spam folder.`
            );
        }, 2000);
    };

    const handleResendEmail = async () => {
        if (resendCooldown > 0) return;

        setIsResending(true);
        // Simulate API call
        setTimeout(() => {
            setIsResending(false);
            setResendCooldown(60); // 60 second cooldown
            Alert.alert(
                'Verification Email Resent',
                `Another verification link has been sent to ${userEmail}.`
            );
        }, 1500);
    };

    const handleBack = () => {
        router.back();
    };

    const handleChangeEmail = () => {
        // Navigate back to sign up to change email
        Alert.alert(
            'Change Email',
            'You will need to go back to the sign up screen to change your email address.',
            [
                { text: 'Cancel', style: 'cancel' },
                { text: 'Go Back', onPress: () => router.back() }
            ]
        );
    };

    const handleCheckLater = () => {
        // Navigate to sign in screen
        router.replace('/(auth)/sign-in');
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
                            onPress={handleBack}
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
                                uri: 'https://images.unsplash.com/photo-1596526131083-e8c633c948d2?w=600&h=400&fit=crop&crop=center'
                            }}
                            className="w-full h-full rounded-2xl"
                            resizeMode="cover"
                        />
                        {/* Gradient Overlay */}
                        <View className="absolute inset-0 bg-gradient-to-b from-black/20 via-black/10 to-black/50 rounded-2xl" />

                        {/* Hero Content */}
                        <View className="absolute inset-0 justify-end p-6">
                            <View className="flex-row items-center mb-2">
                                <Mail size={16} color="#fff" />
                                <Text className="ml-1 text-sm text-white/90">Email Verification</Text>
                            </View>
                            <Text className="mb-2 text-2xl font-bold text-white">
                                Verify Your Email
                            </Text>
                            <Text className="text-base text-white/90">
                                We need to confirm your email address
                            </Text>
                        </View>
                    </View>

                    {/* Content Section */}
                    <View className="flex-1 px-6">
                        <View className="mb-8">
                            <Text className="mb-2 text-xl font-bold text-gray-900">
                                Check Your Email
                            </Text>
                            <Text className="text-base leading-6 text-gray-600">
                                We&apos;ll send a verification link to your email address to confirm your account.
                            </Text>
                        </View>

                        {/* Email Display */}
                        <View className="p-4 mb-8 border border-gray-200 rounded-lg bg-gray-50">
                            <Text className="mb-1 text-sm font-medium text-gray-700">
                                Email Address
                            </Text>
                            <View className="flex-row items-center justify-between">
                                <Text className="text-base font-medium text-gray-900">
                                    {userEmail}
                                </Text>
                                <TouchableOpacity
                                    onPress={handleChangeEmail}
                                    activeOpacity={0.7}
                                >
                                    <Text className="text-sm font-medium text-rose-500">
                                        Change
                                    </Text>
                                </TouchableOpacity>
                            </View>
                        </View>

                        {/* Send Verification Button */}
                        {!verificationSent ? (
                            <TouchableOpacity
                                className={`w-full h-12 rounded-lg justify-center items-center mb-6 ${isLoading ? 'bg-rose-400' : 'bg-rose-500'
                                    }`}
                                onPress={handleSendVerification}
                                disabled={isLoading}
                                activeOpacity={0.8}
                            >
                                <View className="flex-row items-center">
                                    <Send size={18} color="#fff" />
                                    <Text className="ml-2 text-base font-semibold text-white">
                                        {isLoading ? 'Sending Verification...' : 'Send Verification Email'}
                                    </Text>
                                </View>
                            </TouchableOpacity>
                        ) : (
                            <View className="mb-6 space-y-3">
                                {/* Resend Button */}
                                <TouchableOpacity
                                    className={`w-full h-12 rounded-lg justify-center items-center ${isResending || resendCooldown > 0 ? 'bg-gray-300' : 'bg-rose-500'
                                        }`}
                                    onPress={handleResendEmail}
                                    disabled={isResending || resendCooldown > 0}
                                    activeOpacity={0.8}
                                >
                                    <View className="flex-row items-center">
                                        <RefreshCw size={18} color="#fff" />
                                        <Text className="ml-2 text-base font-semibold text-white">
                                            {isResending
                                                ? 'Resending...'
                                                : resendCooldown > 0
                                                    ? `Resend in ${resendCooldown}s`
                                                    : 'Resend Email'
                                            }
                                        </Text>
                                    </View>
                                </TouchableOpacity>

                                {/* Check Later Button */}
                                <TouchableOpacity
                                    className="items-center justify-center w-full h-12 border border-gray-200 rounded-lg"
                                    onPress={handleCheckLater}
                                    activeOpacity={0.8}
                                >
                                    <Text className="text-base font-medium text-gray-700">
                                        I&apos;ll Check Later
                                    </Text>
                                </TouchableOpacity>
                            </View>
                        )}

                        {/* Instructions */}
                        <View className="p-4 mb-8 rounded-lg bg-blue-50">
                            <Text className="mb-2 text-sm font-semibold text-blue-900">
                                📧 What to do next?
                            </Text>
                            <View className="space-y-1">
                                <Text className="text-sm text-blue-700">• Check your email inbox for the verification link</Text>
                                <Text className="text-sm text-blue-700">• Don&apos;t forget to check your spam/junk folder</Text>
                                <Text className="text-sm text-blue-700">• Click the verification link to activate your account</Text>
                                <Text className="text-sm text-blue-700">• The verification link expires in 24 hours</Text>
                                <Text className="text-sm text-blue-700">• Return to sign in once verified</Text>
                            </View>
                        </View>

                        {/* Help Section */}
                        <View className="p-4 mb-8 rounded-lg bg-gray-50">
                            <Text className="mb-2 text-sm font-semibold text-gray-900">
                                ❓ Need Help?
                            </Text>
                            <View className="space-y-1">
                                <Text className="text-sm text-gray-600">• Make sure you entered the correct email address</Text>
                                <Text className="text-sm text-gray-600">• Check if your email provider blocks verification emails</Text>
                                <Text className="text-sm text-gray-600">• Add our email to your contacts list</Text>
                                <Text className="text-sm text-gray-600">• Contact support if you continue having issues</Text>
                            </View>
                        </View>
                    </View>
                </ScrollView>
            </KeyboardAvoidingView>
        </SafeAreaView>
    );
}