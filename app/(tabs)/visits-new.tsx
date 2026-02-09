import HeaderWrapper from "@/components/HeaderWrapper";
import { Calendar, ChevronRight } from "lucide-react-native";
import React, { useState } from "react";
import { ScrollView, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import VisitsList from "@/components/sections/VisitsList";
import { useVisits } from "@/hooks/useVisits";
import LoadingSpinner from "@/components/ui/LoadingSpinner";

export default function Visits() {
  const [activeTab, setActiveTab] = useState("upcoming");
  const { upcomingVisits, pastVisits, loading, error, refetch } = useVisits();

  const handleScheduleNew = () => {
    console.log('Navigate to schedule new visit');
  };

  const handleExport = () => {
    console.log('Export visit history');
  };

  const quickActions = [
    {
      id: 'schedule',
      icon: Calendar,
      title: 'Schedule New Visit',
      description: 'Book a tour for properties you\'re interested in',
      onPress: handleScheduleNew,
      bgColor: '#E6F0FF',
      iconColor: '#0044EA'
    },
    {
      id: 'instant',
      icon: ChevronRight,
      title: 'Instant Tours Available',
      description: 'See properties with immediate availability',
      onPress: () => console.log('View instant tours'),
      bgColor: '#DBEAFE',
      iconColor: '#3B82F6'
    },
    {
      id: 'feedback',
      icon: ChevronRight,
      title: 'Leave Feedback',
      description: 'Rate and review your visit experience',
      onPress: () => console.log('Leave feedback'),
      bgColor: '#D1FAE5',
      iconColor: '#10B981'
    }
  ];

  return (
    <SafeAreaView className="flex-1 bg-white" edges={["top"]}>
      <HeaderWrapper>
        <View className="flex-row items-center justify-between w-full">
          <View className="flex-row items-center gap-2">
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
            onPress={() => setActiveTab("upcoming")}
          >
            <Text
              className={`text-center font-medium ${
                activeTab === "upcoming" ? "text-white" : "text-gray-600"
              }`}
            >
              Upcoming ({upcomingVisits.length})
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            className={`flex-1 py-3 px-4 rounded-md ${
              activeTab === "past" ? "" : ""
            }`}
            style={activeTab === "past" ? { backgroundColor: "#0044EA" } : {}}
            onPress={() => setActiveTab("past")}
          >
            <Text
              className={`text-center font-medium ${
                activeTab === "past" ? "text-white" : "text-gray-600"
              }`}
            >
              Past ({pastVisits.length})
            </Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Content */}
      <ScrollView
        className="flex-1 px-4 py-4"
        showsVerticalScrollIndicator={false}
      >
        {activeTab === "upcoming" ? (
          <View>
            <View className="flex-row items-center justify-between mb-4">
              <Text className="text-lg font-proxima-bold text-gray-800">
                Upcoming Visits
              </Text>
              <TouchableOpacity className="flex-row items-center" onPress={handleScheduleNew}>
                <Text className="text-sm font-proxima-medium mr-1" style={{ color: "#0044EA" }}>
                  Schedule New
                </Text>
                <ChevronRight size={16} color="#0044EA" />
              </TouchableOpacity>
            </View>
            <VisitsList
              visits={upcomingVisits}
              loading={loading}
              error={error}
              onRetry={refetch}
              type="upcoming"
              onVisitPress={(visit) => console.log('View visit details:', visit.id)}
              onReschedule={(visit) => console.log('Reschedule visit:', visit.id)}
              onCancel={(visit) => console.log('Cancel visit:', visit.id)}
            />
          </View>
        ) : (
          <View>
            <View className="flex-row items-center justify-between mb-4">
              <Text className="text-lg font-proxima-bold text-gray-800">
                Visit History
              </Text>
              <TouchableOpacity className="flex-row items-center" onPress={handleExport}>
                <Text className="text-sm font-proxima-medium mr-1" style={{ color: "#0044EA" }}>
                  Export
                </Text>
                <ChevronRight size={16} color="#0044EA" />
              </TouchableOpacity>
            </View>
            <VisitsList
              visits={pastVisits}
              loading={loading}
              error={error}
              onRetry={refetch}
              type="past"
              onVisitPress={(visit) => console.log('View visit details:', visit.id)}
              onBookAgain={(visit) => console.log('Book again:', visit.id)}
            />
          </View>
        )}

        {/* Quick Actions */}
        <View className="mt-8 mb-6">
          <Text className="mb-4 text-lg font-proxima-bold text-gray-800">
            Quick Actions
          </Text>
          <View className="space-y-3">
            {quickActions.map((action) => (
              <TouchableOpacity
                key={action.id}
                className="flex-row items-center p-4 bg-white border border-gray-200 rounded-xl"
                onPress={action.onPress}
              >
                <View
                  className="p-2 mr-3 rounded-lg"
                  style={{ backgroundColor: action.bgColor }}
                >
                  <action.icon size={20} color={action.iconColor} />
                </View>
                <View className="flex-1">
                  <Text className="text-base font-proxima-medium text-gray-900">
                    {action.title}
                  </Text>
                  <Text className="text-sm font-proxima-normal text-gray-500">
                    {action.description}
                  </Text>
                </View>
                <ChevronRight size={20} color="#666" />
              </TouchableOpacity>
            ))}
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
