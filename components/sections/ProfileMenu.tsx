import React from 'react';
import { Animated, Text, TouchableOpacity, View } from 'react-native';
import {
  Bell,
  ChevronRight,
  CreditCard,
  Heart,
  HelpCircle,
  Home,
  LogOut,
  MapPin,
  Settings,
  Shield,
  Star,
  Wallet,
} from 'lucide-react-native';
import { responsive } from '@/utils/responsive';

interface MenuItem {
  id: number;
  title: string;
  subtitle: string;
  icon: any;
  count?: number;
}

interface MenuSection {
  title: string;
  items: MenuItem[];
}

interface ProfileMenuProps {
  fadeAnim: Animated.Value;
  slideAnim: Animated.Value;
  onMenuItemPress: (item: MenuItem) => void;
  onLogout: () => void;
}

export default function ProfileMenu({ fadeAnim, slideAnim, onMenuItemPress, onLogout }: ProfileMenuProps) {
  const menuSections: MenuSection[] = [
    {
      title: "Rentals",
      items: [
        {
          id: 1,
          title: "Current Rentals",
          subtitle: "Active bookings & stays",
          icon: Home,
          count: 1,
        },
        {
          id: 2,
          title: "Booking History",
          subtitle: "Past reservations",
          icon: MapPin,
          count: 8,
        },
        {
          id: 3,
          title: "Favorites",
          subtitle: "Saved properties",
          icon: Heart,
          count: 12,
        },
        {
          id: 4,
          title: "Reviews & Ratings",
          subtitle: "Your feedback on stays",
          icon: Star,
        },
      ],
    },
    {
      title: "Wallet & Payments",
      items: [
        {
          id: 5,
          title: "Wallet",
          subtitle: "Balance: 2,450,000 FCFA",
          icon: Wallet,
        },
        {
          id: 6,
          title: "Payment Methods",
          subtitle: "Cards & Mobile Money",
          icon: CreditCard,
        },
      ],
    },
    {
      title: "Settings",
      items: [
        {
          id: 7,
          title: "Account Settings",
          subtitle: "Personal info & preferences",
          icon: Settings,
        },
        {
          id: 8,
          title: "Notifications",
          subtitle: "Booking alerts & updates",
          icon: Bell,
        },
        {
          id: 9,
          title: "Security",
          subtitle: "Password & verification",
          icon: Shield,
        },
      ],
    },
    {
      title: "Support",
      items: [
        {
          id: 10,
          title: "Help Center",
          subtitle: "FAQs & renter support",
          icon: HelpCircle,
        },
      ],
    },
  ];

  const renderMenuItem = (item: MenuItem, index: number, sectionIndex: number) => (
    <Animated.View
      key={item.id}
      style={{
        opacity: fadeAnim,
        transform: [
          {
            translateY: slideAnim.interpolate({
              inputRange: [0, 30],
              outputRange: [0, 30 + index * 5],
            }),
          },
        ],
      }}
    >
      <TouchableOpacity
        className="flex-row items-center justify-between p-4 bg-white border-b border-gray-100"
        activeOpacity={0.7}
        onPress={() => onMenuItemPress(item)}
      >
        <View className="flex-row items-center flex-1">
          <View className="items-center justify-center w-10 h-10 mr-3 bg-gray-100 rounded-full">
            <item.icon size={20} color="#666" />
          </View>
          <View className="flex-1">
            <View className="flex-row items-center">
              <Text 
                className="text-base font-proxima-medium text-gray-900"
                style={{ fontSize: responsive.fontSize.base }}
              >
                {item.title}
              </Text>
              {item.count && (
                <View
                  className="ml-2 px-2 py-0.5 rounded-full"
                  style={{ backgroundColor: "#0044EA" }}
                >
                  <Text className="text-xs font-medium text-white">
                    {item.count}
                  </Text>
                </View>
              )}
            </View>
            <Text 
              className="text-sm font-proxima-normal text-gray-500 mt-0.5"
              style={{ fontSize: responsive.fontSize.sm }}
            >
              {item.subtitle}
            </Text>
          </View>
        </View>
        <ChevronRight size={20} color="#999" />
      </TouchableOpacity>
    </Animated.View>
  );

  return (
    <View>
      {menuSections.map((section, sectionIndex) => (
        <Animated.View
          key={section.title}
          className="mb-6"
          style={{
            opacity: fadeAnim,
            transform: [
              {
                translateY: slideAnim.interpolate({
                  inputRange: [0, 30],
                  outputRange: [0, 30 + sectionIndex * 10],
                }),
              },
            ],
          }}
        >
          <Text 
            className="px-4 mb-2 text-sm font-proxima-semibold tracking-wide text-gray-500 uppercase"
            style={{ fontSize: responsive.fontSize.sm }}
          >
            {section.title}
          </Text>
          <View className="mx-4 bg-white rounded-lg shadow-sm">
            {section.items.map((item, index) => renderMenuItem(item, index, sectionIndex))}
          </View>
        </Animated.View>
      ))}

      {/* Logout Button */}
      <Animated.View
        className="mx-4 mb-8"
        style={{
          opacity: fadeAnim,
          transform: [{ translateY: slideAnim }],
        }}
      >
        <TouchableOpacity
          className="flex-row items-center justify-center p-4 bg-white rounded-lg shadow-sm"
          activeOpacity={0.7}
          onPress={onLogout}
        >
          <LogOut size={20} color="#0044EA" />
          <Text
            className="ml-2 text-base font-proxima-medium capitalize"
            style={{ color: "#0044EA" }}
          >
            Sign out
          </Text>
        </TouchableOpacity>
      </Animated.View>
    </View>
  );
}
