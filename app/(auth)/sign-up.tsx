import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import { Eye, EyeOff, Lock, Mail, MapPin, Phone, User } from 'lucide-react-native';
import React, { useState } from 'react';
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
    View
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function SignUp() {
    const [formData, setFormData] = useState({
        fullName: '',
        email: '',
        phone: '',
        password: '',
        confirmPassword: ''
    });
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [acceptedTerms, setAcceptedTerms] = useState(false);

    const handleInputChange = (field: string, value: string) => {
        setFormData(prev => ({ ...prev, [field]: value }));
    };

    const handleSignUp = async () => {
        const { fullName, email, phone, password, confirmPassword } = formData;

        if (!fullName || !email || !phone || !password || !confirmPassword) {
            Alert.alert('Error', 'Please fill in all fields');
            return;
        }

        if (password !== confirmPassword) {
            Alert.alert('Error', 'Passwords do not match');
            return;
        }

        if (password.length < 6) {
            Alert.alert('Error', 'Password must be at least 6 characters');
            return;
        }

        if (!acceptedTerms) {
            Alert.alert('Error', 'Please accept the terms and conditions');
            return;
        }

        setIsLoading(true);
        // Simulate API call
        setTimeout(() => {
            setIsLoading(false);
            Alert.alert(
                'Success',
                'Account created successfully! Welcome to Ma Piole!',
                [{ text: 'OK', onPress: () => router.replace('/(tabs)') }]
            );
        }, 2000);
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
                    contentContainerStyle={{ flexGrow: 1 }}
                >
                    {/* Hero Image Section */}
                    <View className="relative h-72">
                        <Image
                            source={{
                                uri: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=800&h=600&fit=crop&crop=center'
                            }}
                            className="w-full h-full"
                            resizeMode="cover"
                        />
                        {/* Gradient Overlay */}
                        <LinearGradient
                            colors={['#00000030', '#00000020', '#00000070', '#00000090']}
                            style={{ position: 'absolute', inset: 0 }}
                        />

                        {/* Hero Content */}
                        <View className="absolute inset-0 justify-end p-6">
                            <View className="flex-row items-center mb-2 ">
                                <MapPin size={16} color="#fff" />
                                <Text className="ml-1 text-sm text-white/90">Yaoundé, Cameroon</Text>
                            </View>
                            <Text className="mb-2 text-3xl font-bold text-white">
                                Join Ma Piole Today
                            </Text>
                            <Text className="text-base text-white/90">
                                Start your journey to finding the perfect rental home
                            </Text>
                        </View>
                    </View>

                    {/* Sign Up Form */}
                    <View className="flex-1 px-6 py-8">
                        <View className="mb-6">
                            <Text className="mb-2 text-2xl font-bold text-gray-900">
                                Create Your Account
                            </Text>
                            <Text className="text-base text-gray-600">
                                Join thousands of renters finding their dream homes
                            </Text>
                        </View>

                        {/* Full Name Input */}
                        <View className="mb-4">
                            <Text className="mb-2 text-sm font-medium text-gray-700">
                                Full Name
                            </Text>
                            <View className="relative">
                                <View className="absolute left-3 top-3.5 z-10">
                                    <User size={20} color="#9CA3AF" />
                                </View>
                                <TextInput
                                    className="w-full h-12 pl-12 pr-4 text-gray-900 border border-gray-200 rounded-lg bg-gray-50"
                                    placeholder="Enter your full name"
                                    placeholderTextColor="#9CA3AF"
                                    value={formData.fullName}
                                    onChangeText={(value) => handleInputChange('fullName', value)}
                                    autoCapitalize="words"
                                    autoCorrect={false}
                                />
                            </View>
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
                                    value={formData.email}
                                    onChangeText={(value) => handleInputChange('email', value)}
                                    keyboardType="email-address"
                                    autoCapitalize="none"
                                    autoCorrect={false}
                                />
                            </View>
                        </View>

                        {/* Phone Input */}
                        <View className="mb-4">
                            <Text className="mb-2 text-sm font-medium text-gray-700">
                                Phone Number
                            </Text>
                            <View className="relative">
                                <View className="absolute left-3 top-3.5 z-10">
                                    <Phone size={20} color="#9CA3AF" />
                                </View>
                                <TextInput
                                    className="w-full h-12 pl-12 pr-4 text-gray-900 border border-gray-200 rounded-lg bg-gray-50"
                                    placeholder="e.g. +237 6XX XXX XXX"
                                    placeholderTextColor="#9CA3AF"
                                    value={formData.phone}
                                    onChangeText={(value) => handleInputChange('phone', value)}
                                    keyboardType="phone-pad"
                                    autoCorrect={false}
                                />
                            </View>
                        </View>

                        {/* Password Input */}
                        <View className="mb-4">
                            <Text className="mb-2 text-sm font-medium text-gray-700">
                                Password
                            </Text>
                            <View className="relative">
                                <View className="absolute left-3 top-3.5 z-10">
                                    <Lock size={20} color="#9CA3AF" />
                                </View>
                                <TextInput
                                    className="w-full h-12 pl-12 pr-12 text-gray-900 border border-gray-200 rounded-lg bg-gray-50"
                                    placeholder="Create a password"
                                    placeholderTextColor="#9CA3AF"
                                    value={formData.password}
                                    onChangeText={(value) => handleInputChange('password', value)}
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
                                    placeholder="Confirm your password"
                                    placeholderTextColor="#9CA3AF"
                                    value={formData.confirmPassword}
                                    onChangeText={(value) => handleInputChange('confirmPassword', value)}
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

                        {/* Terms and Conditions */}
                        <View className="flex-row items-start mb-6">
                            <TouchableOpacity
                                className={`w-5 h-5 rounded border-2 mr-3 mt-0.5 items-center justify-center ${acceptedTerms ? 'bg-rose-500 border-rose-500' : 'border-gray-300 bg-white'
                                    }`}
                                onPress={() => setAcceptedTerms(!acceptedTerms)}
                                activeOpacity={0.7}
                            >
                                {acceptedTerms && (
                                    <Text className="text-xs font-bold text-white">✓</Text>
                                )}
                            </TouchableOpacity>
                            <View className="flex-1">
                                <Text className="text-sm leading-5 text-gray-600">
                                    I agree to the{' '}
                                    <Text className="font-medium text-rose-500">Terms of Service</Text>
                                    {' '}and{' '}
                                    <Text className="font-medium text-rose-500">Privacy Policy</Text>
                                </Text>
                            </View>
                        </View>

                        {/* Sign Up Button */}
                        <TouchableOpacity
                            className={`w-full h-12 rounded-lg justify-center items-center ${isLoading ? 'bg-rose-400' : 'bg-rose-500'
                                }`}
                            onPress={handleSignUp}
                            disabled={isLoading}
                            activeOpacity={0.8}
                        >
                            {
                                isLoading ? (
                                    <ActivityIndicator size="small" color="#fff" />
                                ) : (
                                    <Text className="text-base font-semibold text-white">
                                        Create Account
                                    </Text>
                                )
                            }
                        </TouchableOpacity>

                        {/* Divider */}
                        <View className="flex-row items-center my-6">
                            <View className="flex-1 h-px bg-gray-200" />
                            <Text className="px-4 text-sm text-gray-500">Or sign up with</Text>
                            <View className="flex-1 h-px bg-gray-200" />
                        </View>

                        {/* Social Sign Up */}
                        <View className="flex-row gap-4 mb-6">
                            <TouchableOpacity
                                className="flex-row items-center justify-center flex-1 h-12 bg-white border border-gray-200 rounded-lg"
                                activeOpacity={0.7}
                            >
                                <Text className="mr-2 text-2xl">🇬</Text>
                                <Text className="font-medium text-gray-700">Google</Text>
                            </TouchableOpacity>
                            <TouchableOpacity
                                className="flex-row items-center justify-center flex-1 h-12 bg-white border border-gray-200 rounded-lg"
                                activeOpacity={0.7}
                            >
                                <Text className="mr-2 text-2xl">📱</Text>
                                <Text className="font-medium text-gray-700">Phone</Text>
                            </TouchableOpacity>
                        </View>

                        {/* Sign In Link */}
                        <View className="flex-row items-center justify-center mb-6">
                            <Text className="text-gray-600">
                                Already have an account?
                            </Text>
                            <TouchableOpacity
                                className="ml-1"
                                onPress={() => router.push('/(auth)/sign-in')}
                                activeOpacity={0.7}
                            >
                                <Text className="font-semibold text-rose-500">
                                    Sign In
                                </Text>
                            </TouchableOpacity>
                        </View>

                        {/* Tenant Benefits */}
                        <View className="p-4 rounded-lg bg-green-50">
                            <Text className="mb-2 text-sm font-semibold text-green-900">
                                🎉 What You Get with Ma Piole Account:
                            </Text>
                            <View className="space-y-1">
                                <Text className="text-sm text-green-700">• Save and track your favorite properties</Text>
                                <Text className="text-sm text-green-700">• Get instant notifications for new listings</Text>
                                <Text className="text-sm text-green-700">• Schedule property visits easily</Text>
                                <Text className="text-sm text-green-700">• Direct messaging with landlords</Text>
                                <Text className="text-sm text-green-700">• Access to exclusive rental deals</Text>
                            </View>
                        </View>
                    </View>
                </ScrollView>
            </KeyboardAvoidingView>
        </SafeAreaView>
    );
};
