import HeaderWrapper from "@/components/HeaderWrapper";
import {
  AlertCircle,
  Calendar,
  CheckCircle,
  ChevronRight,
  Clock,
  MapPin,
  Phone,
  Star,
  User,
  XCircle,
} from "lucide-react-native";
import React, { useState } from "react";
import {
  FlatList,
  Image,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Visits() {
  const [activeTab, setActiveTab] = useState("upcoming");

  // Mock data for visits with Cameroon context
  const upcomingVisits = [
    {
      id: "1",
      propertyTitle: "Modern 2BR Apartment with Pool",
      location: "Bonapriso, near Marché Congo",
      date: "2025-07-22",
      time: "2:00 PM - 3:00 PM",
      landlordName: "M. Jean Kouam",
      landlordPhone: "+237 677 123 456",
      price: "120,000 XAF/mo",
      image:
        "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=300&h=200&fit=crop",
      status: "confirmed",
      visitType: "Instant Tour",
    },
    {
      id: "2",
      propertyTitle: "1BR Studio in City Center",
      location: "New Bell, near Total Station",
      date: "2025-07-25",
      time: "10:00 AM - 11:00 AM",
      landlordName: "Mme. Marie Nkomo",
      landlordPhone: "+237 696 987 654",
      price: "85,000 XAF/mo",
      image:
        "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=300&h=200&fit=crop",
      status: "pending",
      visitType: "Scheduled Visit",
    },
  ];

  const pastVisits = [
    {
      id: "3",
      propertyTitle: "3BR Family House with Garden",
      location: "Bastos, near Embassy",
      date: "2025-07-15",
      time: "3:00 PM - 4:00 PM",
      landlordName: "M. Paul Mbarga",
      landlordPhone: "+237 655 444 777",
      price: "150,000 XAF/mo",
      image:
        "https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=300&h=200&fit=crop",
      status: "completed",
      visitType: "Property Tour",
      feedback: "Great property, considering application",
      rating: 4.5,
    },
    {
      id: "4",
      propertyTitle: "Student Apartment near UY1",
      location: "Makepe, near University",
      date: "2025-07-10",
      time: "11:00 AM - 12:00 PM",
      landlordName: "M. Francis Talla",
      landlordPhone: "+237 678 555 888",
      price: "65,000 XAF/mo",
      image:
        "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=300&h=200&fit=crop",
      status: "cancelled",
      visitType: "Initial Visit",
      cancelReason: "Property no longer available",
    },
  ];

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "confirmed":
        return <CheckCircle size={16} color="#10B981" />;
      case "pending":
        return <AlertCircle size={16} color="#F59E0B" />;
      case "completed":
        return <CheckCircle size={16} color="#10B981" />;
      case "cancelled":
        return <XCircle size={16} color="#EF4444" />;
      default:
        return <Clock size={16} color="#6B7280" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "confirmed":
        return "text-green-600";
      case "pending":
        return "text-yellow-600";
      case "completed":
        return "text-green-600";
      case "cancelled":
        return "text-red-600";
      default:
        return "text-gray-600";
    }
  };

  const renderUpcomingVisit = ({ item }: { item: any }) => (
    <View className="mb-4 bg-white border border-gray-100 shadow-sm rounded-xl">
      <View className="p-4">
        <View className="flex-row items-start justify-between mb-3">
          <View className="flex-1 mr-3">
            <Text className="text-lg font-semibold text-gray-900 mb-1">
              {item.propertyTitle}
            </Text>
            <View className="flex-row items-center mb-1">
              <MapPin size={14} color="#666" />
              <Text className="ml-1 text-sm text-gray-600">
                {item.location}
              </Text>
            </View>
            <Text className="text-base font-bold" style={{ color: "#0044EA" }}>
              {item.price}
            </Text>
          </View>
          <Image
            source={{ uri: item.image }}
            className="w-20 h-20 rounded-lg"
            resizeMode="cover"
          />
        </View>

        <View className="p-3 mb-3 bg-gray-50 rounded-lg">
          <View className="flex-row items-center justify-between mb-2">
            <View className="flex-row items-center">
              <Calendar size={16} color="#666" />
              <Text className="ml-2 text-sm font-medium text-gray-700">
                {item.date}
              </Text>
            </View>
            <View className="flex-row items-center">
              <Clock size={16} color="#666" />
              <Text className="ml-2 text-sm font-medium text-gray-700">
                {item.time}
              </Text>
            </View>
          </View>

          <View className="flex-row items-center justify-between">
            <View className="flex-row items-center">
              {getStatusIcon(item.status)}
              <Text
                className={`ml-2 text-sm font-medium ${getStatusColor(
                  item.status
                )}`}>
                {item.status.charAt(0).toUpperCase() + item.status.slice(1)}
              </Text>
            </View>
            <View className="px-2 py-1" style={{ backgroundColor: "#E6F0FF" }}>
              <Text
                className="text-xs font-medium"
                style={{ color: "#0044EA" }}>
                {item.visitType}
              </Text>
            </View>
          </View>
        </View>

        <View className="flex-row items-center justify-between mb-3">
          <View className="flex-row items-center">
            <User size={16} color="#666" />
            <Text className="ml-2 text-sm text-gray-700">
              {item.landlordName}
            </Text>
          </View>
          <TouchableOpacity className="flex-row items-center">
            <Phone size={16} color="#0044EA" />
            <Text
              className="ml-1 text-sm font-medium"
              style={{ color: "#0044EA" }}>
              {item.landlordPhone}
            </Text>
          </TouchableOpacity>
        </View>

        <View className="flex-row space-x-2">
          <TouchableOpacity
            className="flex-1 py-2"
            style={{ backgroundColor: "#0044EA" }}
            rounded-lg>
            <Text className="text-sm font-medium text-center text-white">
              View Details
            </Text>
          </TouchableOpacity>
          <TouchableOpacity className="flex-1 py-2 border border-gray-300 rounded-lg">
            <Text className="text-sm font-medium text-center text-gray-700">
              Reschedule
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );

  const renderPastVisit = ({ item }: { item: any }) => (
    <View className="mb-4 bg-white border border-gray-100 shadow-sm rounded-xl">
      <View className="p-4">
        <View className="flex-row items-start justify-between mb-3">
          <View className="flex-1 mr-3">
            <Text className="text-lg font-semibold text-gray-900 mb-1">
              {item.propertyTitle}
            </Text>
            <View className="flex-row items-center mb-1">
              <MapPin size={14} color="#666" />
              <Text className="ml-1 text-sm text-gray-600">
                {item.location}
              </Text>
            </View>
            <Text className="text-base font-bold" style={{ color: "#0044EA" }}>
              {item.price}
            </Text>
          </View>
          <Image
            source={{ uri: item.image }}
            className="w-20 h-20 rounded-lg"
            resizeMode="cover"
          />
        </View>

        <View className="flex-row items-center justify-between mb-3">
          <View className="flex-row items-center">
            <Calendar size={16} color="#666" />
            <Text className="ml-2 text-sm text-gray-600">
              {item.date} • {item.time}
            </Text>
          </View>
          <View className="flex-row items-center">
            {getStatusIcon(item.status)}
            <Text
              className={`ml-2 text-sm font-medium ${getStatusColor(
                item.status
              )}`}>
              {item.status.charAt(0).toUpperCase() + item.status.slice(1)}
            </Text>
          </View>
        </View>

        {item.status === "completed" && item.rating && (
          <View className="p-3 mb-3 bg-green-50 rounded-lg">
            <View className="flex-row items-center justify-between mb-2">
              <Text className="text-sm font-medium text-green-800">
                Your Rating
              </Text>
              <View className="flex-row items-center">
                <Star size={14} color="#F59E0B" fill="#F59E0B" />
                <Text className="ml-1 text-sm font-medium text-gray-700">
                  {item.rating}
                </Text>
              </View>
            </View>
            {item.feedback && (
              <Text className="text-sm text-green-700">{item.feedback}</Text>
            )}
          </View>
        )}

        {item.status === "cancelled" && item.cancelReason && (
          <View className="p-3 mb-3 bg-red-50 rounded-lg">
            <Text className="text-sm font-medium text-red-800 mb-1">
              Cancellation Reason
            </Text>
            <Text className="text-sm text-red-700">{item.cancelReason}</Text>
          </View>
        )}

        <View className="flex-row space-x-2">
          <TouchableOpacity
            className="flex-1 py-2 border"
            style={{ borderColor: "#0044EA" }}
            rounded-lg>
            <Text
              className="text-sm font-medium text-center"
              style={{ color: "#0044EA" }}>
              View Details
            </Text>
          </TouchableOpacity>
          {item.status === "completed" && (
            <TouchableOpacity
              className="flex-1 py-2"
              style={{ backgroundColor: "#0044EA" }}
              rounded-lg>
              <Text className="text-sm font-medium text-center text-white">
                Book Again
              </Text>
            </TouchableOpacity>
          )}
        </View>
      </View>
    </View>
  );

  return (
    <SafeAreaView className="flex-1 bg-white" edges={["top"]}>
      {/* Fixed Header */}
      <HeaderWrapper>
        <View className="flex-row items-center justify-between w-full">
          <View className="flex-row items-center gap-2">
            {/* <View className="flex items-center justify-center w-8 h-8 p-6 rounded-lg bg-rose-500">
                            <Home size={24} color="#fff" />
                        </View> */}
            <Text className="text-2xl font-proxima-bold text-gray-800">
              My Visits
            </Text>
          </View>
          <TouchableOpacity className="p-2 rounded-full">
            <Calendar size={24} color="#0044EA" />
          </TouchableOpacity>
        </View>
      </HeaderWrapper>

      {/* Tab Navigation */}
      <View className="px-4 py-3 bg-gray-50">
        <View className="flex-row p-1 bg-white rounded-lg shadow-sm">
          <TouchableOpacity
            className={`flex-1 py-3 px-4 rounded-md ${
              activeTab === "upcoming" ? "" : ""
            }`}
            style={
              activeTab === "upcoming" ? { backgroundColor: "#0044EA" } : {}
            }
            onPress={() => setActiveTab("upcoming")}>
            <Text
              className={`text-center font-medium ${
                activeTab === "upcoming" ? "text-white" : "text-gray-600"
              }`}>
              Upcoming ({upcomingVisits.length})
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            className={`flex-1 py-3 px-4 rounded-md ${
              activeTab === "past" ? "" : ""
            }`}
            style={activeTab === "past" ? { backgroundColor: "#0044EA" } : {}}
            onPress={() => setActiveTab("past")}>
            <Text
              className={`text-center font-medium ${
                activeTab === "past" ? "text-white" : "text-gray-600"
              }`}>
              Past ({pastVisits.length})
            </Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Content */}
      <ScrollView
        className="flex-1 px-4 py-4"
        showsVerticalScrollIndicator={false}>
        {activeTab === "upcoming" ? (
          <>
            {upcomingVisits.length > 0 ? (
              <>
                <View className="flex-row items-center justify-between mb-4">
                  <Text className="text-lg font-proxima-bold text-gray-800">
                    Upcoming Visits
                  </Text>
                  <TouchableOpacity className="flex-row items-center">
                    <Text
                      className="text-sm font-proxima-medium mr-1"
                      style={{ color: "#0044EA" }}>
                      Schedule New
                    </Text>
                    <ChevronRight size={16} color="#0044EA" />
                  </TouchableOpacity>
                </View>
                <FlatList
                  data={upcomingVisits}
                  renderItem={renderUpcomingVisit}
                  keyExtractor={(item) => item.id}
                  showsVerticalScrollIndicator={false}
                  scrollEnabled={false}
                />
              </>
            ) : (
              <View className="items-center justify-center py-16">
                <Calendar size={64} color="#D1D5DB" />
                <Text className="mt-4 text-xl font-proxima-semibold text-gray-400">
                  No Upcoming Visits
                </Text>
                <Text className="mt-2 text-center font-proxima-normal text-gray-500">
                  Schedule your first property visit to find your perfect home
                </Text>
                <TouchableOpacity
                  className="px-6 py-3 mt-6 rounded-lg"
                  style={{ backgroundColor: "#0044EA" }}>
                  <Text className="font-medium text-white">
                    Browse Properties
                  </Text>
                </TouchableOpacity>
              </View>
            )}
          </>
        ) : (
          <>
            {pastVisits.length > 0 ? (
              <>
                <View className="flex-row items-center justify-between mb-4">
                  <Text className="text-lg font-proxima-bold text-gray-800">
                    Visit History
                  </Text>
                  <TouchableOpacity className="flex-row items-center">
                    <Text
                      className="text-sm font-proxima-medium mr-1"
                      style={{ color: "#0044EA" }}>
                      Export
                    </Text>
                    <ChevronRight size={16} color="#0044EA" />
                  </TouchableOpacity>
                </View>
                <FlatList
                  data={pastVisits}
                  renderItem={renderPastVisit}
                  keyExtractor={(item) => item.id}
                  showsVerticalScrollIndicator={false}
                  scrollEnabled={false}
                />
              </>
            ) : (
              <View className="items-center justify-center py-16">
                <CheckCircle size={64} color="#D1D5DB" />
                <Text className="mt-4 text-xl font-proxima-semibold text-gray-400">
                  No Visit History
                </Text>
                <Text className="mt-2 text-center font-proxima-normal text-gray-500">
                  Your completed and cancelled visits will appear here
                </Text>
              </View>
            )}
          </>
        )}

        {/* Quick Actions */}
        <View className="mt-8 mb-6">
          <Text className="mb-4 text-lg font-proxima-bold text-gray-800">
            Quick Actions
          </Text>
          <View className="space-y-3">
            <TouchableOpacity className="flex-row items-center p-4 bg-white border border-gray-200 rounded-xl">
              <View
                className="p-2 mr-3 rounded-lg"
                style={{ backgroundColor: "#E6F0FF" }}>
                <Calendar size={20} color="#0044EA" />
              </View>
              <View className="flex-1">
                <Text className="text-base font-proxima-medium text-gray-900">
                  Schedule New Visit
                </Text>
                <Text className="text-sm font-proxima-normal text-gray-500">
                  Book a tour for properties you&apos;re interested in
                </Text>
              </View>
              <ChevronRight size={20} color="#666" />
            </TouchableOpacity>

            <TouchableOpacity className="flex-row items-center p-4 bg-white border border-gray-200 rounded-xl">
              <View className="p-2 mr-3 bg-blue-100 rounded-lg">
                <Clock size={20} color="#3B82F6" />
              </View>
              <View className="flex-1">
                <Text className="text-base font-proxima-medium text-gray-900">
                  Instant Tours Available
                </Text>
                <Text className="text-sm font-proxima-normal text-gray-500">
                  See properties with immediate availability
                </Text>
              </View>
              <ChevronRight size={20} color="#666" />
            </TouchableOpacity>

            <TouchableOpacity className="flex-row items-center p-4 bg-white border border-gray-200 rounded-xl">
              <View className="p-2 mr-3 bg-green-100 rounded-lg">
                <Star size={20} color="#10B981" />
              </View>
              <View className="flex-1">
                <Text className="text-base font-proxima-medium text-gray-900">
                  Leave Feedback
                </Text>
                <Text className="text-sm font-proxima-normal text-gray-500">
                  Rate and review your visit experience
                </Text>
              </View>
              <ChevronRight size={20} color="#666" />
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
