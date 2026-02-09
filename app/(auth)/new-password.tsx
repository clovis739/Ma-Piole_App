import { router } from 'expo-router';
import { ArrowLeft, Eye, EyeOff, Home, KeyRound, Lock } from 'lucide-react-native';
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

export default function NewPassword() {
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const [isLoading, setIsLoading] = useState(false);

    // Define stable style objects
    const scrollViewContentStyle = { flexGrow: 1 };

    const validatePassword = (pass: string) => {
        const minLength = pass.length >= 8;
        const hasUpperCase = /[A-Z]/.test(pass);
        const hasLowerCase = /[a-z]/.test(pass);
        const hasNumbers = /\d/.test(pass);
        const hasSpecialChar = /[!@#$%^&*(),.?":{}|<>]/.test(pass);

        return {
            minLength,
            hasUpperCase,
            hasLowerCase,
            hasNumbers,
            hasSpecialChar,
            isValid: minLength && hasUpperCase && hasLowerCase && hasNumbers && hasSpecialChar
        };
    };

    const handleUpdatePassword = async () => {
        if (!password || !confirmPassword) {
            Alert.alert('Error', 'Please fill in both password fields');
            return;
        }

        const validation = validatePassword(password);
        if (!validation.isValid) {
            Alert.alert('Error', 'Please ensure your password meets all the requirements');
            return;
        }

        if (password !== confirmPassword) {
            Alert.alert('Error', 'Passwords do not match');
            return;
        }

        setIsLoading(true);
        // Simulate API call
        setTimeout(() => {
            setIsLoading(false);
            Alert.alert(
                'Password Updated',
                'Your password has been successfully updated. You can now sign in with your new password.',
                [
                    {
                        text: 'Continue to Sign In',
                        onPress: () => router.replace('/(auth)/sign-in')
                    }
                ]
            );
        }, 2000);
    };

    const handleBack = () => {
        router.back();
    };

    const passwordValidation = validatePassword(password);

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
                                uri: 'https://images.unsplash.com/photo-1618044733300-9472054094ee?w=600&h=400&fit=crop&crop=center'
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
                                <Text className="ml-1 text-sm text-white/90">Secure Setup</Text>
                            </View>
                            <Text className="mb-2 text-2xl font-bold text-white">
                                Create New Password
                            </Text>
                            <Text className="text-base text-white/90">
                                Set a strong password for your account
                            </Text>
                        </View>
                    </View>

                    {/* Form Section */}
                    <View className="flex-1 px-6">
                        <View className="mb-8">
                            <Text className="mb-2 text-xl font-bold text-gray-900">
                                Set Your New Password
                            </Text>
                            <Text className="text-base leading-6 text-gray-600">
                                Choose a strong password that you&apos;ll remember. Make sure it meets all the security requirements below.
                            </Text>
                        </View>

                        {/* Password Input */}
                        <View className="mb-6">
                            <Text className="mb-2 text-sm font-medium text-gray-700">
                                New Password
                            </Text>
                            <View className="relative">
                                <View className="absolute left-3 top-3.5 z-10">
                                    <Lock size={20} color="#9CA3AF" />
                                </View>
                                <TextInput
                                    className="w-full h-12 pl-12 pr-12 text-gray-900 border border-gray-200 rounded-lg bg-gray-50"
                                    placeholder="Enter your new password"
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
                                    activeOpacity={0.7}
                                >
                                    {showPassword ? (
                                        <EyeOff size={20} color="#9CA3AF" />
                                    ) : (
                                        <Eye size={20} color="#9CA3AF" />
                                    )}
                                </TouchableOpacity>
                            </View>
                        </View>

                        {/* Confirm Password Input */}
                        <View className="mb-6">
                            <Text className="mb-2 text-sm font-medium text-gray-700">
                                Confirm Password
                            </Text>
                            <View className="relative">
                                <View className="absolute left-3 top-3.5 z-10">
                                    <Lock size={20} color="#9CA3AF" />
                                </View>
                                <TextInput
                                    className="w-full h-12 pl-12 pr-12 text-gray-900 border border-gray-200 rounded-lg bg-gray-50"
                                    placeholder="Confirm your new password"
                                    placeholderTextColor="#9CA3AF"
                                    value={confirmPassword}
                                    onChangeText={setConfirmPassword}
                                    secureTextEntry={!showConfirmPassword}
                                    autoCapitalize="none"
                                    autoCorrect={false}
                                />
                                <TouchableOpacity
                                    className="absolute right-3 top-3.5"
                                    onPress={() => setShowConfirmPassword(!showConfirmPassword)}
                                    activeOpacity={0.7}
                                >
                                    {showConfirmPassword ? (
                                        <EyeOff size={20} color="#9CA3AF" />
                                    ) : (
                                        <Eye size={20} color="#9CA3AF" />
                                    )}
                                </TouchableOpacity>
                            </View>
                        </View>

                        {/* Password Requirements */}
                        <View className="p-4 mb-8 rounded-lg bg-gray-50">
                            <Text className="mb-3 text-sm font-semibold text-gray-900">
                                🔒 Password Requirements
                            </Text>
                            <View className="space-y-2">
                                <View className="flex-row items-center">
                                    <View className={`w-2 h-2 rounded-full mr-3 ${passwordValidation.minLength ? 'bg-green-500' : 'bg-gray-300'}`} />
                                    <Text className={`text-sm ${passwordValidation.minLength ? 'text-green-700' : 'text-gray-600'}`}>
                                        At least 8 characters long
                                    </Text>
                                </View>
                                <View className="flex-row items-center">
                                    <View className={`w-2 h-2 rounded-full mr-3 ${passwordValidation.hasUpperCase ? 'bg-green-500' : 'bg-gray-300'}`} />
                                    <Text className={`text-sm ${passwordValidation.hasUpperCase ? 'text-green-700' : 'text-gray-600'}`}>
                                        Contains uppercase letter (A-Z)
                                    </Text>
                                </View>
                                <View className="flex-row items-center">
                                    <View className={`w-2 h-2 rounded-full mr-3 ${passwordValidation.hasLowerCase ? 'bg-green-500' : 'bg-gray-300'}`} />
                                    <Text className={`text-sm ${passwordValidation.hasLowerCase ? 'text-green-700' : 'text-gray-600'}`}>
                                        Contains lowercase letter (a-z)
                                    </Text>
                                </View>
                                <View className="flex-row items-center">
                                    <View className={`w-2 h-2 rounded-full mr-3 ${passwordValidation.hasNumbers ? 'bg-green-500' : 'bg-gray-300'}`} />
                                    <Text className={`text-sm ${passwordValidation.hasNumbers ? 'text-green-700' : 'text-gray-600'}`}>
                                        Contains number (0-9)
                                    </Text>
                                </View>
                                <View className="flex-row items-center">
                                    <View className={`w-2 h-2 rounded-full mr-3 ${passwordValidation.hasSpecialChar ? 'bg-green-500' : 'bg-gray-300'}`} />
                                    <Text className={`text-sm ${passwordValidation.hasSpecialChar ? 'text-green-700' : 'text-gray-600'}`}>
                                        Contains special character (!@#$%^&*)
                                    </Text>
                                </View>
                                {confirmPassword && (
                                    <View className="flex-row items-center">
                                        <View className={`w-2 h-2 rounded-full mr-3 ${password === confirmPassword ? 'bg-green-500' : 'bg-red-500'}`} />
                                        <Text className={`text-sm ${password === confirmPassword ? 'text-green-700' : 'text-red-600'}`}>
                                            Passwords match
                                        </Text>
                                    </View>
                                )}
                            </View>
                        </View>

                        {/* Update Password Button */}
                        <TouchableOpacity
                            className={`w-full h-12 rounded-lg justify-center items-center mb-6 ${
                                isLoading || !passwordValidation.isValid || password !== confirmPassword
                                    ? 'bg-rose-300' 
                                    : 'bg-rose-500'
                            }`}
                            onPress={handleUpdatePassword}
                            disabled={isLoading || !passwordValidation.isValid || password !== confirmPassword}
                            activeOpacity={0.8}
                        >
                            <Text className="text-base font-semibold text-white">
                                {isLoading ? 'Updating Password...' : 'Update Password'}
                            </Text>
                        </TouchableOpacity>

                        {/* Security Note */}
                        <View className="p-4 mb-8 rounded-lg bg-blue-50">
                            <Text className="mb-2 text-sm font-semibold text-blue-900">
                                🛡️ Security Tips
                            </Text>
                            <View className="space-y-1">
                                <Text className="text-sm text-blue-700">• Use a unique password for this account</Text>
                                <Text className="text-sm text-blue-700">• Don&apos;t share your password with anyone</Text>
                                <Text className="text-sm text-blue-700">• Consider using a password manager</Text>
                                <Text className="text-sm text-blue-700">• Update your password regularly</Text>
                            </View>
                        </View>
                    </View>
                </ScrollView>
            </KeyboardAvoidingView>
        </SafeAreaView>
    );
}