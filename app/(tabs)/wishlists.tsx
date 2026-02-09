import HeaderWrapper from "@/components/HeaderWrapper";
import { Search } from "lucide-react-native";
import React from "react";
import { Animated, ScrollView, Text, TextInput, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

// Import components
import CategoryFilter from "@/components/CategoryFilter";
import EmptyWishlist from "@/components/EmptyWishlist";
import QuickActions from "@/components/QuickActions";
import WishlistGridItem from "@/components/WishlistGridItem";
import WishlistSummary from "@/components/WishlistSummary";

interface WishlistProperty {
  id: string;
  title: string;
  location: string;
  price: string;
  priceMonth: string;
  rating: number;
  reviews: number;
  image: string;
  category: string;
  available: boolean;
  features: string[];
  type: string;
}

export default function WishlistsScreen() {
  const [selectedCategory, setSelectedCategory] = React.useState("All");

  // Animation values
  const fadeAnim = React.useRef(new Animated.Value(0)).current;
  const scaleAnim = React.useRef(new Animated.Value(0.9)).current;
  const slideAnim = React.useRef(new Animated.Value(30)).current;

  React.useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 600,
        useNativeDriver: true,
      }),
      Animated.spring(scaleAnim, {
        toValue: 1,
        tension: 50,
        friction: 7,
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 600,
        useNativeDriver: true,
      }),
    ]).start();
  }, [fadeAnim, scaleAnim, slideAnim]);

  // Mock wishlist data for renters - memoized to prevent recreation
  const wishlistProperties = React.useMemo<WishlistProperty[]>(
    () => [
      {
        id: "1",
        title: "Modern 2BR Apartment",
        location: "Bonanjo, Douala",
        price: "1,200,000 FCFA",
        priceMonth: "1,200,000 FCFA",
        rating: 4.7,
        reviews: 89,
        image:
          "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=300&h=200&fit=crop",
        category: "Apartments",
        available: true,
        features: [
          "electricity",
          "water",
          "wifi",
          "parking",
          "security",
          "generator",
        ],
        type: "2BR Apartment",
      },
      {
        id: "2",
        title: "Luxury 3BR Villa with Pool",
        location: "Bastos, Yaoundé",
        price: "2,500,000 FCFA",
        priceMonth: "2,500,000 FCFA",
        rating: 4.9,
        reviews: 124,
        image:
          "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=300&h=200&fit=crop",
        category: "Villas",
        available: true,
        features: [
          "electricity",
          "water",
          "wifi",
          "parking",
          "pool",
          "garden",
          "security",
          "generator",
          "aircon",
        ],
        type: "3BR Villa",
      },
      {
        id: "3",
        title: "Cozy 1BR Studio",
        location: "Centre-ville, Douala",
        price: "750,000 FCFA",
        priceMonth: "750,000 FCFA",
        rating: 4.6,
        reviews: 67,
        image:
          "https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?w=300&h=200&fit=crop",
        category: "Studios",
        available: false,
        features: ["electricity", "water", "wifi", "aircon", "security"],
        type: "Studio",
      },
      {
        id: "4",
        title: "Family 4BR House",
        location: "Bonapriso, Douala",
        price: "1,800,000 FCFA",
        priceMonth: "1,800,000 FCFA",
        rating: 4.8,
        reviews: 156,
        image:
          "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=300&h=200&fit=crop",
        category: "Houses",
        available: true,
        features: [
          "electricity",
          "water",
          "wifi",
          "parking",
          "garden",
          "security",
          "generator",
        ],
        type: "4BR House",
      },
      {
        id: "5",
        title: "Executive 2BR with Balcony",
        location: "Akwa, Douala",
        price: "1,400,000 FCFA",
        priceMonth: "1,400,000 FCFA",
        rating: 4.9,
        reviews: 92,
        image:
          "https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=300&h=200&fit=crop",
        category: "Apartments",
        available: true,
        features: [
          "electricity",
          "water",
          "wifi",
          "parking",
          "aircon",
          "security",
        ],
        type: "2BR Apartment",
      },
    ],
    []
  );

  const filteredProperties = React.useMemo(
    () =>
      selectedCategory === "All"
        ? wishlistProperties
        : wishlistProperties.filter(
            (property) => property.category === selectedCategory
          ),
    [selectedCategory, wishlistProperties]
  );

  const removeFromWishlist = React.useCallback((propertyId: string) => {
    console.log("Remove property:", propertyId);
    // Here you would handle the removal logic
  }, []);

  const handleScheduleTours = React.useCallback(() => {
    console.log("Schedule tours");
  }, []);

  const handleShareFavorites = React.useCallback(() => {
    console.log("Share favorites");
  }, []);

  const handleBrowsePress = React.useCallback(() => {
    console.log("Browse properties");
  }, []);

  return (
    <SafeAreaView className="flex-1 bg-gray-50" edges={["top"]}>
      <HeaderWrapper>
        <View className="flex-row items-center justify-between w-full">
          <Text className="text-2xl font-proxima-bold text-gray-800">
            My Wishlist
          </Text>
        </View>
      </HeaderWrapper>

      <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>
        <WishlistSummary
          count={filteredProperties.length}
          fadeAnim={fadeAnim}
          scaleAnim={scaleAnim}
        />

        <View className="px-4 mb-4">
          <View className="flex-row px-3 py-2 rounded-lg bg-gray-50">
            <Search size={16} color="#0044EA" />
            <TextInput
              placeholder="Search your saved properties"
              placeholderTextColor="#9CA3AF"
              className="flex-1 ml-2 text-gray-800 font-proxima-normal"
            />
          </View>
        </View>

        <CategoryFilter
          categories={["All", "Apartments", "Villas", "Houses", "Studios"]}
          selectedCategory={selectedCategory}
          onCategorySelect={setSelectedCategory}
          fadeAnim={fadeAnim}
          slideAnim={slideAnim}
        />

        <View className="flex-row items-center justify-between px-4 mb-4">
          <Text className="text-sm font-proxima-medium text-gray-500">
            {filteredProperties.length} properties
          </Text>
        </View>

        {filteredProperties.length === 0 ? (
          <EmptyWishlist
            selectedCategory={selectedCategory}
            fadeAnim={fadeAnim}
            scaleAnim={scaleAnim}
            onBrowsePress={handleBrowsePress}
          />
        ) : (
          <>
            <View className="flex-row flex-wrap justify-between px-4">
              {filteredProperties.map((item, index) => (
                <WishlistGridItem
                  key={item.id}
                  item={item}
                  index={index}
                  fadeAnim={fadeAnim}
                  slideAnim={slideAnim}
                  scaleAnim={scaleAnim}
                  onRemove={removeFromWishlist}
                />
              ))}
            </View>
            <QuickActions
              fadeAnim={fadeAnim}
              slideAnim={slideAnim}
              onScheduleTours={handleScheduleTours}
              onShareFavorites={handleShareFavorites}
            />
          </>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}
