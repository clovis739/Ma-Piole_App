import React from "react";
import { Text, TouchableOpacity, View } from "react-native";

interface SpecialOffer {
  id: string;
  title: string;
  description: string;
  badgeText: string;
  buttonText: string;
  backgroundColor: string;
  buttonColor: string;
}

interface SpecialOffersProps {
  offers: SpecialOffer[];
}

export default function SpecialOffers({ offers }: SpecialOffersProps) {
  return (
    <View className="mb-8">
      {offers.map((offer, index) => (
        <View
          key={offer.id}
          className={`p-4 shadow-sm rounded-xl ${
            index < offers.length - 1 ? "mb-4" : ""
          }`}
          style={{ backgroundColor: offer.backgroundColor }}>
          <View className="flex-row items-start justify-between mb-3">
            <View className="flex-1">
              <Text className="mb-2 text-lg font-bold text-white">
                {offer.title}
              </Text>
              <Text className="text-sm leading-5 text-white text-opacity-90">
                {offer.description}
              </Text>
            </View>
            <View className="px-3 py-1 bg-white rounded-full bg-opacity-20">
              <Text className="text-xs font-medium text-white">
                {offer.badgeText}
              </Text>
            </View>
          </View>
          <TouchableOpacity className="self-start px-4 py-2 bg-white rounded-lg shadow-sm">
            <Text
              className="text-sm font-semibold"
              style={{ color: offer.buttonColor }}>
              {offer.buttonText}
            </Text>
          </TouchableOpacity>
        </View>
      ))}
    </View>
  );
}
