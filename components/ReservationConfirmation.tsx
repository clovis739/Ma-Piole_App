import React, { useEffect, useRef } from 'react';
import { View, Text, Animated, TouchableOpacity } from 'react-native';
import { Check, Calendar, MapPin, Users } from 'lucide-react-native';

interface ReservationConfirmationProps {
  visible: boolean;
  propertyTitle: string;
  location: string;
  checkIn: string;
  checkOut: string;
  guests: number;
  totalPrice: string;
  onClose: () => void;
}

export default function ReservationConfirmation({
  visible,
  propertyTitle,
  location,
  checkIn,
  checkOut,
  guests,
  totalPrice,
  onClose,
}: ReservationConfirmationProps) {
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const scaleAnim = useRef(new Animated.Value(0.8)).current;
  const checkAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (visible) {
      Animated.sequence([
        Animated.parallel([
          Animated.timing(fadeAnim, {
            toValue: 1,
            duration: 300,
            useNativeDriver: true,
          }),
          Animated.spring(scaleAnim, {
            toValue: 1,
            tension: 100,
            friction: 8,
            useNativeDriver: true,
          }),
        ]),
        Animated.spring(checkAnim, {
          toValue: 1,
          tension: 80,
          friction: 6,
          useNativeDriver: true,
        }),
      ]).start();
    } else {
      fadeAnim.setValue(0);
      scaleAnim.setValue(0.8);
      checkAnim.setValue(0);
    }
  }, [visible, fadeAnim, scaleAnim, checkAnim]);

  if (!visible) return null;

  return (
    <Animated.View
      className="absolute inset-0 bg-black/50 items-center justify-center z-50"
      style={{ opacity: fadeAnim }}
    >
      <Animated.View
        className="bg-white mx-6 rounded-2xl p-6 shadow-2xl"
        style={{ transform: [{ scale: scaleAnim }] }}
      >
        {/* Success Icon */}
        <View className="items-center mb-6">
          <Animated.View
            className="w-20 h-20 bg-green-500 rounded-full items-center justify-center"
            style={{
              transform: [
                {
                  scale: checkAnim.interpolate({
                    inputRange: [0, 0.5, 1],
                    outputRange: [0, 1.2, 1],
                  }),
                },
              ],
            }}
          >
            <Check size={40} color="white" />
          </Animated.View>
        </View>

        {/* Title */}
        <Text className="text-2xl font-bold text-gray-900 text-center mb-2">
          Reservation Confirmed!
        </Text>
        
        <Text className="text-gray-600 text-center mb-6">
          Your booking has been successfully submitted. You will receive a confirmation email shortly.
        </Text>

        {/* Booking Details */}
        <View className="bg-gray-50 rounded-xl p-4 mb-6">
          <Text className="font-semibold text-gray-900 mb-3">{propertyTitle}</Text>
          
          <View className="space-y-2">
            <View className="flex-row items-center">
              <MapPin size={16} color="#666" />
              <Text className="ml-2 text-gray-600">{location}</Text>
            </View>
            
            <View className="flex-row items-center">
              <Calendar size={16} color="#666" />
              <Text className="ml-2 text-gray-600">{checkIn} - {checkOut}</Text>
            </View>
            
            <View className="flex-row items-center">
              <Users size={16} color="#666" />
              <Text className="ml-2 text-gray-600">{guests} guest{guests > 1 ? 's' : ''}</Text>
            </View>
          </View>

          <View className="border-t border-gray-200 mt-3 pt-3">
            <View className="flex-row justify-between items-center">
              <Text className="font-semibold text-gray-900">Total</Text>
                              <Text className="font-bold text-lg" style={{ color: '#0044EA' }}>{totalPrice}</Text>
            </View>
          </View>
        </View>

        {/* Close Button */}
        <TouchableOpacity
          onPress={onClose}
                      className="py-3 rounded-xl"
            style={{ backgroundColor: '#0044EA' }}
        >
          <Text className="text-white font-semibold text-center text-lg">
            Done
          </Text>
        </TouchableOpacity>
      </Animated.View>
    </Animated.View>
  );
}
