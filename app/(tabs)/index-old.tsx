import BrowseAllSection from "@/components/BrowseAllSection";
import HeaderWrapper from "@/components/HeaderWrapper";
import HeroSection from "@/components/HeroSection";
import InstantTours from "@/components/InstantTours";
import LocationChip from "@/components/LocationChip";
import PropertyList from "@/components/PropertyList";
import QuickFilters from "@/components/QuickFilters";
import SearchBar from "@/components/SearchBar";
import SpecialOffers from "@/components/SpecialOffers";
import { User } from "lucide-react-native";
import React, { useMemo, useState } from "react";
import { ScrollView, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Index() {
  // State for active filters
  const [activeFilters, setActiveFilters] = useState([
    "entirePlace",
    "under100k",
  ]);

  // Memoized data for instant tours to prevent recreation on every render
  const instantTours = useMemo(
    () => [
      {
        id: "1",
        timeSlot: "TODAY 3-5PM",
        price: "120,000 XAF/mo",
        location: "Rue Joss, near Congo Market",
        rating: 4.2,
        reviews: 12,
        image:
          "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=300&h=200&fit=crop",
      },
      {
        id: "2",
        timeSlot: "TODAY 5-7PM",
        price: "95,000 XAF/mo",
        location: "Bonapriso, near Total Station",
        rating: 4.5,
        reviews: 8,
        image:
          "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=300&h=200&fit=crop",
      },
    ],
    []
  );

  // Memoized data for quick filters
  const filters = useMemo(
    () => [
      { id: "entirePlace", label: "Entire Place", icon: "Home", active: true },
      { id: "under100k", label: "< 100K", icon: "CreditCard", active: true },
      { id: "generator", label: "Generator", icon: "Zap", active: false },
      { id: "security", label: "Security", icon: "Shield", active: false },
      { id: "verified", label: "Verified", icon: "Star", active: false },
      {
        id: "walkMarket",
        label: "Walk to Market",
        icon: "Footprints",
        active: false,
      },
    ],
    []
  );

  // Memoized data for featured rental properties in Cameroon
  const featuredProperties = useMemo(
    () => [
      {
        id: "1",
        title: "Modern 2BR Apartment with Pool",
        location: "Bonanjo, Douala",
        priceNight: "45,000 FCFA",
        priceMonth: "1,200,000 FCFA",
        price6Months: "6,500,000 FCFA",
        priceYear: "12,000,000 FCFA",
        rating: 4.8,
        reviews: 89,
        image:
          "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=300&h=200&fit=crop",
        type: "2BR Apartment",
        bedrooms: 2,
        bathrooms: 2,
        size: "85m²",
        availableDurations: ["month", "6months", "year"],
        features: [
          "electricity",
          "water",
          "wifi",
          "parking",
          "pool",
          "security",
        ],
      },
      {
        id: "2",
        title: "1BR Studio in City Center",
        location: "Centre-ville, Yaoundé",
        priceNight: "28,000 FCFA",
        priceMonth: "750,000 FCFA",
        price6Months: "4,200,000 FCFA",
        priceYear: "8,000,000 FCFA",
        rating: 4.6,
        reviews: 124,
        image:
          "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=300&h=200&fit=crop",
        type: "Studio",
        bedrooms: 1,
        bathrooms: 1,
        size: "45m²",
        availableDurations: ["month", "6months", "year"],
        features: ["electricity", "water", "wifi", "generator", "aircon"],
      },
      {
        id: "3",
        title: "3BR Family House with Garden",
        location: "Bonapriso, Douala",
        priceNight: "35,000 FCFA",
        priceMonth: "950,000 FCFA",
        price6Months: "5,400,000 FCFA",
        priceYear: "10,200,000 FCFA",
        rating: 4.9,
        reviews: 67,
        image:
          "https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=300&h=200&fit=crop",
        type: "3BR House",
        bedrooms: 3,
        bathrooms: 2,
        size: "120m²",
        availableDurations: ["month", "6months", "year"],
        features: [
          "electricity",
          "water",
          "wifi",
          "parking",
          "garden",
          "security",
          "generator",
        ],
      },
    ],
    []
  );

  // Function to handle filter toggle
  const handleFilterToggle = (filterId: string) => {
    if (activeFilters.includes(filterId)) {
      setActiveFilters(activeFilters.filter((f) => f !== filterId));
    } else {
      setActiveFilters([...activeFilters, filterId]);
    }
  };

  // Special offers data
  const specialOffers = useMemo(
    () => [
      {
        id: "1",
        title: "First Month Free",
        description: "Sign a 12-month lease and get your first month rent-free",
        badgeText: "Limited",
        buttonText: "Learn More",
        backgroundColor: "#3789DD",
        buttonColor: "#0044EA",
      },
      {
        id: "2",
        title: "Student Discount",
        description: "Show your student ID and get 15% off your monthly rent",
        badgeText: "New",
        buttonText: "Apply Now",
        backgroundColor: "#0044EA",
        buttonColor: "#0044EA",
      },
    ],
    []
  );

  return (
    <SafeAreaView className="flex-1 bg-white" edges={["top"]}>
      {/* Fixed Header */}
      <HeaderWrapper>
        <View className="flex-row items-center justify-between w-full">
          <View className="flex-col justify-center">
            <Text
              className="text-base font-medium"
              style={{ color: "#889099" }}>
              Good morning
            </Text>
            <Text className="text-2xl font-bold" style={{ color: "#121212" }}>
              Leroy Youmbi
            </Text>
          </View>
          <TouchableOpacity className="p-2 rounded-full">
            <User size={24} color="#889099" />
          </TouchableOpacity>
        </View>
      </HeaderWrapper>

      {/* Scrollable Content */}
      <ScrollView
        className="flex-1 bg-white"
        showsVerticalScrollIndicator={false}>
        {/* Main Content */}
        <View className="flex-1 p-4">
          {/* Hero section */}
          <HeroSection />

          {/* Search Bar */}
          <SearchBar />

          {/* Current Location Chip */}
          <LocationChip />

          {/* Quick Filters */}
          <QuickFilters
            filters={filters}
            activeFilters={activeFilters}
            onFilterToggle={handleFilterToggle}
          />

          {/* Instant Tours Carousel */}
          <InstantTours tours={instantTours} />

          {/* Available Rentals */}
          <PropertyList
            title="Available Rentals"
            properties={featuredProperties.map((property) => ({
              ...property,
              priceMonth: property.priceMonth,
            }))}
          />

          {/* Recently Viewed */}
          <PropertyList
            title="Recently Viewed"
            properties={[
              {
                id: "1",
                title: "Cozy 1BR near University",
                location: "Ngoa Ekelle, Yaoundé",
                priceMonth: "650,000 FCFA",
                rating: 4.3,
                reviews: 18,
                image:
                  "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=300&h=200&fit=crop",
                type: "1BR Apartment",
                features: ["electricity", "water", "wifi", "generator"],
              },
              {
                id: "2",
                title: "Luxury Studio Downtown",
                location: "Centre-ville, Douala",
                priceMonth: "850,000 FCFA",
                rating: 4.7,
                reviews: 32,
                image:
                  "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=300&h=200&fit=crop",
                type: "Studio",
                features: [
                  "electricity",
                  "water",
                  "wifi",
                  "aircon",
                  "security",
                ],
              },
              {
                id: "3",
                title: "Family House with Garden",
                location: "Makepe, Douala",
                priceMonth: "1,100,000 FCFA",
                rating: 4.6,
                reviews: 24,
                image:
                  "https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=300&h=200&fit=crop",
                type: "3BR House",
                features: [
                  "electricity",
                  "water",
                  "wifi",
                  "parking",
                  "garden",
                  "security",
                ],
              },
            ]}
            extraComponent={(item) => (
              <View className="absolute px-2 py-1 rounded-md top-3 left-3 bg-blue-500">
                <Text className="text-xs font-medium text-white">
                  {item.id === "1"
                    ? "2 hours ago"
                    : item.id === "2"
                    ? "1 day ago"
                    : "3 days ago"}
                </Text>
              </View>
            )}
          />

          {/* New Arrivals */}
          <PropertyList
            title="New Arrivals"
            properties={[
              {
                id: "1",
                title: "Brand New 2BR Apartment",
                location: "Bonanjo, Douala",
                priceMonth: "1,350,000 FCFA",
                rating: 4.9,
                reviews: 3,
                image:
                  "https://images.unsplash.com/photo-1560185007-cde436f6a4d0?w=300&h=200&fit=crop",
                type: "2BR Apartment",
                features: [
                  "electricity",
                  "water",
                  "wifi",
                  "parking",
                  "aircon",
                  "security",
                  "generator",
                ],
              },
              {
                id: "2",
                title: "Modern Studio with Balcony",
                location: "Bastos, Yaoundé",
                priceMonth: "780,000 FCFA",
                rating: 4.8,
                reviews: 5,
                image:
                  "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=300&h=200&fit=crop",
                type: "Studio",
                features: [
                  "electricity",
                  "water",
                  "wifi",
                  "aircon",
                  "security",
                ],
              },
              {
                id: "3",
                title: "Spacious 3BR with Parking",
                location: "Akwa, Douala",
                priceMonth: "1,600,000 FCFA",
                rating: 4.7,
                reviews: 2,
                image:
                  "https://images.unsplash.com/photo-1486304873000-235643847519?w=300&h=200&fit=crop",
                type: "3BR House",
                features: [
                  "electricity",
                  "water",
                  "wifi",
                  "parking",
                  "garden",
                  "security",
                  "generator",
                  "pool",
                ],
              },
            ]}
            extraComponent={(item) => (
              <View className="absolute px-2 py-1 rounded-md top-3 left-3 bg-green-500">
                <Text className="text-xs font-medium text-white">
                  {item.id === "1"
                    ? "Added today"
                    : item.id === "2"
                    ? "Added yesterday"
                    : "2 days ago"}
                </Text>
              </View>
            )}
          />

          {/* Virtual Tours Available */}
          <PropertyList
            title="Virtual Tours Available"
            properties={[
              {
                id: "1",
                title: "Luxury 2BR with Pool",
                location: "Bonapriso, Douala",
                priceMonth: "1,450,000 FCFA",
                rating: 4.8,
                reviews: 45,
                image:
                  "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=300&h=200&fit=crop",
                type: "2BR Apartment",
                features: [
                  "electricity",
                  "water",
                  "wifi",
                  "parking",
                  "pool",
                  "security",
                  "aircon",
                ],
              },
              {
                id: "2",
                title: "Penthouse Studio",
                location: "Centre-ville, Yaoundé",
                priceMonth: "950,000 FCFA",
                rating: 4.9,
                reviews: 28,
                image:
                  "https://images.unsplash.com/photo-1502672023488-70e25813eb80?w=300&h=200&fit=crop",
                type: "Studio",
                features: [
                  "electricity",
                  "water",
                  "wifi",
                  "aircon",
                  "security",
                  "generator",
                ],
              },
              {
                id: "3",
                title: "4BR Executive House",
                location: "Bastos, Yaoundé",
                priceMonth: "2,200,000 FCFA",
                rating: 4.7,
                reviews: 19,
                image:
                  "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=300&h=200&fit=crop",
                type: "4BR House",
                features: [
                  "electricity",
                  "water",
                  "wifi",
                  "parking",
                  "garden",
                  "security",
                  "generator",
                  "pool",
                  "aircon",
                ],
              },
            ]}
            extraComponent={(item) => (
              <>
                <View className="absolute px-2 py-1 rounded-md top-3 left-3 bg-purple-500">
                  <Text className="text-xs font-medium text-white">
                    🎥{" "}
                    {item.id === "1"
                      ? "8 min tour"
                      : item.id === "2"
                      ? "5 min tour"
                      : "12 min tour"}
                  </Text>
                </View>
                {/* Play button overlay */}
                <View className="absolute inset-0 items-center justify-center">
                  <View className="w-12 h-12 bg-white bg-opacity-90 rounded-full items-center justify-center">
                    <Text className="text-2xl" style={{ color: "#0044EA" }}>
                      ▶
                    </Text>
                  </View>
                </View>
              </>
            )}
          />

          {/* Special Offers */}
          <SpecialOffers offers={specialOffers} />

          {/* Browse All Button */}
          <BrowseAllSection />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
