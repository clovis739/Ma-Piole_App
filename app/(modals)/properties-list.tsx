import HeaderWrapper from "@/components/HeaderWrapper";
import {
  ArrowLeft,
  Car,
  Droplets,
  Filter,
  Heart,
  List,
  Map as MapIcon,
  MapPin,
  Minus,
  Navigation,
  Plus,
  Shield,
  Star,
  Wifi,
  X,
  Zap,
} from "lucide-react-native";
import React, { useState } from "react";
import { FlatList, Image, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function PropertiesList() {
  const [isMapView, setIsMapView] = useState(false);
  const [selectedProperty, setSelectedProperty] = useState<any>(null);

  // Mock data for all properties in Cameroon
  const allProperties = [
    {
      id: "1",
      title: "Modern 2BR Apartment with Pool",
      location: "Bonapriso, Douala",
      price: "120,000 XAF/mo",
      rating: 4.8,
      reviews: 89,
      image:
        "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=400&h=300&fit=crop",
      type: "2BR Apartment",
      bedrooms: 2,
      bathrooms: 2,
      size: "85m²",
      amenities: ["water", "power", "security", "wifi"],
      instantTour: true,
      verified: true,
    },
    {
      id: "2",
      title: "1BR Studio in City Center",
      location: "Centre-ville, Yaoundé",
      price: "75,000 XAF/mo",
      rating: 4.6,
      reviews: 124,
      image:
        "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=400&h=300&fit=crop",
      type: "Studio",
      bedrooms: 1,
      bathrooms: 1,
      size: "45m²",
      amenities: ["water", "power", "wifi"],
      instantTour: false,
      verified: true,
    },
    {
      id: "3",
      title: "3BR Family House with Garden",
      location: "Bastos, Yaoundé",
      price: "180,000 XAF/mo",
      rating: 4.9,
      reviews: 67,
      image:
        "https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=400&h=300&fit=crop",
      type: "3BR House",
      bedrooms: 3,
      bathrooms: 2,
      size: "120m²",
      amenities: ["water", "power", "security", "wifi", "parking"],
      instantTour: true,
      verified: true,
    },
    {
      id: "4",
      title: "Luxury Penthouse Downtown",
      location: "Bonanjo, Douala",
      price: "250,000 XAF/mo",
      rating: 4.7,
      reviews: 43,
      image:
        "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=400&h=300&fit=crop",
      type: "Penthouse",
      bedrooms: 3,
      bathrooms: 3,
      size: "150m²",
      amenities: ["water", "power", "security", "wifi", "parking"],
      instantTour: true,
      verified: true,
    },
    {
      id: "5",
      title: "Student Apartment near University",
      location: "Makepe, Douala",
      price: "45,000 XAF/mo",
      rating: 4.2,
      reviews: 156,
      image:
        "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=400&h=300&fit=crop",
      type: "Student Housing",
      bedrooms: 1,
      bathrooms: 1,
      size: "35m²",
      amenities: ["water", "power", "wifi"],
      instantTour: false,
      verified: false,
    },
    {
      id: "6",
      title: "Cozy 2BR near Market",
      location: "New Bell, Douala",
      price: "90,000 XAF/mo",
      rating: 4.4,
      reviews: 91,
      image:
        "https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=400&h=300&fit=crop",
      type: "2BR Apartment",
      bedrooms: 2,
      bathrooms: 1,
      size: "65m²",
      amenities: ["water", "power", "security"],
      instantTour: true,
      verified: true,
    },
    {
      id: "7",
      title: "Executive Suite with View",
      location: "Akwa, Douala",
      price: "200,000 XAF/mo",
      rating: 4.8,
      reviews: 78,
      image:
        "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=400&h=300&fit=crop",
      type: "Executive Suite",
      bedrooms: 2,
      bathrooms: 2,
      size: "100m²",
      amenities: ["water", "power", "security", "wifi", "parking"],
      instantTour: true,
      verified: true,
    },
    {
      id: "8",
      title: "Budget-Friendly Studio",
      location: "Bepanda, Douala",
      price: "35,000 XAF/mo",
      rating: 3.9,
      reviews: 34,
      image:
        "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=400&h=300&fit=crop",
      type: "Studio",
      bedrooms: 1,
      bathrooms: 1,
      size: "30m²",
      amenities: ["water", "power"],
      instantTour: false,
      verified: false,
    },
  ];

  const renderAmenityIcon = (amenity: string) => {
    switch (amenity) {
      case "water":
        return <Droplets size={14} color="#059669" />;
      case "power":
        return <Zap size={14} color="#DC2626" />;
      case "security":
        return <Shield size={14} color="#7C3AED" />;
      case "wifi":
        return <Wifi size={14} color="#2563EB" />;
      case "parking":
        return <Car size={14} color="#F59E0B" />;
      default:
        return null;
    }
  };

  const renderPropertyCard = ({ item }: { item: any }) => (
    <TouchableOpacity className="mb-4 bg-white border border-gray-100 shadow-sm rounded-xl">
      <View className="relative">
        <Image
          source={{ uri: item.image }}
          className="w-full h-48 rounded-t-xl"
          resizeMode="cover"
        />
        <TouchableOpacity className="absolute p-2 bg-white rounded-full shadow-sm top-3 right-3">
          <Heart size={18} color="#666" />
        </TouchableOpacity>

        {/* Badges */}
        <View className="absolute top-3 left-3">
          <View className="flex-row space-x-2">
            {item.instantTour && (
              <View
                className="px-2 py-1 rounded-md"
                style={{ backgroundColor: "#0044EA" }}>
                <Text className="text-xs font-medium text-white">
                  Instant Tour
                </Text>
              </View>
            )}
            {item.verified && (
              <View className="px-2 py-1 bg-green-500 rounded-md">
                <Text className="text-xs font-medium text-white">Verified</Text>
              </View>
            )}
          </View>
        </View>

        {/* Property Type Badge */}
        <View className="absolute px-2 py-1 rounded-md bottom-3 left-3 bg-black/70">
          <Text className="text-xs font-medium text-white">{item.type}</Text>
        </View>
      </View>

      <View className="p-4">
        <Text className="mb-2 text-lg font-semibold text-gray-900">
          {item.title}
        </Text>

        <View className="flex-row items-center mb-2">
          <MapPin size={16} color="#666" />
          <Text className="ml-1 text-sm text-gray-600">{item.location}</Text>
        </View>

        {/* Property Details */}
        <View className="flex-row items-center mb-3 space-x-4">
          <Text className="text-sm text-gray-600">{item.bedrooms} bed</Text>
          <Text className="text-sm text-gray-600">{item.bathrooms} bath</Text>
          <Text className="text-sm text-gray-600">{item.size}</Text>
        </View>

        {/* Amenities */}
        <View className="flex-row items-center mb-3 space-x-2">
          {item.amenities.slice(0, 4).map((amenity: string, index: number) => (
            <View key={index}>{renderAmenityIcon(amenity)}</View>
          ))}
          {item.amenities.length > 4 && (
            <Text className="text-xs text-gray-500">
              +{item.amenities.length - 4}
            </Text>
          )}
        </View>

        <View className="flex-row items-center justify-between">
          <View className="flex-row items-center">
            <Star size={16} color="#F59E0B" fill="#F59E0B" />
            <Text className="ml-1 text-sm font-medium text-gray-700">
              {item.rating}
            </Text>
            <Text className="ml-1 text-sm text-gray-500">({item.reviews})</Text>
          </View>
          <View>
            <Text className="text-xl font-bold" style={{ color: "#0044EA" }}>
              {item.price}
            </Text>
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );

  const renderMapView = () => {
    return (
      <View className="absolute inset-0">
        {/* Enhanced Map Background */}
        <View className="flex-1" style={{ backgroundColor: "#f0f9ff" }}>
          {/* Map Street Pattern */}
          <View className="absolute inset-0 opacity-20">
            {/* Horizontal Streets */}
            {[...Array(12)].map((_, i) => (
              <View
                key={`h-${i}`}
                className="absolute bg-gray-400 opacity-30"
                style={{
                  top: 80 + i * 60,
                  left: 0,
                  right: 0,
                  height: 2,
                }}
              />
            ))}
            {/* Vertical Streets */}
            {[...Array(8)].map((_, i) => (
              <View
                key={`v-${i}`}
                className="absolute bg-gray-400 opacity-30"
                style={{
                  left: 40 + i * 50,
                  top: 80,
                  bottom: 0,
                  width: 2,
                }}
              />
            ))}
          </View>

          {/* Neighborhood Areas */}
          <View className="absolute inset-0">
            {/* Douala Area */}
            <View
              className="absolute bg-blue-100 opacity-30 rounded-3xl"
              style={{ top: 120, left: 40, width: 140, height: 180 }}
            />
            <Text
              className="absolute text-xs font-semibold text-blue-600 opacity-70"
              style={{ top: 130, left: 70 }}>
              Douala
            </Text>

            {/* Yaoundé Area */}
            <View
              className="absolute bg-green-100 opacity-30 rounded-3xl"
              style={{ top: 180, right: 50, width: 120, height: 160 }}
            />
            <Text
              className="absolute text-xs font-semibold text-green-600 opacity-70"
              style={{ top: 190, right: 80 }}>
              Yaoundé
            </Text>
          </View>

          {/* Enhanced Property Pins */}
          {allProperties.map((property, index) => {
            const isSelected = selectedProperty?.id === property.id;
            const pinColor = property.verified
              ? "#10b981"
              : property.instantTour
              ? "#0044EA"
              : "#f43f5e";

            return (
              <TouchableOpacity
                key={property.id}
                className={`absolute rounded-2xl shadow-lg ${
                  isSelected ? "z-20" : "z-10"
                }`}
                style={{
                  top: 140 + (index % 3) * 100 + Math.sin(index * 1.5) * 40,
                  left: 60 + index * 35 + Math.cos(index * 1.2) * 80,
                  backgroundColor: pinColor,
                  transform: [{ scale: isSelected ? 1.2 : 1 }],
                }}
                onPress={() =>
                  setSelectedProperty(isSelected ? null : property)
                }>
                <View className="px-3 py-2 items-center min-w-[60px]">
                  <Text className="text-xs font-bold text-white">
                    {property.price.split(" ")[0].replace(",", "K")}
                  </Text>
                  <Text className="text-xs text-white opacity-90">XAF</Text>
                </View>

                {/* Enhanced Pin Pointer */}
                <View className="absolute -bottom-1 left-1/2 transform -translate-x-1/2">
                  <View
                    className="w-3 h-3 rotate-45 border-t border-l border-white"
                    style={{ backgroundColor: pinColor }}
                  />
                </View>

                {/* Status Indicator */}
                <View className="absolute -top-1 -right-1">
                  <View
                    className="w-4 h-4 rounded-full border-2 border-white flex items-center justify-center"
                    style={{
                      backgroundColor: property.verified
                        ? "#22c55e"
                        : property.instantTour
                        ? "#0044EA"
                        : "#ef4444",
                    }}>
                    <View className="w-2 h-2 rounded-full bg-white" />
                  </View>
                </View>
              </TouchableOpacity>
            );
          })}

          {/* Property Detail Popup */}
          {selectedProperty && (
            <View className="absolute bottom-32 left-4 right-4 z-30">
              <View className="bg-white rounded-2xl shadow-2xl p-4 border border-gray-100">
                <View className="flex-row">
                  <Image
                    source={{ uri: selectedProperty.image }}
                    className="w-20 h-20 rounded-xl"
                    resizeMode="cover"
                  />
                  <View className="flex-1 ml-4">
                    <Text
                      className="text-lg font-bold text-gray-900"
                      numberOfLines={2}>
                      {selectedProperty.title}
                    </Text>
                    <View className="flex-row items-center mt-1">
                      <MapPin size={14} color="#666" />
                      <Text
                        className="ml-1 text-sm text-gray-600"
                        numberOfLines={1}>
                        {selectedProperty.location}
                      </Text>
                    </View>
                    <View className="flex-row items-center justify-between mt-2">
                      <View className="flex-row items-center">
                        <Star size={14} color="#F59E0B" fill="#F59E0B" />
                        <Text className="ml-1 text-sm font-medium text-gray-700">
                          {selectedProperty.rating}
                        </Text>
                      </View>
                      <Text
                        className="text-lg font-bold"
                        style={{ color: "#0044EA" }}>
                        {selectedProperty.price}
                      </Text>
                    </View>
                  </View>
                </View>

                {/* Property badges */}
                <View className="flex-row mt-3 space-x-2">
                  {selectedProperty.verified && (
                    <View className="px-2 py-1 bg-green-100 rounded-full">
                      <Text className="text-xs font-medium text-green-700">
                        Verified
                      </Text>
                    </View>
                  )}
                  {selectedProperty.instantTour && (
                    <View className="px-2 py-1 bg-orange-100 rounded-full">
                      <Text className="text-xs font-medium text-orange-700">
                        Instant Tour
                      </Text>
                    </View>
                  )}
                  <View className="px-2 py-1 bg-gray-100 rounded-full">
                    <Text className="text-xs font-medium text-gray-700">
                      {selectedProperty.bedrooms}BR |{" "}
                      {selectedProperty.bathrooms}BA
                    </Text>
                  </View>
                </View>
              </View>

              {/* Close button */}
              <TouchableOpacity
                className="absolute -top-2 -right-2 bg-white rounded-full p-2 shadow-lg"
                onPress={() => setSelectedProperty(null)}>
                <X size={16} color="#6B7280" />
              </TouchableOpacity>
            </View>
          )}

          {/* Enhanced Map Controls */}
          <View className="absolute bottom-40 right-4">
            <View className="bg-white/90 backdrop-blur-sm rounded-2xl shadow-lg border border-white/50">
              <TouchableOpacity className="p-4 border-b border-gray-100/50">
                <Plus size={20} color="#374151" />
              </TouchableOpacity>
              <TouchableOpacity className="p-4">
                <Minus size={20} color="#374151" />
              </TouchableOpacity>
            </View>
          </View>

          {/* Current Location Button */}
          <View className="absolute bottom-40 left-4">
            <TouchableOpacity className="bg-white/90 backdrop-blur-sm p-4 rounded-2xl shadow-lg border border-white/50">
              <Navigation size={24} color="#3B82F6" />
            </TouchableOpacity>
          </View>
        </View>

        {/* Refined Map Header Overlay */}
        <View className="absolute top-0 left-0 right-0">
          <SafeAreaView>
            <View className="px-4 py-3">
              {/* Navigation */}
              <View className="flex-row items-center justify-between w-full">
                <TouchableOpacity className="p-3 bg-white/90 rounded-full shadow-lg backdrop-blur-sm">
                  <ArrowLeft size={20} color="#374151" />
                </TouchableOpacity>
                <View className="items-center bg-white/90 px-4 py-2 rounded-full shadow-lg backdrop-blur-sm">
                  <Text className="text-base font-bold text-gray-800 font-proxima-bold">
                    Properties Map
                  </Text>
                  <Text className="text-xs text-gray-500">
                    {allProperties.length} available
                  </Text>
                </View>
                <TouchableOpacity className="p-3 bg-white/90 rounded-full shadow-lg backdrop-blur-sm">
                  <Filter size={20} color="#0044EA" />
                </TouchableOpacity>
              </View>
            </View>
          </SafeAreaView>
        </View>

        {/* Map Statistics */}
        <View className="absolute bottom-20 left-4">
          <View className="bg-white/90 backdrop-blur-sm rounded-2xl shadow-lg px-4 py-3 border border-white/50">
            <View className="flex-row items-center space-x-4">
              <View className="items-center">
                <Text
                  className="text-lg font-bold"
                  style={{ color: "#0044EA" }}>
                  {allProperties.length}
                </Text>
                <Text className="text-xs text-gray-600">Available</Text>
              </View>
              <View className="items-center">
                <Text className="text-lg font-bold text-green-500">
                  {allProperties.filter((p) => p.verified).length}
                </Text>
                <Text className="text-xs text-gray-600">Verified</Text>
              </View>
              <View className="items-center">
                <Text className="text-lg font-bold text-orange-500">
                  {allProperties.filter((p) => p.instantTour).length}
                </Text>
                <Text className="text-xs text-gray-600">Tours</Text>
              </View>
            </View>
          </View>
        </View>
      </View>
    );
  };

  return (
    <View className="flex-1 bg-white">
      {isMapView ? (
        // Full-screen Map View
        renderMapView()
      ) : (
        // Regular List View
        <SafeAreaView className="flex-1 bg-white">
          {/* Fixed Header */}
          <HeaderWrapper>
            <View className="w-full">
              {/* Top Navigation */}
              <View className="flex-row items-center justify-between w-full">
                <TouchableOpacity className="p-2">
                  <ArrowLeft size={24} color="#374151" />
                </TouchableOpacity>
                <Text className="text-xl font-bold text-gray-800 font-proxima-bold">
                  All Properties
                </Text>
                <TouchableOpacity className="p-2">
                  <Filter size={24} color="#0044EA" />
                </TouchableOpacity>
              </View>
            </View>
          </HeaderWrapper>

          {/* Results Count */}
          <View className="px-4 py-3">
            <Text className="text-sm text-gray-600">
              {allProperties.length} properties found in Cameroon
            </Text>
          </View>

          {/* Content Area */}
          <View className="flex-1">
            <FlatList
              data={allProperties}
              renderItem={renderPropertyCard}
              keyExtractor={(item) => item.id}
              contentContainerStyle={{ padding: 16, paddingBottom: 100 }}
              showsVerticalScrollIndicator={false}
            />
          </View>
        </SafeAreaView>
      )}

      {/* Floating Action Button */}
      <View className="absolute bottom-6 right-6">
        <TouchableOpacity
          className="flex-row items-center px-4 py-3 shadow-lg rounded-full"
          style={{
            backgroundColor: "#0044EA",
            shadowColor: "#000",
            shadowOffset: {
              width: 0,
              height: 4,
            },
            shadowOpacity: 0.25,
            shadowRadius: 8,
            elevation: 8,
          }}
          onPress={() => setIsMapView(!isMapView)}>
          {isMapView ? (
            <>
              <List size={20} color="#fff" />
              <Text className="ml-2 font-medium text-white font-proxima-medium">
                List
              </Text>
            </>
          ) : (
            <>
              <MapIcon size={20} color="#fff" />
              <Text className="ml-2 font-medium text-white font-proxima-medium">
                Map
              </Text>
            </>
          )}
        </TouchableOpacity>
      </View>
    </View>
  );
}
