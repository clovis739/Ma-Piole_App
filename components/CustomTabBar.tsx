import { BottomTabBarProps } from '@react-navigation/bottom-tabs';
import { router } from 'expo-router';
import { CircleUserRound, Heart, MapPinned, Search } from 'lucide-react-native';
import React from 'react';
import {
    Dimensions,
    Platform,
    Text,
    TouchableOpacity,
    View
} from 'react-native';
import Animated, {
    runOnJS,
    useAnimatedStyle,
    useSharedValue,
    withSequence,
    withSpring,
    withTiming,
} from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

const { width } = Dimensions.get('window');

interface TabItem {
    key: string;
    icon: React.ComponentType<{ size: number; color: string }>;
    label: string;
    route: string;
}

const tabs: TabItem[] = [
    { key: 'index', icon: Search, label: 'Explore', route: '/(tabs)/' },
    { key: 'wishlists', icon: Heart, label: 'Wishlists', route: '/(tabs)/wishlists' },
    { key: 'visits', icon: MapPinned, label: 'Visits', route: '/(tabs)/visits' },
    { key: 'profile', icon: CircleUserRound, label: 'Profile', route: '/(tabs)/profile' },
];

export default function CustomTabBar({ state }: BottomTabBarProps) {
    const insets = useSafeAreaInsets();
    const translateX = useSharedValue(0);
    const scale0 = useSharedValue(1);
    const scale1 = useSharedValue(1);
    const scale2 = useSharedValue(1);
    const scale3 = useSharedValue(1);
    const scaleValues = React.useMemo(() => [scale0, scale1, scale2, scale3], [scale0, scale1, scale2, scale3]);
    const tabWidth = width / tabs.length;

    React.useEffect(() => {
        // Animate the indicator
        translateX.value = withSpring(state.index * tabWidth, {
            damping: 15,
            stiffness: 150,
        });

        // Animate tab scales
        scaleValues.forEach((scale, index) => {
            scale.value = withSpring(state.index === index ? 1.1 : 1, {
                damping: 12,
                stiffness: 200,
            });
        });
    }, [state.index, tabWidth, translateX, scaleValues]);

    const animatedIndicatorStyle = useAnimatedStyle(() => ({
        transform: [{ translateX: translateX.value }],
    }));

    // Create animated styles for each tab
    const animatedTab0Style = useAnimatedStyle(() => ({
        transform: [{ scale: scale0.value }],
    }));
    
    const animatedTab1Style = useAnimatedStyle(() => ({
        transform: [{ scale: scale1.value }],
    }));
    
    const animatedTab2Style = useAnimatedStyle(() => ({
        transform: [{ scale: scale2.value }],
    }));
    
    const animatedTab3Style = useAnimatedStyle(() => ({
        transform: [{ scale: scale3.value }],
    }));

    const animatedTabStyles = [animatedTab0Style, animatedTab1Style, animatedTab2Style, animatedTab3Style];

    const handleTabPress = (index: number, route: string) => {
        // Add haptic feedback on iOS
        if (Platform.OS === 'ios') {
            // You can add haptic feedback here if needed
            // import * as Haptics from 'expo-haptics';
            // Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
        }

        // Animate press effect
        const pressScale = scaleValues[index];
        pressScale.value = withSequence(
            withTiming(0.95, { duration: 100 }),
            withSpring(state.index === index ? 1.1 : 1, {
                damping: 12,
                stiffness: 200,
            })
        );

        runOnJS(router.push)(route as any);
    };

    const renderTab = (tab: TabItem, index: number) => {
        const isActive = state.index === index;
        const inactiveColor = '#9CA3AF'; // gray-400

        return (
            <TouchableOpacity
                key={tab.key}
                onPress={() => handleTabPress(index, tab.route)}
                className="items-center justify-center flex-1"
                activeOpacity={0.8}
                style={{
                    paddingTop: 12,
                    paddingBottom: Platform.OS === 'ios' ? 8 : 12,
                }}
            >
                <Animated.View
                    className="items-center justify-center"
                    style={[
                        { alignItems: 'center', justifyContent: 'center' },
                        animatedTabStyles[index]
                    ]}
                >
                    <View
                        className="items-center justify-center w-11 h-11"
                    >
                        <tab.icon
                            size={isActive ? 22 : 20}
                            color={isActive ? '#0044EA' : inactiveColor}
                        />
                    </View>
                    
                    <Text
                        className={`text-xs font-semibold mt-0 ${
                            isActive ? 'text-blue-600' : 'text-gray-400'
                        }`}
                        style={isActive ? { color: '#0044EA' } : {}}
                    >
                        {tab.label}
                    </Text>
                </Animated.View>
            </TouchableOpacity>
        );
    };

    return (
        <>
            {/* Main tab bar container */}
            <View
                className="bg-white"
                style={{
                    paddingBottom: insets.bottom || (Platform.OS === 'ios' ? 20 : 8),
                    shadowColor: '#000',
                    shadowOffset: {
                        width: 0,
                        height: -4,
                    },
                    shadowOpacity: 0.1,
                    shadowRadius: 12,
                    elevation: 16,
                    borderTopLeftRadius: 24,
                    borderTopRightRadius: 24,
                }}
            >
                {/* Top border gradient effect */}
                <View 
                    className="absolute top-0 left-0 right-0 h-0.5"
                    style={{ backgroundColor: '#E6F0FF' }}
                />

                {/* Floating active indicator */}
                <Animated.View
                    className="absolute rounded-full"
                    style={[
                        {
                            top: 6,
                            height: 3,
                            width: 24,
                            left: (tabWidth - 24) / 2,
                            backgroundColor: '#0044EA',
                            shadowColor: '#0044EA',
                            shadowOffset: {
                                width: 0,
                                height: 2,
                            },
                            shadowOpacity: 0.6,
                            shadowRadius: 4,
                            elevation: 4,
                        },
                        animatedIndicatorStyle,
                    ]}
                />

                {/* Tab items container */}
                <View className="flex-row items-center px-1">
                    {tabs.map((tab, index) => renderTab(tab, index))}
                </View>
            </View>
        </>
    );
}
