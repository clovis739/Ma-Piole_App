import HomeHeader from '@/components/sections/HomeHeader';
import HeroSection from '@/components/HeroSection';
import SearchBar from '@/components/SearchBar';
import LocationChip from '@/components/LocationChip';
import QuickFilters from '@/components/QuickFilters';
import InstantTours from '@/components/InstantTours';
import FeaturedProperties from '@/components/sections/FeaturedProperties';
import RecentlyViewedProperties from '@/components/sections/RecentlyViewedProperties';
import NewArrivalsProperties from '@/components/sections/NewArrivalsProperties';
import SpecialOffers from '@/components/SpecialOffers';
import BrowseAllSection from '@/components/BrowseAllSection';
import React, { useState } from 'react';
import { ScrollView, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function Index() {
  const [activeFilters, setActiveFilters] = useState([
    "entirePlace",
    "under100k",
  ]);

  const handleFilterToggle = (filterId: string) => {
    if (activeFilters.includes(filterId)) {
      setActiveFilters(activeFilters.filter((f) => f !== filterId));
    } else {
      setActiveFilters([...activeFilters, filterId]);
    }
  };

  const filters = [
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
  ];

  const instantTours = [
    {
      id: "1",
      timeSlot: "TODAY 3-5PM",
      price: "120,000 XAF/mo",
      location: "Rue Joss, near Congo Market",
      rating: 4.2,
      reviews: 12,
      image: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=300&h=200&fit=crop",
    },
    {
      id: "2",
      timeSlot: "TODAY 5-7PM",
      price: "95,000 XAF/mo",
      location: "Bonapriso, near Total Station",
      rating: 4.5,
      reviews: 8,
      image: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=300&h=200&fit=crop",
    },
  ];

  const specialOffers = [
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
  ];

  return (
    <SafeAreaView className="flex-1 bg-white" edges={["top"]}>
      <HomeHeader />

      <ScrollView
        className="flex-1 bg-white"
        showsVerticalScrollIndicator={false}>
        <View className="flex-1 p-4">
          <HeroSection />
          <SearchBar />
          <LocationChip />
          <QuickFilters
            filters={filters}
            activeFilters={activeFilters}
            onFilterToggle={handleFilterToggle}
          />
          <InstantTours tours={instantTours} />
          <FeaturedProperties />
          <RecentlyViewedProperties />
          <NewArrivalsProperties />
          <SpecialOffers offers={specialOffers} />
          <BrowseAllSection />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
