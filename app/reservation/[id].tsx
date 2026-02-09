import { useLocalSearchParams, useRouter } from "expo-router";
import {
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  Mail,
  MapPin,
  Phone,
  Star,
  User,
  Users,
} from "lucide-react-native";
import React, { useEffect, useRef, useState } from "react";
import {
  Alert,
  Animated,
  Image,
  SafeAreaView,
  StatusBar,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

interface CalendarDay {
  date: Date;
  isCurrentMonth: boolean;
  isToday: boolean;
  isSelected: boolean;
  isInRange: boolean;
  isDisabled: boolean;
}

export default function ReservationScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();

  // Animation values
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(30)).current;

  // State management
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedDates, setSelectedDates] = useState<{
    checkIn: Date | null;
    checkOut: Date | null;
  }>({ checkIn: null, checkOut: null });
  const [guests, setGuests] = useState(2);
  const [step, setStep] = useState<"dates" | "details" | "payment">("dates");

  // User details
  const [userDetails, setUserDetails] = useState({
    name: "",
    email: "",
    phone: "",
  });

  // Mock property data
  const property = {
    id: id || "1",
    title: "Luxury 3BR Villa with Pool",
    image:
      "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&h=600&fit=crop",
    location: "Bastos, Yaoundé",
    pricePerNight: 125000, // FCFA
    rating: 4.9,
  };

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 800,
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 800,
        useNativeDriver: true,
      }),
    ]).start();
  }, [fadeAnim, slideAnim]);

  // Calendar functions
  const getDaysInMonth = (date: Date): CalendarDay[] => {
    const year = date.getFullYear();
    const month = date.getMonth();
    const firstDay = new Date(year, month, 1);
    const startDate = new Date(firstDay);
    startDate.setDate(startDate.getDate() - firstDay.getDay());

    const days: CalendarDay[] = [];
    const today = new Date();

    for (let i = 0; i < 42; i++) {
      const currentDay = new Date(startDate);
      currentDay.setDate(startDate.getDate() + i);

      const isCurrentMonth = currentDay.getMonth() === month;
      const isToday = currentDay.toDateString() === today.toDateString();
      const isDisabled = currentDay < today;

      let isSelected = false;
      let isInRange = false;

      if (
        selectedDates.checkIn &&
        currentDay.toDateString() === selectedDates.checkIn.toDateString()
      ) {
        isSelected = true;
      }
      if (
        selectedDates.checkOut &&
        currentDay.toDateString() === selectedDates.checkOut.toDateString()
      ) {
        isSelected = true;
      }

      if (selectedDates.checkIn && selectedDates.checkOut) {
        isInRange =
          currentDay > selectedDates.checkIn &&
          currentDay < selectedDates.checkOut;
      }

      days.push({
        date: currentDay,
        isCurrentMonth,
        isToday,
        isSelected,
        isInRange,
        isDisabled,
      });
    }

    return days;
  };

  const handleDateSelect = (date: Date) => {
    if (date < new Date()) return;

    if (
      !selectedDates.checkIn ||
      (selectedDates.checkIn && selectedDates.checkOut)
    ) {
      setSelectedDates({ checkIn: date, checkOut: null });
    } else if (selectedDates.checkIn && !selectedDates.checkOut) {
      if (date > selectedDates.checkIn) {
        setSelectedDates({ ...selectedDates, checkOut: date });
      } else {
        setSelectedDates({ checkIn: date, checkOut: null });
      }
    }
  };

  const calculateTotalPrice = () => {
    if (!selectedDates.checkIn || !selectedDates.checkOut) return 0;
    const nights = Math.ceil(
      (selectedDates.checkOut.getTime() - selectedDates.checkIn.getTime()) /
        (1000 * 60 * 60 * 24)
    );
    return nights * property.pricePerNight;
  };

  const handleReservation = () => {
    if (step === "dates" && selectedDates.checkIn && selectedDates.checkOut) {
      setStep("details");
    } else if (
      step === "details" &&
      userDetails.name &&
      userDetails.email &&
      userDetails.phone
    ) {
      setStep("payment");
    } else if (step === "payment") {
      Alert.alert(
        "Reservation Confirmed!",
        "Your reservation has been successfully submitted. You will receive a confirmation email shortly.",
        [{ text: "OK", onPress: () => router.back() }]
      );
    }
  };

  const canProceed = () => {
    if (step === "dates")
      return selectedDates.checkIn && selectedDates.checkOut;
    if (step === "details")
      return userDetails.name && userDetails.email && userDetails.phone;
    return true;
  };

  const monthNames = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ];

  const weekDays = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

  return (
    <SafeAreaView className="flex-1 bg-gray-50">
      <StatusBar barStyle="dark-content" />

      {/* Header */}
      <View className="bg-white px-4 py-3 border-b border-gray-200">
        <View className="flex-row items-center justify-between">
          <TouchableOpacity onPress={() => router.back()}>
            <ArrowLeft size={24} color="#374151" />
          </TouchableOpacity>
          <Text className="text-lg font-semibold text-gray-900">
            Book Your Stay
          </Text>
          <View className="w-6" />
        </View>

        {/* Progress Indicator */}
        <View className="flex-row items-center mt-4 space-x-2">
          <View
            className={`flex-1 h-1 rounded ${
              step === "dates" || step === "details" || step === "payment"
                ? ""
                : "bg-gray-200"
            }`}
            style={
              step === "dates" || step === "details" || step === "payment"
                ? { backgroundColor: "#0044EA" }
                : {}
            }
          />
          <View
            className={`flex-1 h-1 rounded ${
              step === "details" || step === "payment" ? "" : "bg-gray-200"
            }`}
            style={
              step === "details" || step === "payment"
                ? { backgroundColor: "#0044EA" }
                : {}
            }
          />
          <View
            className={`flex-1 h-1 rounded ${
              step === "payment" ? "" : "bg-gray-200"
            }`}
            style={step === "payment" ? { backgroundColor: "#0044EA" } : {}}
          />
        </View>
      </View>

      <Animated.ScrollView
        className="flex-1"
        showsVerticalScrollIndicator={false}
        style={{ opacity: fadeAnim, transform: [{ translateY: slideAnim }] }}>
        {/* Property Card */}
        <View className="bg-white mx-4 mt-4 rounded-xl shadow-sm border border-gray-100">
          <View className="flex-row p-4">
            <Image
              source={{ uri: property.image }}
              className="w-20 h-20 rounded-lg"
            />
            <View className="flex-1 ml-4">
              <Text className="text-lg font-semibold text-gray-900 mb-1">
                {property.title}
              </Text>
              <View className="flex-row items-center mb-1">
                <MapPin size={14} color="#666" />
                <Text className="ml-1 text-gray-600">{property.location}</Text>
              </View>
              <View className="flex-row items-center">
                <Star size={14} color="#F59E0B" fill="#F59E0B" />
                <Text className="ml-1 text-gray-700 font-medium">
                  {property.rating}
                </Text>
                <Text className="ml-2 font-bold" style={{ color: "#0044EA" }}>
                  {property.pricePerNight.toLocaleString()} FCFA/night
                </Text>
              </View>
            </View>
          </View>
        </View>

        {step === "dates" && (
          <View className="mx-4 mt-6">
            {/* Date Selection */}
            <View className="bg-white rounded-xl shadow-sm border border-gray-100 p-4">
              <Text className="text-lg font-semibold text-gray-900 mb-4">
                Select Dates
              </Text>

              {/* Calendar Header */}
              <View className="flex-row items-center justify-between mb-4">
                <TouchableOpacity
                  onPress={() =>
                    setCurrentDate(
                      new Date(
                        currentDate.getFullYear(),
                        currentDate.getMonth() - 1
                      )
                    )
                  }
                  className="p-2">
                  <ChevronLeft size={20} color="#374151" />
                </TouchableOpacity>

                <Text className="text-lg font-semibold text-gray-900">
                  {monthNames[currentDate.getMonth()]}{" "}
                  {currentDate.getFullYear()}
                </Text>

                <TouchableOpacity
                  onPress={() =>
                    setCurrentDate(
                      new Date(
                        currentDate.getFullYear(),
                        currentDate.getMonth() + 1
                      )
                    )
                  }
                  className="p-2">
                  <ChevronRight size={20} color="#374151" />
                </TouchableOpacity>
              </View>

              {/* Week days */}
              <View className="flex-row mb-2">
                {weekDays.map((day) => (
                  <View key={day} className="flex-1 items-center">
                    <Text className="text-sm font-medium text-gray-500">
                      {day}
                    </Text>
                  </View>
                ))}
              </View>

              {/* Calendar Days */}
              <View className="flex-row flex-wrap">
                {getDaysInMonth(currentDate).map((day, index) => (
                  <TouchableOpacity
                    key={index}
                    onPress={() => handleDateSelect(day.date)}
                    disabled={day.isDisabled}
                    className={`w-1/7 aspect-square items-center justify-center ${
                      day.isSelected
                        ? ""
                        : day.isInRange
                        ? ""
                        : day.isToday
                        ? "bg-blue-100"
                        : ""
                    } ${day.isDisabled ? "opacity-30" : ""}`}
                    style={{
                      width: "14.28%",
                      backgroundColor: day.isSelected
                        ? "#0044EA"
                        : day.isInRange
                        ? "#E6F0FF"
                        : undefined,
                    }}>
                    <Text
                      className={`text-sm ${
                        day.isSelected
                          ? "text-white font-semibold"
                          : day.isCurrentMonth
                          ? day.isToday
                            ? "text-blue-600 font-semibold"
                            : "text-gray-900"
                          : "text-gray-400"
                      }`}>
                      {day.date.getDate()}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>

            {/* Selected Dates Display */}
            {(selectedDates.checkIn || selectedDates.checkOut) && (
              <View className="bg-white rounded-xl shadow-sm border border-gray-100 p-4 mt-4">
                <Text className="text-lg font-semibold text-gray-900 mb-3">
                  Selected Dates
                </Text>
                <View className="flex-row space-x-4">
                  <View className="flex-1">
                    <Text className="text-sm text-gray-600 mb-1">Check-in</Text>
                    <Text className="text-lg font-medium text-gray-900">
                      {selectedDates.checkIn
                        ? selectedDates.checkIn.toLocaleDateString()
                        : "Select date"}
                    </Text>
                  </View>
                  <View className="flex-1">
                    <Text className="text-sm text-gray-600 mb-1">
                      Check-out
                    </Text>
                    <Text className="text-lg font-medium text-gray-900">
                      {selectedDates.checkOut
                        ? selectedDates.checkOut.toLocaleDateString()
                        : "Select date"}
                    </Text>
                  </View>
                </View>
              </View>
            )}

            {/* Guests Selection */}
            <View className="bg-white rounded-xl shadow-sm border border-gray-100 p-4 mt-4">
              <Text className="text-lg font-semibold text-gray-900 mb-3">
                Guests
              </Text>
              <View className="flex-row items-center justify-between">
                <View className="flex-row items-center">
                  <Users size={20} color="#666" />
                  <Text className="ml-2 text-gray-700">
                    {guests} guest{guests > 1 ? "s" : ""}
                  </Text>
                </View>
                <View className="flex-row items-center space-x-3">
                  <TouchableOpacity
                    onPress={() => setGuests(Math.max(1, guests - 1))}
                    className="w-8 h-8 bg-gray-100 rounded-full items-center justify-center">
                    <Text className="text-lg font-semibold text-gray-600">
                      -
                    </Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    onPress={() => setGuests(guests + 1)}
                    className="w-8 h-8 bg-gray-100 rounded-full items-center justify-center">
                    <Text className="text-lg font-semibold text-gray-600">
                      +
                    </Text>
                  </TouchableOpacity>
                </View>
              </View>
            </View>
          </View>
        )}

        {step === "details" && (
          <View className="mx-4 mt-6">
            <View className="bg-white rounded-xl shadow-sm border border-gray-100 p-4">
              <Text className="text-lg font-semibold text-gray-900 mb-4">
                Guest Details
              </Text>

              <View className="space-y-4">
                <View>
                  <Text className="text-sm font-medium text-gray-700 mb-2">
                    Full Name
                  </Text>
                  <View className="flex-row items-center bg-gray-50 rounded-lg px-3 py-3">
                    <User size={20} color="#666" />
                    <TextInput
                      className="flex-1 ml-3 text-gray-900"
                      placeholder="Enter your full name"
                      value={userDetails.name}
                      onChangeText={(text) =>
                        setUserDetails({ ...userDetails, name: text })
                      }
                    />
                  </View>
                </View>

                <View>
                  <Text className="text-sm font-medium text-gray-700 mb-2">
                    Email Address
                  </Text>
                  <View className="flex-row items-center bg-gray-50 rounded-lg px-3 py-3">
                    <Mail size={20} color="#666" />
                    <TextInput
                      className="flex-1 ml-3 text-gray-900"
                      placeholder="Enter your email"
                      value={userDetails.email}
                      onChangeText={(text) =>
                        setUserDetails({ ...userDetails, email: text })
                      }
                      keyboardType="email-address"
                    />
                  </View>
                </View>

                <View>
                  <Text className="text-sm font-medium text-gray-700 mb-2">
                    Phone Number
                  </Text>
                  <View className="flex-row items-center bg-gray-50 rounded-lg px-3 py-3">
                    <Phone size={20} color="#666" />
                    <TextInput
                      className="flex-1 ml-3 text-gray-900"
                      placeholder="+237 6 XX XX XX XX"
                      value={userDetails.phone}
                      onChangeText={(text) =>
                        setUserDetails({ ...userDetails, phone: text })
                      }
                      keyboardType="phone-pad"
                    />
                  </View>
                </View>
              </View>
            </View>
          </View>
        )}

        {step === "payment" && (
          <View className="mx-4 mt-6">
            <View className="bg-white rounded-xl shadow-sm border border-gray-100 p-4">
              <Text className="text-lg font-semibold text-gray-900 mb-4">
                Booking Summary
              </Text>

              <View className="space-y-3">
                <View className="flex-row justify-between">
                  <Text className="text-gray-600">Check-in</Text>
                  <Text className="font-medium text-gray-900">
                    {selectedDates.checkIn?.toLocaleDateString()}
                  </Text>
                </View>
                <View className="flex-row justify-between">
                  <Text className="text-gray-600">Check-out</Text>
                  <Text className="font-medium text-gray-900">
                    {selectedDates.checkOut?.toLocaleDateString()}
                  </Text>
                </View>
                <View className="flex-row justify-between">
                  <Text className="text-gray-600">Guests</Text>
                  <Text className="font-medium text-gray-900">{guests}</Text>
                </View>
                <View className="border-t border-gray-200 pt-3">
                  <View className="flex-row justify-between">
                    <Text className="text-lg font-semibold text-gray-900">
                      Total
                    </Text>
                    <Text
                      className="text-lg font-bold"
                      style={{ color: "#0044EA" }}>
                      {calculateTotalPrice().toLocaleString()} FCFA
                    </Text>
                  </View>
                </View>
              </View>
            </View>
          </View>
        )}

        {/* Price Summary */}
        {selectedDates.checkIn && selectedDates.checkOut && (
          <View className="bg-white mx-4 mt-4 mb-6 rounded-xl shadow-sm border border-gray-100 p-4">
            <Text className="text-lg font-semibold text-gray-900 mb-3">
              Price Breakdown
            </Text>
            <View className="space-y-2">
              <View className="flex-row justify-between">
                <Text className="text-gray-600">
                  {property.pricePerNight.toLocaleString()} FCFA ×{" "}
                  {Math.ceil(
                    (selectedDates.checkOut.getTime() -
                      selectedDates.checkIn.getTime()) /
                      (1000 * 60 * 60 * 24)
                  )}{" "}
                  night
                  {Math.ceil(
                    (selectedDates.checkOut.getTime() -
                      selectedDates.checkIn.getTime()) /
                      (1000 * 60 * 60 * 24)
                  ) > 1
                    ? "s"
                    : ""}
                </Text>
                <Text className="font-medium text-gray-900">
                  {calculateTotalPrice().toLocaleString()} FCFA
                </Text>
              </View>
              <View className="border-t border-gray-200 pt-2">
                <View className="flex-row justify-between">
                  <Text className="text-lg font-semibold text-gray-900">
                    Total
                  </Text>
                  <Text
                    className="text-lg font-bold"
                    style={{ color: "#0044EA" }}>
                    {calculateTotalPrice().toLocaleString()} FCFA
                  </Text>
                </View>
              </View>
            </View>
          </View>
        )}
      </Animated.ScrollView>

      {/* Bottom Action */}
      <View className="bg-white px-4 py-3 border-t border-gray-200">
        <TouchableOpacity
          onPress={handleReservation}
          disabled={!canProceed()}
          className={`py-4 rounded-xl ${canProceed() ? "" : "bg-gray-300"}`}
          style={canProceed() ? { backgroundColor: "#0044EA" } : {}}>
          <Text
            className={`text-center font-semibold text-lg ${
              canProceed() ? "text-white" : "text-gray-500"
            }`}>
            {step === "dates"
              ? "Continue"
              : step === "details"
              ? "Review Booking"
              : "Confirm Reservation"}
          </Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}
